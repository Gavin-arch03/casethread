import chinaSourceData from "./china-open-source.json";
import {
  foreignOpenSourceSeeds,
  type ForeignCaseSeed,
} from "./foreign-open-source-seeds";
import type {
  CaseRecord,
  CaseRole,
  CaseType,
  EvidenceEdge,
  EvidenceNode,
  OpenSourceChain,
  OpenSourceRelation,
  OpenSourceTouchpoint,
  RelationEdge,
  RelationNode,
  Topic,
} from "../types";

interface ChinaCaseSource {
  sourceIndex: number;
  inku: string;
  title: string;
  meta: string;
  cause: string;
  court: string;
  date: string;
  citation: string;
  stage: string;
  query: string;
  url: string;
  full: boolean;
  keywords: string;
  facts: string;
  reasoning: string;
  holding: string;
  index: string;
}

const chinaSourceCases = chinaSourceData as ChinaCaseSource[];

const directQueries = new Set([
  "开源",
  "开源软件",
  "开源代码",
  "计算机软件",
  "计算机软件开发合同",
]);
const analogyQueries = new Set([
  "开放数据",
  "公共数据",
  "应用程序接口",
  "API",
  "数据迁移",
  "网络爬虫",
  "数据抓取",
  "数据库",
  "开放平台",
  "数据共享",
]);

export const chinaOpenSourceCases: CaseRecord[] = chinaSourceCases.map(
  buildChinaCase,
);
export const foreignOpenSourceCases: CaseRecord[] =
  foreignOpenSourceSeeds.map(buildForeignCase);
export const openSourceCases: CaseRecord[] = [
  ...chinaOpenSourceCases,
  ...foreignOpenSourceCases,
];

function buildChinaCase(raw: ChinaCaseSource): CaseRecord {
  const relation = relationForChinaCase(raw);
  const touchpoints = touchpointsForChinaCase(raw, relation);
  const chain = chainForChinaCase(raw, relation);
  const recordId = `OS-CN-${String(raw.sourceIndex + 1).padStart(3, "0")}`;
  const caseType = caseTypeFromMeta(raw.meta);
  const summary = raw.full
    ? compact(raw.facts, 520)
    : `人民法院案例库检索卡载明：${raw.court}，${raw.stage}，案号 ${raw.citation}，案由为${raw.cause}。该案因“${raw.query}”检索纳入；裁判要旨正文暂未载入，不作推断。`;
  const holding = raw.full
    ? raw.holding
    : "裁判要旨正文暂未载入，不作推断。";
  const reasoning = raw.full
    ? splitSentences(raw.reasoning, 5)
    : [
        "当前可核验范围仅为人民法院案例库检索卡所载法院、案号、案由、日期与程序信息。",
        `该案以“${raw.query}”纳入开源法学证据图集，供识别${relation === "DIRECT" ? "代码、许可或软件关系" : relation === "ANALOGY" ? "数据、接口或平台开放边界" : "个人信息与开放技术活动的背景连接"}。`,
        "在正文未载入前，不补写当事人主张、证据采信、裁判理由或最终裁判结论。",
      ];
  const evidence = buildAnalyticalEvidence(recordId, relation, {
    sourceLabel: "人民法院案例库检索卡",
    sourceStatus: raw.full
      ? "人民法院案例库 · 全文已核验"
      : "人民法院案例库 · 检索卡已载明，正文暂未载入",
    sourceSummary: raw.full
      ? compact(raw.reasoning, 180)
      : "检索卡可证明入库编号、案由、法院、案号与程序阶段；不能替代裁判正文。",
    touchpointSummary: touchpointSentence(relation, touchpoints),
    chain,
  });

  return {
    id: recordId,
    title: raw.title,
    shortTitle: shortTitleForChinaCase(raw),
    jurisdiction: "中国大陆",
    jurisdictionDetail: "中国大陆 · 人民法院案例库",
    language: "中文",
    caseType,
    topics: topicsForChinaCase(raw),
    court: raw.court,
    decisionDate: normalizeDate(raw.date),
    proceduralStage: raw.stage,
    sourceStatus: raw.full
      ? "人民法院案例库 · 全文已核验"
      : "人民法院案例库 · 检索卡已载明，正文暂未载入",
    sourceLabel: "人民法院案例库",
    citation: raw.citation,
    sourceUrl: raw.url,
    wordVersion: raw.full
      ? "开源法学案例库 2026.11 / 人民法院案例库全文"
      : "开源法学案例库 2026.11 / 人民法院案例库检索卡",
    datasetTags: ["人民法院案例库", raw.query, raw.full ? "全文" : "检索卡"],
    openSourceRelation: relation,
    openSourceTouchpoints: touchpoints,
    openSourceChain: chain,
    summary,
    roles: rolesForCase(raw.title, raw.facts, raw.query, raw.full),
    issues: [
      raw.full
        ? `如何把“${raw.query}”对应到开源法学中的对象、行为、许可与责任要件？`
        : `该检索卡与“${raw.query}”主题的开源法学连接点是什么？在正文未载入时能证明到什么程度？`,
    ],
    holding,
    judgeReasoning: reasoning,
    insight: {
      conclusion:
        relation === "DIRECT"
          ? "该案可在源代码、软件许可、贡献者关系或软件交付层面直接连接开源法学。"
          : relation === "ANALOGY"
            ? "该案不是开源许可证裁判，但其数据、接口或平台开放边界可作结构类比。"
            : "该案用于提示个人信息、隐私与开放技术活动交叠时的背景风险。",
      transferableMethod: chain.courseMeaning,
      openQuestion: raw.full
        ? "案件中形成的开源/软件裁判规则，在另一种许可证、技术架构或贡献治理下是否仍成立？"
        : "补入裁判正文后，检索卡所载程序信息将与何种事实、证据与裁判理由形成闭环？",
    },
    legalNorms: [],
    evidence,
    relations: buildRelations(recordId, relation, chain, touchpoints),
  };
}

function buildForeignCase(seed: ForeignCaseSeed): CaseRecord {
  const chain: OpenSourceChain = {
    object: objectSentence(seed.relation),
    behavior: firstSentence(seed.summary),
    rule:
      seed.relation === "DIRECT"
        ? "逐项核对源代码、许可条件、复制或分发行为与责任主体"
        : seed.relation === "ANALOGY"
          ? "把数据、接口或数据库结构与开源对象作限定明确的结构类比"
          : "先确认个人信息或隐私处理事实，再说明其与开放技术活动的背景联系",
    holding: firstSentence(seed.holding),
    courseMeaning: seed.courseMeaning,
  };
  const evidence = buildAnalyticalEvidence(seed.id, seed.relation, {
    sourceLabel: seed.sourceLabel,
    sourceStatus: seed.sourceStatus,
    sourceSummary: firstSentence(seed.summary),
    touchpointSummary: touchpointSentence(seed.relation, seed.touchpoints),
    chain,
  });

  return {
    id: seed.id,
    title: seed.title,
    shortTitle: seed.shortTitle,
    jurisdiction: "域外",
    jurisdictionDetail: seed.jurisdictionDetail,
    language: seed.language,
    caseType: seed.caseType,
    topics: uniqueTopics(seed.topics),
    topicBasis: seed.topicBasis,
    court: seed.court,
    decisionDate: seed.decisionDate,
    proceduralStage: seed.proceduralStage,
    sourceStatus: seed.sourceStatus,
    sourceLabel: seed.sourceLabel,
    sources:
      seed.sources ?? [{ label: seed.sourceLabel, url: seed.sourceUrl }],
    citation: seed.citation,
    sourceUrl: seed.sources?.[0]?.url ?? seed.sourceUrl,
    wordVersion: "开源法学案例库 2026.11 / 域外经典案例",
    officialLabel: seed.officialLabel,
    statusLabel: seed.statusLabel,
    datasetTags:
      seed.datasetTags ?? [
        seed.jurisdictionDetail,
        "域外经典",
        relationLabel(seed.relation),
      ],
    openSourceRelation: seed.relation,
    openSourceScope: seed.openSourceScope,
    openSourceTouchpoints: seed.touchpoints,
    openSourceChain: chain,
    summary: seed.summary,
    roles: [
      {
        role: "主张方",
        party: "案件当事人",
        claim: seed.issue,
        grounds: [firstSentence(seed.summary)],
      },
      {
        role: "相对方 / 法院",
        party: "其他程序参与人及裁判机关",
        claim: "围绕开放对象、控制关系与法律责任作出回应并形成裁判。",
        grounds: seed.reasons.slice(0, 2),
      },
    ],
    issues: [seed.issue],
    holding: seed.holding,
    judgeReasoning: seed.reasons,
    insight: {
      conclusion: firstSentence(seed.holding),
      transferableMethod: seed.courseMeaning,
      openQuestion: `若技术架构、许可文本或数据控制方式变化，本案关于“${seed.shortTitle}”的判断边界如何调整？`,
    },
    legalNorms: [],
    evidence,
    relations: buildRelations(
      seed.id,
      seed.relation,
      chain,
      seed.touchpoints,
    ),
  };
}

function relationForChinaCase(raw: ChinaCaseSource): OpenSourceRelation {
  if (directQueries.has(raw.query)) return "DIRECT";
  if (analogyQueries.has(raw.query)) return "ANALOGY";
  return "CONTEXT";
}

function touchpointsForChinaCase(
  raw: ChinaCaseSource,
  relation: OpenSourceRelation,
): OpenSourceTouchpoint[] {
  const text = `${raw.query} ${raw.keywords} ${raw.cause} ${raw.title}`;
  const points = new Set<OpenSourceTouchpoint>();

  if (
    relation === "DIRECT" ||
    /源代码|软件|代码|程序/iu.test(text)
  ) {
    points.add("代码");
  }
  if (/开源|许可|协议|GPL/iu.test(text)) points.add("许可");
  if (/数据|数据库|目录|作品库|作品/iu.test(text)) points.add("数据");
  if (/模型|算法|人工智能/iu.test(text)) points.add("模型");
  if (/贡献者|社区|协作|开源/iu.test(text)) points.add("社区");
  if (/接口|API|平台|互操作/iu.test(text)) points.add("接口");
  if (/标准|规范|格式|数据库/iu.test(text)) points.add("标准");

  if (!points.size) points.add(relation === "DIRECT" ? "代码" : "数据");
  return [...points];
}

function chainForChinaCase(
  raw: ChinaCaseSource,
  relation: OpenSourceRelation,
): OpenSourceChain {
  return {
    object: objectSentence(relation),
    behavior: raw.full
      ? firstSentence(raw.facts)
      : `${raw.court}检索卡记录案由“${raw.cause}”，检索词为“${raw.query}”。`,
    rule:
      relation === "DIRECT"
        ? "核对权利归属、开源许可条件、源代码接触与实际复制/分发行为"
        : relation === "ANALOGY"
          ? "把数据的可访问性、开放平台控制与再利用边界作结构类比"
          : "先界定个人信息处理事实，再区分公开可访问与开源许可",
    holding: raw.full
      ? firstSentence(raw.holding)
      : "裁判要旨正文暂未载入，不作推断。",
    courseMeaning:
      relation === "DIRECT"
        ? "本题直接把软件、代码、许可或贡献者关系放入开源法学分析。"
        : relation === "ANALOGY"
          ? "本题不是开源许可证裁判，但可比较数据或接口的开放程度、控制方式与再利用。"
          : "本题用于识别个人信息、隐私与开放技术活动交叠时的背景边界。",
  };
}

function buildAnalyticalEvidence(
  recordId: string,
  relation: OpenSourceRelation,
  input: {
    sourceLabel: string;
    sourceStatus: string;
    sourceSummary: string;
    touchpointSummary: string;
    chain: OpenSourceChain;
  },
): CaseRecord["evidence"] {
  const nodes: EvidenceNode[] = [
    {
      id: "E1",
      title: input.sourceLabel,
      category: "书证",
      status: "争点",
      proves: "可核验的裁判/程序信息来源",
      finding: input.sourceStatus,
      citation: input.sourceLabel,
      summary: input.sourceSummary,
      x: 8,
      y: 18,
    },
    {
      id: "E2",
      title: relation === "DIRECT" ? "开放技术对象" : "结构类比对象",
      category: "电子数据",
      status: "争点",
      proves: "该案与开源法学的连接层",
      finding: `关系等级：${relationLabel(relation)}`,
      citation: "研究者结构标注",
      summary: input.touchpointSummary,
      x: 38,
      y: 18,
    },
    {
      id: "E3",
      title: "开源连接链",
      category: "当事人陈述",
      status: "争点",
      proves: "对象、行为、规则、裁判与课程意义的分层",
      finding: "研究分析节点，不是法院证据认定",
      citation: `${recordId} / 课程分析`,
      summary: input.chain.courseMeaning,
      x: 68,
      y: 18,
    },
  ];
  const edges: EvidenceEdge[] = [
    { from: "E1", to: "E2", label: "识别触点" },
    { from: "E2", to: "E3", label: "结构分析" },
  ];

  return { nodes, edges };
}

function buildRelations(
  recordId: string,
  relation: OpenSourceRelation,
  chain: OpenSourceChain,
  touchpoints: OpenSourceTouchpoint[],
): CaseRecord["relations"] {
  const nodes: RelationNode[] = [
    {
      id: "R1",
      type: "开源对象",
      title:
        relation === "DIRECT"
          ? touchpoints.slice(0, 2).join(" / ") || "代码 / 许可"
          : relation === "ANALOGY"
            ? touchpoints.slice(0, 2).join(" / ") || "数据 / 接口"
            : "开放技术背景",
      description: chain.object,
      x: 8,
      y: 18,
    },
    {
      id: "R2",
      type: "主体",
      title: "行为主体",
      description: chain.behavior,
      x: 38,
      y: 18,
    },
    {
      id: "R3",
      type: "法律依据",
      title: "判断规则",
      description: chain.rule,
      x: 68,
      y: 18,
    },
    {
      id: "R4",
      type: "争议焦点",
      title: "课程问题",
      description:
        relation === "DIRECT"
          ? "这一对象与行为是否落入开放许可、著作权或合同边界？"
          : relation === "ANALOGY"
            ? "公开、可访问与可再利用之间如何划线？"
            : "个人信息处理与开放技术背景如何相互影响？",
      x: 22,
      y: 72,
    },
    {
      id: "R5",
      type: "裁判结论",
      title: "裁判 / 来源边界",
      description: chain.holding,
      x: 62,
      y: 72,
    },
  ];
  const edges: RelationEdge[] = [
    { from: "R1", to: "R2", label: "作用于" },
    { from: "R2", to: "R3", label: "受评价于" },
    { from: "R3", to: "R4", label: "形成问题" },
    { from: "R4", to: "R5", label: "导出结论" },
    { from: "R1", to: "R4", label: "课程连接" },
    { from: "R5", to: "R3", label: "回写规则" },
  ];

  return { nodes, edges };
}

function rolesForCase(
  title: string,
  facts: string,
  query: string,
  hasFullText: boolean,
): CaseRole[] {
  const plaintiff =
    facts.match(/([^，。；：\s]{2,55})诉称/u)?.[1] ??
    title.split("诉")[0]?.slice(0, 48) ??
    "案件当事人";
  const defendant =
    facts.match(/([^，。；：\s]{2,55})辩称/u)?.[1] ??
    title.split("诉")[1]?.split("、")[0]?.replace(/案$/u, "").slice(0, 48) ??
    "其他程序参与人";

  return [
    {
      role: "主张方",
      party: plaintiff,
      claim: `围绕“${query}”相关事实提出请求或指控。`,
      grounds: [
        hasFullText
          ? firstSentence(facts)
          : "检索卡正文未载入，具体主张不作推断。",
      ],
    },
    {
      role: "相对方",
      party: defendant,
      claim: "提出抗辩、说明或其他程序性回应。",
      grounds: [
        hasFullText
          ? "具体抗辩与证据评价以已载入裁判正文为限。"
          : "检索卡未载明抗辩内容，不以页外材料补写。",
      ],
    },
  ];
}

function topicsForChinaCase(raw: ChinaCaseSource): Topic[] {
  const topics: Topic[] = [];
  const text = `${raw.title} ${raw.cause} ${raw.query} ${raw.keywords}`;

  if (directQueries.has(raw.query)) {
    topics.push("开源与软件", "知识产权");
  }
  if (analogyQueries.has(raw.query)) {
    topics.push("数据");
    if (["开放平台", "数据抓取", "网络爬虫", "数据共享"].includes(raw.query)) {
      topics.push("平台责任");
    }
    if (["开放数据", "公共数据"].includes(raw.query)) {
      topics.push("数字行政");
    }
  }
  if (raw.query === "侵犯公民个人信息") {
    topics.push("个人信息", "数据犯罪", "数据");
  }
  if (/著作权|信息网络传播|作品/iu.test(text)) {
    topics.push("知识产权");
  }
  if (/商业秘密|技术秘密/iu.test(text)) {
    topics.push("知识产权");
  }
  if (/行政|行政复议|知识产权局/iu.test(text) && !topics.includes("数字行政")) {
    topics.push("数字行政");
  }
  if (/算法|人工智能|模型/iu.test(text)) {
    topics.push("算法与人工智能");
  }
  if (/公民个人信息|个人信息/iu.test(text) && !topics.includes("个人信息")) {
    topics.push("个人信息");
  }
  if (!topics.length) topics.push("数据");

  return uniqueTopics(topics);
}

function uniqueTopics(topics: Topic[]): Topic[] {
  return [...new Set(topics)];
}

function caseTypeFromMeta(meta: string): CaseType {
  const rawType = meta.split(" / ")[1]?.trim();
  if (rawType === "刑事" || rawType === "行政") return rawType;
  return "民事";
}

function shortTitleForChinaCase(raw: ChinaCaseSource): string {
  const cleanTitle = raw.title
    .replace(/^指导性案例\d+号[：:]\s*/u, "")
    .replace(/[，。].*$/u, "")
    .replace(/案$/u, "");
  const core = cleanTitle.slice(0, 24);
  return `${raw.query} · ${core}${cleanTitle.length > 24 ? "…" : ""}`;
}

function touchpointSentence(
  relation: OpenSourceRelation,
  touchpoints: OpenSourceTouchpoint[],
): string {
  if (relation === "DIRECT") {
    return `本案触及${touchpoints.join("、")}，可按源代码、许可条件、软件交付或贡献者关系直接分析。`;
  }
  if (relation === "ANALOGY") {
    return `本案触及${touchpoints.join("、")}，作为数据、接口或平台开放边界的结构类比，不直接等同于开源许可证裁判。`;
  }
  return `本案保留为${touchpoints.join("、")}相关的背景案例；公开可访问不等于开源许可。`;
}

function objectSentence(relation: OpenSourceRelation): string {
  if (relation === "DIRECT") return "源代码、软件组件、许可条件及贡献关系";
  if (relation === "ANALOGY") return "数据、接口、数据库结构或其平台控制方式";
  return "个人信息、隐私处理与开放技术活动背景";
}

function relationLabel(relation: OpenSourceRelation): string {
  if (relation === "DIRECT") return "直接案";
  if (relation === "ANALOGY") return "结构类比案";
  return "背景关联案";
}

function normalizeDate(value: string): string {
  return value.replace(/\./gu, "-");
}

function firstSentence(value: string): string {
  return compact(value.split(/[。；]/u).find(Boolean) ?? value, 220);
}

function compact(value: string, maxLength: number): string {
  const normalized = value.replace(/\s+/gu, " ").trim();
  return normalized.length > maxLength
    ? `${normalized.slice(0, maxLength)}…`
    : normalized;
}

function splitSentences(value: string, maxItems: number): string[] {
  const sentences = value
    .split(/。(?!\d)/u)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 8)
    .map((sentence) => `${sentence}。`);
  if (!sentences.length) return [compact(value, 400)];
  return sentences.slice(0, maxItems).map((sentence) => compact(sentence, 420));
}
