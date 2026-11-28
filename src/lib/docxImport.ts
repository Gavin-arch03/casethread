import JSZip from "jszip";
import {
  normalizeOpenSourceCase,
  openSourceScopeLabels,
} from "../data/openSource";
import type {
  CaseLawApplication,
  CaseChannel,
  CaseRecord,
  CaseRole,
  CaseSource,
  CaseType,
  EvidenceEdge,
  EvidenceNode,
  HotspotObservation,
  Jurisdiction,
  LawLevel,
  LawRecord,
  LawThemeId,
  Language,
  OpenSourceScope,
  RelationEdge,
  RelationNode,
  Topic,
} from "../types";

const WORD_NAMESPACE =
  "http://schemas.openxmlformats.org/wordprocessingml/2006/main";
const RELATIONSHIP_NAMESPACE =
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
const SNAPSHOT_STORAGE_KEY = "casethread.importedSnapshot.v3";

type ParagraphBlock = {
  kind: "paragraph";
  text: string;
  style: string;
  isList: boolean;
  links: string[];
};

type TableBlock = {
  kind: "table";
  rows: string[][];
};

type DocxBlock = ParagraphBlock | TableBlock;
type ImportSeverity = "error" | "warning";

export interface ImportIssue {
  severity: ImportSeverity;
  message: string;
  caseId?: string;
}

export interface ImportedSnapshot {
  fileName: string;
  importedAt: string;
  hash: string;
  records: CaseRecord[];
  laws: LawRecord[];
  warnings: ImportIssue[];
}

export interface ImportResult extends ImportedSnapshot {
  errors: ImportIssue[];
}

export function loadImportedSnapshot(): ImportedSnapshot | null {
  try {
    const stored = window.localStorage.getItem(SNAPSHOT_STORAGE_KEY);
    if (!stored) return null;
    const snapshot = JSON.parse(stored) as ImportedSnapshot;
    if (
      !snapshot ||
      !Array.isArray(snapshot.records) ||
      !snapshot.records.length ||
      !Array.isArray(snapshot.laws) ||
      !snapshot.laws.length ||
      typeof snapshot.fileName !== "string"
    ) {
      return null;
    }
    return snapshot;
  } catch {
    return null;
  }
}

export function saveImportedSnapshot(snapshot: ImportedSnapshot) {
  window.localStorage.setItem(SNAPSHOT_STORAGE_KEY, JSON.stringify(snapshot));
}

export async function importCaseDocx(file: File): Promise<ImportResult> {
  const buffer = await file.arrayBuffer();
  const hash = await sha256(buffer);
  const importedAt = new Date().toISOString();
  const errors: ImportIssue[] = [];
  const warnings: ImportIssue[] = [];

  let documentXml: string;
  let relationships = new Map<string, string>();
  try {
    const archive = await JSZip.loadAsync(buffer);
    const entry = archive.file("word/document.xml");
    if (!entry) {
      throw new Error("文档中没有 word/document.xml，可能不是有效的 .docx 文件。");
    }
    documentXml = await entry.async("text");
    const relsEntry = archive.file("word/_rels/document.xml.rels");
    if (relsEntry) {
      relationships = readDocumentRelationships(await relsEntry.async("text"));
    }
  } catch (error) {
    return {
      fileName: file.name,
      importedAt,
      hash,
      records: [],
      laws: [],
      warnings,
      errors: [
        {
          severity: "error",
          message:
            error instanceof Error ? error.message : "无法读取这个 Word 文件。",
        },
      ],
    };
  }

  const xml = new DOMParser().parseFromString(documentXml, "application/xml");
  if (xml.getElementsByTagName("parsererror").length) {
    errors.push({
      severity: "error",
      message: "Word 文档 XML 结构无法解析。",
    });
    return {
      fileName: file.name,
      importedAt,
      hash,
      records: [],
      laws: [],
      warnings,
      errors,
    };
  }

  const body = xml.getElementsByTagNameNS(WORD_NAMESPACE, "body")[0];
  if (!body) {
    errors.push({ severity: "error", message: "Word 文档缺少正文结构。" });
    return {
      fileName: file.name,
      importedAt,
      hash,
      records: [],
      laws: [],
      warnings,
      errors,
    };
  }

  const blocks = Array.from(body.children).flatMap((element) =>
    readDocxBlock(element, relationships),
  );
  const starts: Array<{ index: number; code: string; title: string }> = [];
  const topLevelHeadings: number[] = [];

  blocks.forEach((block, index) => {
    if (block.kind !== "paragraph") return;
    if (/heading1/i.test(block.style)) topLevelHeadings.push(index);
    const heading = parseCaseHeading(block);
    if (heading) starts.push({ index, ...heading });
  });

  if (!starts.length) {
    errors.push({
      severity: "error",
      message:
        "没有找到案例标题。请使用“一级标题 + 唯一编码 + 案例标题”的格式。",
    });
  }

  const lawIndexBlocks = topLevelSection(blocks, "常用法律规范索引");
  const laws = readLawIndex(lawIndexBlocks, warnings);

  const records: CaseRecord[] = starts.map((start) => {
    const end =
      topLevelHeadings.find((index) => index > start.index) ?? blocks.length;
    return buildCaseRecord(
      start.code,
      start.title,
      blocks.slice(start.index + 1, end),
      file.name,
      hash,
      errors,
      warnings,
    );
  });

  const seenIds = new Set<string>();
  records.forEach((record) => {
    if (seenIds.has(record.id)) {
      errors.push({
        severity: "error",
        caseId: record.id,
        message: `案例编码 ${record.id} 重复。每个案例必须使用唯一编码。`,
      });
    }
    seenIds.add(record.id);
  });

  const knownLawIds = new Set(laws.map((law) => law.id));
  records.forEach((record) => {
    if (!record.legalNorms.length) {
      warnings.push({
        severity: "warning",
        caseId: record.id,
        message:
          "本案未建立可核验的法律规范关联，规范适用视图将显示空状态。",
      });
    }
    record.legalNorms.forEach((application) => {
      if (!knownLawIds.has(application.lawId)) {
        errors.push({
          severity: "error",
          caseId: record.id,
          message: `案例引用了规范索引中不存在的编号 ${application.lawId}。`,
        });
      }
    });
  });

  if (records.length && !laws.length) {
    errors.push({
      severity: "error",
      message: "没有解析到“常用法律规范索引”，无法建立案例与法律规范的关联。",
    });
  }

  attachLawTopics(laws, records);

  if (
    records.length &&
    !records.some((record) => record.evidence.edges.length)
  ) {
    warnings.push({
      severity: "warning",
      message:
        "主稿没有定义证据连接表。证据节点仍可阅读，但证据链不会绘制连线。",
    });
  }

  if (
    records.length &&
    !records.some((record) => record.relations.edges.length)
  ) {
    warnings.push({
      severity: "warning",
      message:
        "主稿没有定义法律关系连接表。关系节点仍可阅读，但不会绘制连线。",
    });
  }

  return {
    fileName: file.name,
    importedAt,
    hash,
    records,
    laws,
    warnings,
    errors,
  };
}

function readDocxBlock(
  element: Element,
  relationships: Map<string, string>,
): DocxBlock[] {
  if (element.localName === "p") {
    const text = normalizeInlineText(paragraphText(element));
    if (!text) return [];
    const style =
      element
        .getElementsByTagNameNS(WORD_NAMESPACE, "pStyle")[0]
        ?.getAttributeNS(WORD_NAMESPACE, "val") ?? "";
    const links = paragraphHyperlinkTargets(element, relationships);
    return [
      {
        kind: "paragraph",
        text,
        style,
        isList:
          /list|bullet/i.test(style) ||
          element.getElementsByTagNameNS(WORD_NAMESPACE, "numPr").length > 0,
        links,
      },
    ];
  }

  if (element.localName === "tbl") {
    const rows = Array.from(
      element.getElementsByTagNameNS(WORD_NAMESPACE, "tr"),
    ).map((row) =>
      Array.from(row.children)
        .filter((cell) => cell.localName === "tc")
        .map((cell) => cellText(cell, relationships)),
    );
    return rows.some((row) => row.some(Boolean))
      ? [{ kind: "table", rows }]
      : [];
  }

  return [];
}

function readDocumentRelationships(xmlText: string): Map<string, string> {
  const xml = new DOMParser().parseFromString(xmlText, "application/xml");
  return new Map(
    Array.from(xml.getElementsByTagName("Relationship"))
      .map((relationship) => {
        const id = relationship.getAttribute("Id");
        const target = relationship.getAttribute("Target");
        return id && target ? ([id, target] as const) : null;
      })
      .filter((entry): entry is readonly [string, string] => Boolean(entry)),
  );
}

function topLevelSection(
  blocks: DocxBlock[],
  headingText: string,
): DocxBlock[] {
  const headingIndex = blocks.findIndex(
    (block) =>
      block.kind === "paragraph" &&
      /heading1/i.test(block.style) &&
      normalizeHeading(block.text) === normalizeHeading(headingText),
  );
  if (headingIndex < 0) return [];
  const nextHeading = blocks.findIndex(
    (block, index) =>
      index > headingIndex &&
      block.kind === "paragraph" &&
      /heading1/i.test(block.style),
  );
  return blocks.slice(
    headingIndex + 1,
    nextHeading < 0 ? blocks.length : nextHeading,
  );
}

function readLawIndex(
  blocks: DocxBlock[],
  warnings: ImportIssue[],
): LawRecord[] {
  const table = findTable(blocks, ["编号", "规范与版本", "条文原文", "来源"]);
  if (!table) {
    warnings.push({
      severity: "warning",
      message:
        "“常用法律规范索引”缺少“编号、规范与版本、条文原文、来源”表。",
    });
    return [];
  }

  const laws: LawRecord[] = [];
  dataRows(table).forEach((row) => {
    const id = (row["编号"] ?? "").trim();
    if (!id) return;
    const normLines = splitLines(row["规范与版本"] ?? "");
    const firstLine = normLines[0] ?? "";
    const [jurisdictionRaw = "中国大陆", levelRaw = "法律"] = firstLine
      .split("·")
      .map((item) => item.trim());
    const lawLine =
      normLines.find((line) => line.startsWith("《")) ?? "";
    const lawMatch = lawLine.match(/^《(.+?)》\s*(.+)$/);
    const versionLine =
      normLines.find((line) => line.startsWith("裁判时版本：")) ?? "";
    const statusLine =
      normLines.find((line) => line.startsWith("当前状态：")) ?? "";
    const summaryLine =
      normLines.find((line) => line.startsWith("规范要旨：")) ?? "";
    const topicsLine =
      normLines.find((line) => line.startsWith("研究主题：")) ?? "";
    const themeLine =
      normLines.find((line) => line.startsWith("规范主题：")) ?? "";
    const equivalentLine =
      normLines.find((line) => line.startsWith("版本说明：")) ?? "";
    const linkText = row["链接"] ?? "";
    const sourceUrl =
      linkText.match(/https?:\/\/[^\s]+/)?.[0] ??
      (row["来源"] ?? "").match(/https?:\/\/[^\s]+/)?.[0] ??
      "";
    const sourceText = splitLines(row["来源"] ?? "")[0] ?? "";
    const topics = normalizeTopics(
      stripLabel(topicsLine, /^研究主题[：:]\s*/),
    );
    const themeText = stripLabel(themeLine, /^规范主题[：:]\s*/);
    const [themeIdRaw, themeNameRaw] = themeText
      .split("｜")
      .map((item) => item.trim());
    const themeId = normalizeLawThemeId(
      themeIdRaw,
      jurisdictionRaw,
      topics,
    );

    laws.push({
      id,
      title: lawMatch?.[1]?.trim() ?? "未填写法规名称",
      shortTitle: stripBookTitle(lawMatch?.[1] ?? id),
      jurisdiction: normalizeJurisdiction(jurisdictionRaw),
      jurisdictionDetail: jurisdictionRaw,
      level: normalizeLawLevel(levelRaw),
      articleNumber: lawMatch?.[2]?.trim() ?? "未填写条款",
      provisionText: row["条文原文"] ?? "未填写条文原文",
      summary: stripLabel(summaryLine, /^规范要旨[：:]\s*/) || "未填写规范要旨",
      decisionVersion:
        stripLabel(versionLine, /^裁判时版本[：:]\s*/) || "未填写",
      currentStatus:
        stripLabel(statusLine, /^当前状态[：:]\s*/) || "待核验",
      currentEquivalent: stripLabel(
        equivalentLine,
        /^版本说明[：:]\s*/,
      ),
      topics,
      themeId,
      themeName: themeNameRaw || lawThemeName(themeId),
      themeOrder: lawThemeOrder(themeId),
      sourceLabel: sourceText || "未填写来源",
      sourceUrl,
    });
  });

  const unique = new Set(laws.map((law) => law.id));
  if (unique.size !== laws.length) {
    warnings.push({
      severity: "warning",
      message: "常用法律规范索引存在重复编号，请检查后重新导入。",
    });
  }
  return laws;
}

function attachLawTopics(laws: LawRecord[], records: CaseRecord[]) {
  const topicMap = new Map<string, Set<Topic>>();
  records.forEach((record) => {
    record.legalNorms.forEach((application) => {
      const current = topicMap.get(application.lawId) ?? new Set<Topic>();
      record.topics.forEach((topic) => current.add(topic));
      topicMap.set(application.lawId, current);
    });
  });
  laws.forEach((law) => {
    const derived = topicMap.get(law.id);
    if (derived?.size) law.topics = Array.from(derived);
  });
}

function paragraphText(element: Element): string {
  let output = "";
  for (const child of Array.from(element.childNodes)) {
    if (child.nodeType === Node.TEXT_NODE) {
      output += child.textContent ?? "";
      continue;
    }
    if (child.nodeType !== Node.ELEMENT_NODE) continue;
    const childElement = child as Element;
    if (childElement.localName === "tab") output += "\t";
    else if (childElement.localName === "br") output += "\n";
    else output += paragraphText(childElement);
  }
  return output;
}

function paragraphHyperlinkTargets(
  element: Element,
  relationships: Map<string, string>,
): string[] {
  return Array.from(
    element.getElementsByTagNameNS(WORD_NAMESPACE, "hyperlink"),
  )
    .map((link) => {
      const relationshipId = link.getAttributeNS(
        RELATIONSHIP_NAMESPACE,
        "id",
      );
      return relationshipId ? relationships.get(relationshipId) : undefined;
    })
    .filter(
      (target): target is string =>
        typeof target === "string" && /^https?:\/\//.test(target),
    );
}

function cellText(
  element: Element,
  relationships: Map<string, string>,
): string {
  const paragraphs = Array.from(
    element.getElementsByTagNameNS(WORD_NAMESPACE, "p"),
  )
    .map((paragraph) => {
      const text = normalizeInlineText(paragraphText(paragraph));
      const links = Array.from(
        paragraph.getElementsByTagNameNS(WORD_NAMESPACE, "hyperlink"),
      )
        .map((link) => {
          const relationshipId = link.getAttributeNS(
            RELATIONSHIP_NAMESPACE,
            "id",
          );
          return relationshipId ? relationships.get(relationshipId) : undefined;
        })
        .filter(
          (target): target is string =>
            typeof target === "string" && !text.includes(target),
        );
      return [text, ...links].filter(Boolean).join("\n");
    })
    .filter(Boolean);
  return paragraphs.join("\n").trim();
}

function normalizeInlineText(value: string): string {
  return value
    .replace(/\u00a0/g, " ")
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .trim();
}

function parseCaseHeading(
  block: ParagraphBlock,
): { code: string; title: string } | null {
  const match = block.text.match(
    /^([A-Z][A-Z0-9]*(?:-[A-Z0-9]+)*-\d{2,})\s+([\s\S]+)$/,
  );
  if (!match) return null;
  if (!/heading1/i.test(block.style) && block.style) return null;
  return {
    code: match[1].trim(),
    title: match[2].replace(/\s*\n\s*/g, "").trim(),
  };
}

function buildCaseRecord(
  id: string,
  title: string,
  blocks: DocxBlock[],
  fileName: string,
  hash: string,
  errors: ImportIssue[],
  warnings: ImportIssue[],
): CaseRecord {
  const sections = collectSections(blocks);
  const metadata = readMetadata(sections.metadata);
  const jurisdictionAndLanguage =
    metadata.get("法域与语言") ?? metadata.get("法域") ?? "";
  const [jurisdictionRaw, languageRaw] = jurisdictionAndLanguage
    .split("/")
    .map((part) => part.trim());
  const jurisdictionDetail =
    jurisdictionRaw.match(/[（(]([^）)]+)[）)]/)?.[1] ?? undefined;
  const sources = readSources(sections["来源与核验"]);
  const isHotspot =
    /热点事件/.test(metadata.get("记录性质") ?? "") ||
    normalizeHeading(metadata.get("栏目") ?? "") ===
      normalizeHeading("热点事件观察");

  if (isHotspot) {
    return buildHotspotRecord(
      id,
      title,
      metadata,
      sections,
      jurisdictionRaw,
      jurisdictionDetail,
      languageRaw,
      sources,
      fileName,
      hash,
      warnings,
    );
  }

  const roles = readRoles(findTable(sections["当事人主张"], [
    "程序角色",
    "当事人",
    "请求",
  ]));
  const evidence = readEvidence(
    findTable(sections["证据链字段"], ["编号", "证据", "证明对象", "法院态度"]),
    findEdgeTable(sections["证据链字段"]),
  );
  const relations = readRelations(
    findTable(sections["法律关系字段"], ["关系类型", "节点标题"]),
    findEdgeTable(sections["法律关系字段"]),
  );
  const legalNorms = readLegalNorms(
    sections["法律规范字段"],
    id,
    errors,
    warnings,
  );

  const summary = joinParagraphs(sections["案例介绍"]);
  const missingFields = paragraphBlocks(sections["待核事项"])
    .filter((block) => block.isList)
    .map((block) => block.text);
  const outcomeBlocks =
    sections["判决结果与法官分析"] ??
    sections["处理决定与机关理由"] ??
    sections["仲裁结果与仲裁庭分析"] ??
    [];
  const judgeBlocks = paragraphBlocks(outcomeBlocks);
  const holdingIndex = judgeBlocks.findIndex(
    (block) => !block.isList && Boolean(block.text),
  );
  const holding = stripLabel(
    judgeBlocks[holdingIndex]?.text ?? "",
    /^(裁判结论|裁判结果|处理结论|仲裁结论)[。:：]\s*/,
  );
  const reasoning = judgeBlocks
    .filter((_, index) => index !== holdingIndex)
    .map((block) => block.text)
    .filter(Boolean);
  const insight = readInsight(sections["案件启发"]);
  const openSourceFields = readKeyValueFields(sections["开源关系"]);
  const openSourceScopeValue =
    openSourceFields.get("开源层级") ?? openSourceFields.get("开源类别") ?? "";
  const openSourceScope =
    normalizeHeading(openSourceScopeValue) ===
    normalizeHeading(openSourceScopeLabels.core)
      ? ("core" as const)
      : normalizeHeading(openSourceScopeValue) ===
          normalizeHeading(openSourceScopeLabels.infrastructure)
        ? ("infrastructure" as const)
        : undefined;
  const openSourceBrief =
    openSourceFields.get("开源关系") ??
    openSourceFields.get("本案与开源的关联") ??
    undefined;
  const basicFacts = joinParagraphs(sections["基本案情"]);
  const court =
    metadata.get("法院") ??
    metadata.get("裁判机关") ??
    metadata.get("法院 / 案号") ??
    "未填写法院或机关";
  const decisionDate = (metadata.get("裁判日期") ?? "未填写").replace(
    /\//g,
    "-",
  );
  const proceduralStage = metadata.get("程序阶段") ?? "未填写";
  const citation =
    metadata.get("案号或引证") ??
    metadata.get("案号/引证") ??
    metadata.get("案号") ??
    "未填写";
  const issueParagraphs = paragraphBlocks(sections["争议焦点"] || [])
    .map((block) => block.text.replace(/^\d+[.、]\s*/, "").trim())
    .filter(Boolean);
  const issues = issueParagraphs.length
    ? issueParagraphs
    : relations.nodes
        .filter((node) => node.type === "争议焦点")
        .map((node) => node.title);
  if (!issues.length) {
    const question = title.match(/^(.+?[？?])/);
    if (question) issues.push(question[1]);
    else issues.push(`如何理解“${makeShortTitle(title)}”中的核心争点？`);
  }
  const proceduralHistory =
    readProceduralHistory(
      sections["案件时间轴"] ?? sections["程序时间轴"],
      id,
    ) ?? [
      {
        id: `${id}-verified-stage`,
        date: decisionDate,
        stage: proceduralStage,
        court,
        citation,
        claims: "以主稿载明的诉讼请求和处理事项为限。",
        issues,
        reasoning: reasoning.length
          ? reasoning
          : ["主稿未单列进一步的法官分析。"],
        decision: holding,
      },
    ];

  if (!summary) {
    errors.push({
      severity: "error",
      caseId: id,
      message: "缺少“案例介绍”正文。",
    });
  }
  if (!roles.length) {
    errors.push({
      severity: "error",
      caseId: id,
      message: "缺少“当事人主张”表，或表头不符合字段契约。",
    });
  }
  if (!holding) {
    errors.push({
      severity: "error",
      caseId: id,
      message: "缺少判决、处理决定或仲裁结果中的结论。",
    });
  }
  if (
    !insight.conclusion ||
    !insight.transferableMethod ||
    !insight.openQuestion
  ) {
    errors.push({
      severity: "error",
      caseId: id,
      message:
        "“案件启发”必须包含“分析结论”“可迁移方法”“尚未解决的问题”三项。",
    });
  }
  if (!evidence.nodes.length) {
    warnings.push({
      severity: "warning",
      caseId: id,
      message: "没有解析到证据节点，证据链视图将显示空状态。",
    });
  }
  if (!relations.nodes.length) {
    warnings.push({
      severity: "warning",
      caseId: id,
      message: "没有解析到法律关系节点，法律关系视图将显示空状态。",
    });
  }

  const version = metadata.get("主稿版本") ?? metadata.get("版本") ?? "未标版本";
  const sourceStatus =
    metadata.get("来源与核验") ??
    metadata.get("资料来源") ??
    metadata.get("来源与公开范围") ??
    `Word 主稿导入 · ${fileName}`;
  const sourceLabel =
    metadata.get("来源平台") ?? sourceStatus.split("·")[0].trim();
  const sourceUrl =
    metadata.get("来源链接") ??
    sources.find((source) => /^https?:\/\//.test(source.url))?.url ??
    "";
  const riskLevel = metadata.get("风险等级") ?? "未填写";
  const officialLabelRaw = metadata.get("官方案例状态") ?? "";
  const officialLabel =
    officialLabelRaw && officialLabelRaw !== "未标注" ? officialLabelRaw : "";
  const statusLabel = metadata.get("程序状态") ?? "";
  const officialPublishedAt = metadata.get("官方案例发布日期") ?? "";
  const officialType = officialLabel.includes("【最高院指导性案例】")
    ? "最高人民法院指导性案例"
    : officialLabel.includes("【最高院典型案例】")
      ? "最高人民法院典型案例"
      : officialLabel.includes("【最高检指导性案例】")
        ? "最高人民检察院指导性案例"
        : officialLabel.includes("【最高检典型案例】")
          ? "最高人民检察院典型案例"
          : undefined;

  return normalizeOpenSourceCase({
    id,
    title,
    shortTitle: metadata.get("简标题") ?? makeShortTitle(title),
    recordKind: "formal",
    jurisdiction: normalizeJurisdiction(jurisdictionRaw),
    jurisdictionDetail,
    language: normalizeLanguage(languageRaw),
    caseType: normalizeCaseType(
      metadata.get("程序类型") ?? metadata.get("案件类型"),
    ),
    caseChannels: normalizeCaseChannels(metadata.get("程序栏目")),
    topics: normalizeTopics(metadata.get("研究主题") ?? metadata.get("主题")),
    court,
    decisionDate,
    proceduralStage,
    sourceStatus,
    sourceLabel,
    citation,
    sourceUrl,
    riskLevel:
      riskLevel === "低" || riskLevel === "中" || riskLevel === "高"
        ? riskLevel
        : undefined,
    wordVersion: `${version} · 导入快照 ${hash.slice(0, 8)}`,
    officialType,
    officialLabel: officialLabel || undefined,
    officialPublishedAt: officialPublishedAt || undefined,
    statusLabel: statusLabel || undefined,
    topicBasis: metadata.get("主题判断依据") || undefined,
    sources,
    completeness: missingFields.length ? "部分闭环" : "完整",
    missingFields,
    openSourceScope,
    openSourceBrief,
    summary,
    basicFacts: basicFacts || undefined,
    proceduralHistory,
    roles,
    issues,
    holding,
    judgeReasoning: reasoning.length
      ? reasoning
      : ["主稿未单列进一步的法官分析。"],
    insight,
    legalNorms,
    evidence,
    relations,
  });
}

function buildHotspotRecord(
  id: string,
  title: string,
  metadata: Map<string, string>,
  sections: Record<string, DocxBlock[]>,
  jurisdictionRaw: string,
  jurisdictionDetail: string | undefined,
  languageRaw: string | undefined,
  sources: CaseSource[],
  fileName: string,
  hash: string,
  warnings: ImportIssue[],
): CaseRecord {
  const observation: HotspotObservation = {
    background: joinParagraphs(sections["背景"]),
    dispute: joinParagraphs(sections["主要争议"]),
    development: joinParagraphs(sections["事件结果或进展"]),
    legalAnalysis: joinParagraphs(sections["法律分析及法规"]),
    openSource: joinParagraphs(sections["开源关系"]),
    topicAnalysis: joinParagraphs(sections["数据、隐私与个人信息分析"]),
    socialImpact: joinParagraphs(sections["社会影响"]),
  };
  const missingFields = paragraphBlocks(sections["待核事项"])
    .filter((block) => block.isList)
    .map((block) => block.text);
  const primarySource = sources[0];
  const version = metadata.get("主稿版本") ?? "未标版本";
  const sourceStatus =
    metadata.get("来源与核验") ??
    `Word 主稿导入 · ${fileName}`;
  const sourceLabel =
    metadata.get("来源平台") ??
    primarySource?.publisher ??
    "公开来源";
  const statusLabel =
    metadata.get("程序状态") ?? "尚未终局";

  for (const [key, label] of [
    ["background", "背景"],
    ["dispute", "主要争议"],
    ["development", "事件结果或进展"],
    ["legalAnalysis", "法律分析及法规"],
    ["openSource", "开源关系"],
    ["topicAnalysis", "数据、隐私与个人信息分析"],
    ["socialImpact", "社会影响"],
  ] as const) {
    if (!observation[key]) {
      warnings.push({
        severity: "warning",
        caseId: id,
        message: `热点事件缺少“${label}”内容。`,
      });
    }
  }
  if (sources.length < 2) {
    warnings.push({
      severity: "warning",
      caseId: id,
      message: "热点事件少于两个可解析来源。",
    });
  }

  return normalizeOpenSourceCase({
    id,
    title,
    shortTitle: metadata.get("简标题") ?? makeShortTitle(title),
    recordKind: "hotspot",
    jurisdiction: normalizeJurisdiction(jurisdictionRaw),
    jurisdictionDetail,
    language: normalizeLanguage(languageRaw),
    caseType: "事件",
    caseChannels: ["热点事件观察"],
    topics: normalizeTopics(metadata.get("研究主题") ?? metadata.get("主题")),
    topicBasis: metadata.get("主题判断依据") || undefined,
    court: "公开报道、监管信息与技术分析（非裁判程序）",
    decisionDate: metadata.get("观察节点") ?? "待核",
    proceduralStage: statusLabel,
    sourceStatus,
    sourceLabel,
    sources,
    sourceUrl: primarySource?.url,
    wordVersion: `${version} · 导入快照 ${hash.slice(0, 8)}`,
    officialLabel: metadata.get("官方案例状态") ?? "【热点事件】",
    labelBasis: "新闻报道、官方通报或安全研究，不等同于正式裁判",
    statusLabel,
    officialPublishedAt:
      metadata.get("首次发布日期") || undefined,
    datasetTags: ["热点事件", "开源相关", "非正式裁判"],
    completeness: "部分闭环",
    missingFields,
    impactEvidence: observation.socialImpact,
    openSourceScope: normalizeOpenSourceScope(metadata.get("开源层级")),
    openSourceBrief: observation.openSource || undefined,
    summary: observation.background || "背景待核。",
    basicFacts: observation.background || undefined,
    proceduralHistory: [],
    roles: [],
    issues: observation.dispute ? [observation.dispute] : [],
    holding: observation.development || "事件进展待核。",
    judgeReasoning: [
      observation.legalAnalysis,
      observation.topicAnalysis,
    ].filter(Boolean),
    insight: {
      conclusion: observation.development || "事件结果或进展待核。",
      transferableMethod:
        "先区分已核事实、来源主张与分析推断，再按开源技术链、数据对象、责任主体和救济路径建立证据表。",
      openQuestion:
        missingFields[0] ??
        "正式调查、监管决定或终局裁判能否补足责任主体、损害范围及终局结论？",
    },
    legalNorms: [],
    evidence: { nodes: [], edges: [] },
    relations: { nodes: [], edges: [] },
    hotspotObservation: observation,
  });
}

function collectSections(blocks: DocxBlock[]) {
  const sections: Record<string, DocxBlock[]> = { metadata: [] };
  let current = "metadata";
  for (const block of blocks) {
    if (block.kind === "paragraph" && /heading2/i.test(block.style)) {
      current = normalizeHeading(block.text);
      sections[current] ??= [];
    } else {
      sections[current] ??= [];
      sections[current].push(block);
    }
  }
  return sections;
}

function readMetadata(blocks: DocxBlock[] | undefined): Map<string, string> {
  const rows = tableBlocks(blocks)[0]?.rows ?? [];
  const entries = rows
    .filter((row) => row.length >= 2)
    .map((row) => [normalizeKey(row[0]), row.slice(1).join(" ")] as const)
    .filter(([key, value]) => key && value);
  return new Map(entries);
}

function readSources(blocks: DocxBlock[] | undefined): CaseSource[] {
  const sources: CaseSource[] = [];
  for (const block of paragraphBlocks(blocks)) {
    const match = block.text.match(/^来源\s*\d+\s*[　\s]+([\s\S]+)$/);
    if (!match) continue;
    const [firstLine = "", ...noteLines] = match[1].split(/\n+/);
    const [labelPart = "", detailPart = ""] = firstLine.split(
      /\s*[｜|]\s*/,
      2,
    );
    const details = detailPart
      .split(/\s*·\s*/)
      .map((item) => item.trim())
      .filter(Boolean);
    const kindRaw = details[2];
    const kind: CaseSource["kind"] | undefined =
      kindRaw === "官方" ||
      kindRaw === "裁判" ||
      kindRaw === "新闻" ||
      kindRaw === "研究"
        ? kindRaw
        : undefined;
    const url =
      block.links.find((link) => /^https?:\/\//.test(link)) ?? "";
    if (!url) continue;
    sources.push({
      label: labelPart.trim() || "打开来源",
      url,
      publisher: details[0] || undefined,
      publishedAt: details[1] || undefined,
      kind,
      note: noteLines.join("\n").trim() || undefined,
    });
  }
  return sources;
}

function readRoles(table: TableBlock | undefined): CaseRole[] {
  if (!table) return [];
  return dataRows(table).map((row) => {
    const grounds = splitBullets(row["事实与法律依据"] ?? row["依据"] ?? "");
    return {
      role: row["程序角色"] ?? row["角色"] ?? "当事人",
      party: row["当事人"] ?? row["主体"] ?? "未填写",
      claim: row["请求"] ?? row["主张"] ?? "未填写",
      grounds: grounds.length ? grounds : ["主稿未单列进一步依据。"],
    };
  });
}

function readEvidence(
  table: TableBlock | undefined,
  edgeTable: TableBlock | undefined,
): { nodes: EvidenceNode[]; edges: EvidenceEdge[] } {
  if (!table) return { nodes: [], edges: [] };

  const nodes = dataRows(table).map((row, index) => {
    const id = row["编号"] || `E${index + 1}`;
    const title = row["证据"] || `证据 ${index + 1}`;
    const status = normalizeEvidenceStatus(row["法院态度"]);
    const citation = row["原文定位"] || "未填写原文定位";
    return {
      id,
      title,
      category: normalizeEvidenceCategory(
        row["证据类型"] ?? row["类型"],
      ),
      status,
      proves: row["证明对象"] || "未填写证明对象",
      finding:
        row["法院认定"] ||
        `法院对“${title}”持${status}态度；原文定位：${citation}。`,
      citation,
      summary:
        row["说明"] ||
        `${row["证明对象"] || "证明对象未填写"}。法院态度：${status}。`,
      x: 6 + (index % 4) * 24,
      y: 16 + Math.floor(index / 4) * 26,
    };
  });

  const edges = edgeTable ? dataRows(edgeTable).map((row) => ({
    from: row["起点"] ?? row["来源"] ?? "",
    to: row["终点"] ?? row["目标"] ?? "",
    label: row["关系"] ?? row["标签"] ?? "支持",
  })) : [];

  const explicitEdges = edges.filter(
    (edge) =>
      edge.from &&
      edge.to &&
      nodes.some((node) => node.id === edge.from) &&
      nodes.some((node) => node.id === edge.to),
  );

  return {
    nodes,
    edges: explicitEdges.length ? explicitEdges : deriveEvidenceEdges(nodes),
  };
}

function readRelations(
  table: TableBlock | undefined,
  edgeTable: TableBlock | undefined,
): { nodes: RelationNode[]; edges: RelationEdge[] } {
  if (!table) return { nodes: [], edges: [] };

  const typeCounts: Record<string, number> = {};
  const nodes = dataRows(table).map((row, index) => {
    const type = normalizeRelationType(row["关系类型"] ?? row["类型"]);
    typeCounts[type] = (typeCounts[type] ?? 0) + 1;
    const occurrence = typeCounts[type] - 1;
    const position: Record<RelationNode["type"], { x: number; y: number }> = {
      主体: { x: occurrence % 2 === 0 ? 8 : 68, y: 16 + occurrence * 20 },
      权利义务: { x: 38, y: 44 },
      法律依据: { x: 8, y: 72 },
      争议焦点: { x: 38, y: 72 },
      裁判结论: { x: 68, y: 72 },
      开源对象: { x: 8, y: 18 },
    };
    return {
      id: row["编号"] || `R${index + 1}`,
      type,
      title: row["节点标题"] || `关系节点 ${index + 1}`,
      description: row["说明"] || "未填写说明",
      ...position[type],
    };
  });

  const edges = edgeTable ? dataRows(edgeTable).map((row) => ({
    from: row["起点"] ?? row["来源"] ?? "",
    to: row["终点"] ?? row["目标"] ?? "",
    label: row["关系"] ?? row["标签"] ?? "关联",
  })) : [];

  const explicitEdges = edges.filter(
    (edge) =>
      edge.from &&
      edge.to &&
      nodes.some((node) => node.id === edge.from) &&
      nodes.some((node) => node.id === edge.to),
  );

  return {
    nodes,
    edges: explicitEdges.length ? explicitEdges : deriveRelationEdges(nodes),
  };
}

function readInsight(blocks: DocxBlock[] | undefined) {
  const paragraphs = paragraphBlocks(blocks);
  const read = (label: RegExp, fallbackIndex: number) => {
    const found = paragraphs.find((block) => label.test(block.text));
    return found
      ? stripLabel(found.text, label)
      : stripLabel(paragraphs[fallbackIndex]?.text ?? "", /^$/) || "";
  };
  return {
    conclusion: read(/^分析结论[。:：]\s*/, 0),
    transferableMethod: read(/^可迁移方法[。:：]\s*/, 1),
    openQuestion: read(/^尚未解决的问题[。:：]\s*/, 2),
  };
}

function readKeyValueFields(
  blocks: DocxBlock[] | undefined,
): Map<string, string> {
  const table = findTable(blocks, ["字段", "内容"]);
  if (!table) return new Map();
  return new Map(
    dataRows(table)
      .map((row) => [
        normalizeKey(row["字段"] ?? ""),
        normalizeInlineText(row["内容"] ?? ""),
      ] as const)
      .filter(([key, value]) => key && value),
  );
}

function readProceduralHistory(
  blocks: DocxBlock[] | undefined,
  caseId: string,
): CaseRecord["proceduralHistory"] | undefined {
  const compactTable =
    findTable(blocks, [
      "日期",
      "程序阶段",
      "机关与案号",
      "认定内容",
    ]) ??
    findTable(blocks, [
      "日期",
      "程序阶段",
      "法院与案号",
      "裁判内容",
    ]);
  if (compactTable) {
    const compactSteps = dataRows(compactTable)
      .map((row, index) => {
        const courtAndCitation = splitLines(
          row["机关与案号"] ?? row["法院与案号"] ?? "",
        );
        const content = splitProcedureContent(
          row["认定内容"] ?? row["裁判内容"] ?? "",
        );
        return {
          id: `${caseId}-procedure-${index + 1}`,
          date: (row["日期"] ?? "").replace(/\//g, "-").trim(),
          stage: (row["程序阶段"] ?? "").trim(),
          court: courtAndCitation[0] ?? "",
          citation:
            stripLabel(
              courtAndCitation.find((line) =>
                /^(案号|引证)[：:]/.test(line),
              ) ?? "",
              /^(案号|引证)[：:]\s*/,
            ) || undefined,
          claims: content.claims,
          issues: splitBullets(content.issues),
          reasoning: splitBullets(content.reasoning),
          decision: content.decision,
        };
      })
      .filter((step) => step.date && step.stage && step.court);
    if (compactSteps.length) return compactSteps;
  }

  const table = findTable(blocks, [
    "日期",
    "程序阶段",
    "法院",
    "请求或上诉理由",
    "争议焦点",
    "法院认定",
    "裁判结果",
  ]);
  if (!table) return undefined;

  const steps = dataRows(table)
    .map((row, index) => ({
      id: `${caseId}-procedure-${index + 1}`,
      date: (row["日期"] ?? "").replace(/\//g, "-").trim(),
      stage: (row["程序阶段"] ?? "").trim(),
      court: (row["法院"] ?? "").trim(),
      citation: (row["案号或引证"] ?? "").trim() || undefined,
      claims: (row["请求或上诉理由"] ?? "").trim(),
      issues: splitBullets(row["争议焦点"] ?? ""),
      reasoning: splitBullets(row["法院认定"] ?? ""),
      decision: (row["裁判结果"] ?? "").trim(),
    }))
    .filter((step) => step.date && step.stage && step.court);

  return steps.length ? steps : undefined;
}

function splitProcedureContent(value: string) {
  const result = {
    claims: "",
    issues: "",
    reasoning: "",
    decision: "",
  };
  const fieldMap: Record<string, keyof typeof result> = {
    请求与上诉理由: "claims",
    请求或上诉理由: "claims",
    争议焦点: "issues",
    法院认定: "reasoning",
    机关认定: "reasoning",
    裁判理由: "reasoning",
    裁判结果: "decision",
    处理结果: "decision",
  };
  let current: keyof typeof result | null = null;
  for (const rawLine of value.split(/\n+/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const match = line.match(
      /^(请求与上诉理由|请求或上诉理由|争议焦点|法院认定|机关认定|裁判理由|裁判结果|处理结果)[：:]\s*(.*)$/,
    );
    if (match) {
      current = fieldMap[match[1]];
      result[current] = match[2]?.trim() ?? "";
      continue;
    }
    if (!current) continue;
    result[current] = `${result[current]}\n${line}`.trim();
  }
  return result;
}

function readLegalNorms(
  blocks: DocxBlock[] | undefined,
  caseId: string,
  errors: ImportIssue[],
  warnings: ImportIssue[],
): CaseLawApplication[] {
  const fieldNorms = tableBlocks(blocks)
    .filter((table) => {
      const headers = (table.rows[0] ?? []).map(normalizeKey);
      return headers.includes("字段") && headers.includes("内容");
    })
    .map(
      (table) =>
        new Map(
          dataRows(table)
            .map((row) => [
              normalizeKey(row["字段"] ?? ""),
              row["内容"] ?? "",
            ] as const)
            .filter(([key, value]) => key && value),
        ),
    )
    .filter((fields) => Boolean(fields.get("规范编号")))
    .map((fields) => ({
      lawId: fields.get("规范编号") ?? "",
      applicationType: fields.get("适用关系") ?? "未填写适用关系",
      judgeApplication: fields.get("法官适用") ?? "未填写法官适用",
      judgeInterpretation: fields.get("法官解释") ?? "未填写法官解释",
      locator: fields.get("原文定位") ?? "未填写原文定位",
      analysis: {
        doctrine: fields.get("规范目的与法理") ?? "未填写规范法理",
        framework: fields.get("评价框架") ?? "未填写评价框架",
        caseMapping: fields.get("事实映射") ?? "未填写事实映射",
        evaluation: fields.get("解释评价") ?? "未填写解释评价",
        boundary: fields.get("适用边界") ?? "未填写适用边界",
      },
    }));
  if (fieldNorms.length) return fieldNorms;

  const applyTable = findTable(blocks, [
    "规范编号",
    "适用关系",
    "法官适用",
    "法官解释",
  ]);
  const analysisTable = findTable(blocks, [
    "规范编号",
    "规范目的与法理",
    "评价框架",
    "事实映射",
  ]);
  if (!applyTable || !analysisTable) {
    return [];
  }

  const analyses = new Map(
    dataRows(analysisTable).map((row) => [
      (row["规范编号"] ?? "").trim(),
      row,
    ]),
  );
  const applications = dataRows(applyTable)
    .filter((row) => Boolean((row["规范编号"] ?? "").trim()))
    .map((row) => {
      const lawId = (row["规范编号"] ?? "").trim();
      const analysis = analyses.get(lawId);
      if (!analysis) {
        errors.push({
          severity: "error",
          caseId,
          message: `法律规范 ${lawId} 缺少对应的研究分析行。`,
        });
      }
      return {
        lawId,
        applicationType: row["适用关系"] || "未填写适用关系",
        judgeApplication: row["法官适用"] || "未填写法官适用",
        judgeInterpretation: row["法官解释"] || "未填写法官解释",
        locator: row["原文定位"] || "未填写原文定位",
        analysis: {
          doctrine: analysis?.["规范目的与法理"] ?? "未填写规范法理",
          framework: analysis?.["评价框架"] ?? "未填写评价框架",
          caseMapping: analysis?.["事实映射"] ?? "未填写事实映射",
          evaluation: analysis?.["解释评价"] ?? "未填写解释评价",
          boundary: analysis?.["适用边界"] ?? "未填写适用边界",
        },
      };
    });

  if (!applications.length) {
    warnings.push({
      severity: "warning",
      caseId,
      message: "“法律规范字段”尚未录入规范编号。",
    });
  }
  return applications;
}

function findTable(
  blocks: DocxBlock[] | undefined,
  requiredHeaders: string[],
): TableBlock | undefined {
  return tableBlocks(blocks).find((table) => {
    const headers = (table.rows[0] ?? []).map(normalizeKey);
    return requiredHeaders.every((required) =>
      headers.some(
        (header) =>
          header.includes(normalizeKey(required)) ||
          normalizeKey(required).includes(header),
      ),
    );
  });
}

function findEdgeTable(blocks: DocxBlock[] | undefined): TableBlock | undefined {
  return tableBlocks(blocks).find((table) => {
    const headers = (table.rows[0] ?? []).map(normalizeKey);
    return (
      headers.some((header) => ["起点", "来源"].includes(header)) &&
      headers.some((header) => ["终点", "目标"].includes(header)) &&
      headers.some((header) => ["关系", "标签"].includes(header))
    );
  });
}

function dataRows(table: TableBlock): Array<Record<string, string>> {
  const [headerRow = [], ...rows] = table.rows;
  const headers = headerRow.map(normalizeKey);
  return rows
    .filter((row) => row.some(Boolean))
    .map((row) =>
      Object.fromEntries(headers.map((header, index) => [header, row[index] ?? ""])),
    );
}

function paragraphBlocks(blocks: DocxBlock[] | undefined): ParagraphBlock[] {
  return (blocks ?? []).filter(
    (block): block is ParagraphBlock => block.kind === "paragraph",
  );
}

function tableBlocks(blocks: DocxBlock[] | undefined): TableBlock[] {
  return (blocks ?? []).filter(
    (block): block is TableBlock => block.kind === "table",
  );
}

function joinParagraphs(blocks: DocxBlock[] | undefined): string {
  return paragraphBlocks(blocks)
    .map((block) => block.text)
    .join(" ")
    .trim();
}

function normalizeHeading(value: string): string {
  return value
    .toLocaleLowerCase("zh-CN")
    .replace(/[\s:：]+/g, "");
}

function normalizeKey(value: string): string {
  return value.replace(/[\s\n]+/g, "").replace(/[：:]/g, "").trim();
}

function splitBullets(value: string): string[] {
  return value
    .split(/[•·\n]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function stripLabel(value: string, label: RegExp): string {
  return value.replace(label, "").trim();
}

function splitLines(value: string): string[] {
  return value
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function stripBookTitle(value: string): string {
  return value.replace(/^《|》$/g, "").trim();
}

function normalizeJurisdiction(value: string | undefined): Jurisdiction {
  return value?.includes("域外") ? "域外" : "中国大陆";
}

function normalizeLanguage(value: string | undefined): Language {
  return /英文|English/i.test(value ?? "") ? "英文" : "中文";
}

function normalizeCaseType(value: string | undefined): CaseType {
  if (value?.includes("事件")) return "事件";
  if (value?.includes("行政")) return "行政";
  if (value?.includes("刑事")) return "刑事";
  return "民事";
}

function normalizeCaseChannels(value: string | undefined): CaseChannel[] {
  const allowed: CaseChannel[] = ["司法", "行政", "仲裁", "热点事件观察"];
  const selected = allowed.filter((channel) => value?.includes(channel));
  return selected.length ? selected : ["司法"];
}

function normalizeOpenSourceScope(
  value: string | undefined,
): OpenSourceScope | undefined {
  if (normalizeHeading(value ?? "") === normalizeHeading("核心开源案")) {
    return "core";
  }
  if (
    normalizeHeading(value ?? "") ===
    normalizeHeading("开放基础设施案")
  ) {
    return "infrastructure";
  }
  return undefined;
}

function normalizeTopics(value: string | undefined): Topic[] {
  const allowed: Topic[] = [
    "隐私",
    "个人信息",
    "数据",
    "平台责任",
    "算法与人工智能",
    "网络安全",
    "知识产权",
    "开源与软件",
    "消费者保护",
    "数字行政",
    "数据犯罪",
    "人格权",
  ];
  const selected = allowed.filter((topic) => value?.includes(topic));
  return selected.length ? selected : ["数据"];
}

function normalizeLawLevel(value: string | undefined): LawLevel {
  if (value?.includes("宪法")) return "宪法条款";
  if (value?.includes("司法解释")) return "司法解释";
  if (value?.includes("联邦")) return "联邦制定法";
  if (value?.includes("行政法规")) return "行政法规";
  if (value?.includes("部门规章")) return "部门规章";
  if (value?.includes("域外立法")) return "域外立法";
  if (value?.includes("许可协议")) return "许可协议";
  if (value?.includes("判例规则")) return "判例规则";
  return "法律";
}

const LAW_THEME_NAMES: Record<LawThemeId, string> = {
  "lawful-basis": "个人信息处理的合法性基础",
  "consent-transparency": "告知、同意与透明度",
  "sensitive-children": "敏感个人信息与儿童保护",
  "data-security": "数据安全与泄露应对",
  "platform-responsibility": "平台责任与在线争议",
  "algorithm-ai": "自动化决策与人工智能",
  "data-competition": "数据竞争与商业秘密",
  "open-source-software": "开源与软件知识产权",
  "consumer-digital": "消费者数字权益",
  "digital-administration": "政府信息公开与数字行政",
  "data-crime": "数据犯罪与系统安全",
  "foreign-data": "域外数据、隐私与软件规则",
};

function normalizeLawThemeId(
  value: string | undefined,
  jurisdiction: string,
  topics: Topic[],
): LawThemeId {
  if (value && value in LAW_THEME_NAMES) return value as LawThemeId;
  if (jurisdiction.includes("域外")) return "foreign-data";
  if (topics.includes("数据犯罪")) return "data-crime";
  if (topics.includes("开源与软件")) return "open-source-software";
  if (topics.includes("算法与人工智能")) return "algorithm-ai";
  if (topics.includes("数字行政")) return "digital-administration";
  if (topics.includes("平台责任")) return "platform-responsibility";
  return "lawful-basis";
}

function lawThemeName(themeId: LawThemeId): string {
  return LAW_THEME_NAMES[themeId];
}

function lawThemeOrder(themeId: LawThemeId): number {
  return (
    Object.keys(LAW_THEME_NAMES) as LawThemeId[]
  ).indexOf(themeId) + 1;
}

function normalizeEvidenceCategory(
  value: string | undefined,
): EvidenceNode["category"] {
  if (value?.includes("电子数据")) return "电子数据";
  if (value?.includes("当事人陈述")) return "当事人陈述";
  if (value?.includes("鉴定")) return "鉴定意见";
  return "书证";
}

function normalizeEvidenceStatus(
  value: string | undefined,
): EvidenceNode["status"] {
  if (value?.includes("部分")) return "部分采信";
  if (value?.includes("未采信") || value?.includes("不采信")) return "未采信";
  if (value?.includes("采信")) return "采信";
  return "争点";
}

function normalizeRelationType(
  value: string | undefined,
): RelationNode["type"] {
  if (value?.includes("开源")) return "开源对象";
  if (value?.includes("权利义务")) return "权利义务";
  if (value?.includes("法律依据")) return "法律依据";
  if (value?.includes("争议焦点") || value?.includes("争点")) return "争议焦点";
  if (value?.includes("裁判结论") || value?.includes("结论")) return "裁判结论";
  return "主体";
}

function deriveEvidenceEdges(nodes: EvidenceNode[]): EvidenceEdge[] {
  const focus =
    nodes.find((node) => node.status === "争点") ??
    nodes.find((node) => node.title.includes("争议焦点"));
  if (!focus) return [];
  return nodes
    .filter((node) => node.id !== focus.id)
    .map((node) => ({
      from: node.id,
      to: focus.id,
      label: "支持争点",
    }));
}

function deriveRelationEdges(nodes: RelationNode[]): RelationEdge[] {
  const subjects = nodes.filter((node) => node.type === "主体");
  const duties = nodes.filter((node) => node.type === "权利义务");
  const authorities = nodes.filter((node) => node.type === "法律依据");
  const disputes = nodes.filter((node) => node.type === "争议焦点");
  const conclusions = nodes.filter((node) => node.type === "裁判结论");
  const edges: RelationEdge[] = [];

  subjects.forEach((subject) => {
    duties.forEach((duty) => {
      edges.push({ from: subject.id, to: duty.id, label: "参与" });
    });
  });
  duties.forEach((duty) => {
    disputes.forEach((dispute) => {
      edges.push({ from: duty.id, to: dispute.id, label: "评价" });
    });
  });
  authorities.forEach((authority) => {
    disputes.forEach((dispute) => {
      edges.push({ from: authority.id, to: dispute.id, label: "适用" });
    });
  });
  disputes.forEach((dispute) => {
    conclusions.forEach((conclusion) => {
      edges.push({ from: dispute.id, to: conclusion.id, label: "导出" });
    });
  });

  return edges;
}

function makeShortTitle(value: string): string {
  const withoutQuestion = value.replace(/[？?]\s*$/, "");
  if (withoutQuestion.length <= 28) return withoutQuestion;
  return `${withoutQuestion.slice(0, 27)}…`;
}

async function sha256(buffer: ArrayBuffer): Promise<string> {
  if (window.crypto?.subtle) {
    const digest = await window.crypto.subtle.digest("SHA-256", buffer);
    return Array.from(new Uint8Array(digest))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }
  return String(buffer.byteLength);
}
