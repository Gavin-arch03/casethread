import caseData from "./curated-cases.json";
import lawData from "./laws.json";
import lawThemeData from "./law-themes.json";
import openSourceLawApplications from "./openSourceLawApplications.json";
import { buildBasicFacts } from "./caseBasicFacts";
import { administrativeCases } from "./administrativeCases";
import { hotspotCases } from "./hotspotCases";
import { normalizeOpenSourceCases } from "./openSource";
import { openSourceCases } from "./openSourceCases";
import {
  isRetainedCase,
  openSourcePortfolio,
} from "./openSourcePortfolio";
import type {
  CaseLawApplication,
  CaseRecord,
  CaseSource,
  CaseChannel,
  LawRecord,
  LawTheme,
  Topic,
} from "../types";

const originalCases = caseData as unknown as CaseRecord[];
const supplementalLaws = openSourceLawApplications.laws as LawRecord[];
const supplementalApplications =
  openSourceLawApplications.applications as Record<
    string,
    CaseLawApplication[]
  >;

const supplementalTopicGroups: {
  topics: Topic[];
  basis: string;
  ids: string[];
}[] = [
  {
    topics: ["数据"],
    basis:
      "案件虽以著作权为诉由，但实质分析对象包括用户上传图片、模型训练材料、生成调用记录和内容推荐信息。该“数据”标签属于研究分类，不表示法院另行认定数据违法。",
    ids: ["CAND-CN-27"],
  },
  {
    topics: ["数据"],
    basis:
      "案件以源代码、目标程序、数据库结构、接口材料或分发数据为载体，审查复制、修改、披露与许可边界。该标签描述争议客体，不把著作权案误写成数据保护执法案。",
    ids: [
      "CAND-CN-29",
      "CAND-CN-30",
      "CAND-CN-31",
      "OS-CN-001",
      "OS-CN-002",
      "OS-CN-005",
      "OS-CN-007",
      "OS-CN-011",
      "OS-CN-013",
      "OS-CN-016",
      "OS-CN-017",
      "OS-CN-027",
    ],
  },
  {
    topics: ["数据"],
    basis:
      "案件围绕指令集、助记符、技术手册和章节编排等技术资料展开。此处将机器可读指令表达和参考文档作为数据载体分析，不表示法院适用数据保护法作出裁判。",
    ids: ["CAND-CN-36"],
  },
  {
    topics: ["数据"],
    basis:
      "案件审查平台公示主体信息、账号身份、交易记录、短视频传播数据或投诉移送信息。该标签聚焦行政判断所依赖的信息流，不表示法院认定个人信息权益成立。",
    ids: ["CAND-CN-50", "CAND-CN-51", "CAND-CN-54", "CAND-CN-56"],
  },
  {
    topics: ["数据"],
    basis:
      "案件争议涉及软件交付、源代码、技术文档、系统接口和履行记录。把相关材料作为数据资产分析，用于区分合同义务与代码控制边界。",
    ids: ["OS-CN-023", "OS-CN-024", "OS-CN-025"],
  },
  {
    topics: ["数据"],
    basis:
      "案件围绕程序代码、接口、文件格式、许可密钥或兼容实现的复制与研究。该“数据”标签用于识别机器可读材料和互操作信息，不扩张为一般数据权结论。",
    ids: [
      "OS-UK-02",
      "OS-UK-06",
      "OS-EU-01",
      "OS-EU-02",
      "OS-US-01",
      "OS-US-02",
      "OS-US-03",
      "OS-US-04",
      "OS-US-05",
      "OS-US-06",
      "OS-US-07",
    ],
  },
];

const supplementalTopics = new Map(
  supplementalTopicGroups.flatMap((group) =>
    group.ids.map((id) => [id, group] as const),
  ),
);

function mergeByKey<T>(
  primary: T[],
  supplemental: T[],
  getKey: (item: T) => string,
): T[] {
  const merged = new Map(primary.map((item) => [getKey(item), item]));
  for (const item of supplemental) {
    const key = getKey(item);
    if (!merged.has(key)) {
      merged.set(key, item);
    }
  }
  return [...merged.values()];
}

const normalizedCases = normalizeOpenSourceCases([
  ...originalCases,
  ...openSourceCases,
]);

export const allSourceCases = normalizedCases;

export function applyRetainedCasePortfolio(
  records: CaseRecord[],
): CaseRecord[] {
  return records.filter((record) => isRetainedCase(record.id)).map((record) => {
    const portfolio = openSourcePortfolio[record.id];
    const rawProceduralHistory =
      portfolio?.proceduralHistory ??
      record.proceduralHistory ??
      [
        {
          id: `${record.id}-verified-stage`,
          date: record.decisionDate,
          stage: record.proceduralStage,
          court: record.court,
          citation: record.citation,
          claims:
            portfolio?.claims ??
            "以已核验裁判正文所载诉讼请求和处理事项为限。",
          issues: record.issues,
          reasoning: record.judgeReasoning,
          decision: record.holding,
        },
      ];
    const proceduralHistory = rawProceduralHistory.map((step) => ({
      ...step,
      date: normalizeDecisionDate(step.date),
    }));
    const latestProcedure = [...proceduralHistory]
      .filter((step) => /^\d{4}-\d{2}/.test(step.date))
      .sort((left, right) => left.date.localeCompare(right.date))
      .at(-1);
    const legalNorms = mergeByKey(
      record.legalNorms,
      supplementalApplications[record.id] ?? [],
      (application) => application.lawId,
    );
    const sources = normalizeSources(record);
    const topicSupplement = supplementalTopics.get(record.id);
    const normalized: CaseRecord = {
      ...record,
      recordKind: "formal",
      caseChannels: normalizeFormalChannels(record),
      topics: [
        ...new Set([
          ...record.topics,
          ...(topicSupplement?.topics ?? []),
        ]),
      ],
      topicBasis: record.topicBasis ?? topicSupplement?.basis,
      openSourceRelation: record.openSourceRelation,
      openSourceScope:
        portfolio?.scope ??
        record.openSourceScope ??
        (record.openSourceRelation === "DIRECT" ? "core" : "infrastructure"),
      openSourceBrief:
        portfolio?.brief ??
        record.openSourceBrief ??
        record.openSourceChain.courseMeaning,
      basicFacts: portfolio?.basicFacts ?? record.basicFacts ?? buildBasicFacts(record),
      court: latestProcedure?.court ?? record.court,
      decisionDate:
        latestProcedure?.date ?? normalizeDecisionDate(record.decisionDate),
      citation: latestProcedure?.citation ?? record.citation,
      proceduralStage: latestProcedure?.stage ?? record.proceduralStage,
      proceduralHistory,
      legalNorms,
      sources,
      sourceUrl: sources[0]?.url ?? record.sourceUrl,
      officialLabel: formalLabel(record),
      labelBasis: labelBasis(record),
      impactEvidence: impactEvidence(record),
    };
    const status = evaluateFormalCompleteness(normalized);
    return {
      ...normalized,
      completeness: status.completeness,
      missingFields: status.missingFields,
    };
  });
}

function normalizeFormalChannels(record: CaseRecord): CaseChannel[] {
  if (record.caseChannels?.length) return record.caseChannels;
  return record.caseType === "行政" ? ["行政"] : ["司法"];
}

function normalizeDecisionDate(date: string | undefined): string {
  return !date || /未载明|不详|待核/.test(date) ? "待核" : date;
}

function normalizeSources(record: CaseRecord): CaseSource[] {
  if (record.sources?.length) return record.sources;
  if (!record.sourceUrl) return [];
  const publisher = record.sourceLabel?.split(" · ")[0];
  return [
    {
      label: record.sourceLabel ?? record.title,
      url: record.sourceUrl,
      publisher,
      publishedAt: record.officialPublishedAt,
      kind:
        record.jurisdiction === "域外"
          ? "裁判"
          : /典型案例|案例库|人民法院|网信办|知识产权局/.test(
                record.sourceLabel ?? "",
              )
            ? "官方"
            : "裁判",
    },
  ];
}

function formalLabel(record: CaseRecord): string {
  if (record.jurisdiction === "域外") return "【典型案例】";

  const labels = new Set(
    record.officialLabel?.match(/【[^】]+】/g) ?? [],
  );
  const court = record.court.replace(/\s+/g, "");
  if (court === "最高人民法院") labels.add("【最高院判决】");

  const labelMaterial = [
    record.officialLabel,
    record.title,
    record.sourceLabel,
    record.officialType,
    ...(record.datasetTags ?? []),
  ]
    .filter(Boolean)
    .join(" ");
  if (
    record.officialType === "最高人民法院典型案例" ||
    /最高人民法院[^。；]*典型案例|最高人民法院发布[^。；]*案例/.test(
      labelMaterial,
    )
  ) {
    labels.add("【最高院典型案例】");
  }
  if (
    /【官方执法典型案例】|官方执法典型案例|执法典型案例/.test(
      labelMaterial,
    )
  ) {
    labels.add("【官方执法典型案例】");
  }

  const preferredOrder = [
    "【最高院判决】",
    "【最高院典型案例】",
    "【官方执法典型案例】",
  ];
  return [
    ...preferredOrder.filter((label) => labels.has(label)),
    ...[...labels].filter((label) => !preferredOrder.includes(label)),
  ].join("");
}

function labelBasis(record: CaseRecord): string {
  if (record.jurisdiction === "域外") {
    return `${record.court}；${record.citation ?? "案号待核"}；以域外代表性裁判收录`;
  }
  const label = formalLabel(record);
  const material = [
    record.officialLabel,
    record.sourceLabel,
    record.impactEvidence,
    record.labelBasis,
  ]
    .filter(Boolean)
    .join(" ");
  if (
    label.includes("【官方执法典型案例】") ||
    (record.caseChannels?.includes("行政") &&
      /执法典型案例|典型案例/.test(material))
  ) {
    return record.labelBasis ?? "国家互联网信息办公室公开发布的执法典型案例";
  }
  if (label.includes("【最高院判决】") && label.includes("【最高院典型案例】")) {
    return "最高人民法院作出的生效裁判，并由最高人民法院作为典型案例发布";
  }
  if (label.includes("【最高院判决】")) {
    return "最高人民法院作出的生效裁判";
  }
  if (label.includes("【最高院典型案例】")) {
    return "最高人民法院公开发布的典型案例";
  }
  return record.labelBasis ?? "正式裁判或权威案例材料";
}

function impactEvidence(record: CaseRecord): string {
  if (record.impactEvidence) return record.impactEvidence;
  if (record.jurisdiction === "域外") {
    return `${record.court} ${record.citation ?? ""}；${record.sourceStatus}`.trim();
  }
  if (formalLabel(record).includes("最高院")) {
    return `${formalLabel(record)}；${record.sourceStatus}`;
  }
  return record.sourceStatus;
}

function evaluateFormalCompleteness(record: CaseRecord): {
  completeness: "完整" | "部分闭环" | "待核";
  missingFields: string[];
} {
  const missing = new Set(record.missingFields ?? []);
  if (!record.decisionDate || /待核|不详|未载明/.test(record.decisionDate)) {
    missing.add("裁判或决定日期待核");
  }
  if (
    /暂未载入|不作推断|待核/.test(record.holding) ||
    /正文暂未载入|正文未载入/.test(record.sourceStatus)
  ) {
    missing.add("裁判理由与结果待核");
  }
  if (!record.legalNorms.length) {
    missing.add("法律规范待核");
  }
  if (!record.sources?.length) {
    missing.add("来源链接待核");
  }
  const missingFields = [...missing];
  if (missingFields.includes("裁判理由与结果待核")) {
    return { completeness: "待核", missingFields };
  }
  return {
    completeness: missingFields.length ? "部分闭环" : "完整",
    missingFields,
  };
}

export const curatedCases = [
  ...applyRetainedCasePortfolio(normalizedCases),
  ...administrativeCases,
  ...hotspotCases,
];
export const curatedLaws = mergeByKey(
  lawData as LawRecord[],
  supplementalLaws,
  (law) => law.id,
);
export const curatedLawThemes = lawThemeData as LawTheme[];
