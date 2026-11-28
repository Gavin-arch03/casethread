import type {
  CaseRecord,
  OpenSourceChain,
  OpenSourceRelation,
  OpenSourceScope,
  OpenSourceTouchpoint,
  RelationEdge,
  RelationNode,
} from "../types";

type CaseWithOptionalOpenSource = Omit<
  CaseRecord,
  "openSourceRelation" | "openSourceTouchpoints" | "openSourceChain"
> & {
  openSourceRelation?: OpenSourceRelation;
  openSourceTouchpoints?: OpenSourceTouchpoint[];
  openSourceChain?: OpenSourceChain;
};

export const openSourceRelationLabels: Record<OpenSourceRelation, string> = {
  DIRECT: "直接案",
  ANALOGY: "结构类比案",
  CONTEXT: "背景关联案",
};

export const openSourceScopeLabels: Record<OpenSourceScope, string> = {
  core: "核心开源案",
  infrastructure: "开放基础设施案",
};

export const openSourceScopeDescriptions: Record<OpenSourceScope, string> = {
  core:
    "案件直接处理开源代码、开源许可证、贡献者关系、模型权重或开放社区责任。",
  infrastructure:
    "案件直接决定接口、兼容实现、模拟器、反向工程或开放技术基础设施的责任边界。",
};

export const openSourceRelationDescriptions: Record<
  OpenSourceRelation,
  string
> = {
  DIRECT: "案件直接触及代码、软件、许可证、贡献者或开源对象。",
  ANALOGY: "案件围绕数据、接口、数据库或平台开放边界，可作结构类比。",
  CONTEXT: "案件保留个人信息、隐私或开放技术活动背景，不直接等同开源许可。",
};

export function relationLabel(relation: OpenSourceRelation): string {
  return openSourceRelationLabels[relation];
}

export function scopeLabel(scope: OpenSourceScope): string {
  return openSourceScopeLabels[scope];
}

const directPattern =
  /开源|源代码|GPL|OpenWRT|许可证|许可协议|软件接口|软件著作权|计算机软件/iu;
const analogyPattern =
  /数据|数据库|爬虫|抓取|开放平台|接口|迁移|共享|模型|算法|作品库|检索/iu;

export function inferOpenSourceRelation(
  record: Pick<
    CaseRecord,
    "title" | "shortTitle" | "topics" | "summary" | "holding" | "datasetTags"
  >,
): OpenSourceRelation {
  const tags = record.datasetTags?.join(" ") ?? "";
  const headline = `${record.title} ${record.shortTitle} ${tags}`;

  if (
    record.topics.includes("开源与软件") ||
    directPattern.test(headline)
  ) {
    return "DIRECT";
  }

  if (
    record.topics.some((topic) =>
      ["数据", "平台责任", "算法与人工智能", "知识产权"].includes(topic),
    ) ||
    analogyPattern.test(headline)
  ) {
    return "ANALOGY";
  }

  return "CONTEXT";
}

export function inferOpenSourceTouchpoints(
  record: Pick<
    CaseRecord,
    "title" | "shortTitle" | "topics" | "summary" | "holding" | "datasetTags"
  >,
  relation: OpenSourceRelation,
): OpenSourceTouchpoint[] {
  const text = [
    record.title,
    record.shortTitle,
    record.summary,
    record.holding,
    ...(record.datasetTags ?? []),
  ].join(" ");
  const touchpoints = new Set<OpenSourceTouchpoint>();

  if (/开源|源代码|软件|代码|OpenWRT|GPL/iu.test(text) || relation === "DIRECT") {
    touchpoints.add("代码");
  }
  if (/许可证|许可协议|GPL|MIT|Apache|合同性质|授权/iu.test(text)) {
    touchpoints.add("许可");
  }
  if (/数据|数据库|爬虫|抓取|语料|作品库/iu.test(text)) {
    touchpoints.add("数据");
  }
  if (/模型|训练|人工智能|算法|生成式/iu.test(text)) {
    touchpoints.add("模型");
  }
  if (/社区|贡献者|开发者|协作|共识/iu.test(text)) {
    touchpoints.add("社区");
  }
  if (/接口|API|互操作|兼容|平台/iu.test(text)) {
    touchpoints.add("接口");
  }
  if (/标准|技术规范|协议规则|格式/iu.test(text)) {
    touchpoints.add("标准");
  }

  if (!touchpoints.size) {
    touchpoints.add(relation === "DIRECT" ? "代码" : "数据");
  }

  return [...touchpoints];
}

export function inferOpenSourceChain(
  record: Pick<
    CaseRecord,
    "shortTitle" | "summary" | "holding" | "insight"
  >,
  relation: OpenSourceRelation,
): OpenSourceChain {
  const object =
    relation === "DIRECT"
      ? "源代码、软件组件及其许可条件"
      : relation === "ANALOGY"
        ? "数据、接口、数据库结构或其利用行为"
        : "个人信息、隐私或开放技术活动背景";
  const behavior =
    record.summary.split(/[。；]/u).find(Boolean)?.trim() ??
    `围绕“${record.shortTitle}”形成的利用行为`;
  const holding =
    record.holding.split(/[。；]/u).find(Boolean)?.trim() ??
    record.holding.trim();

  return {
    object,
    behavior,
    rule:
      relation === "DIRECT"
        ? "核对许可文本、权利归属、复制与分发边界"
        : relation === "ANALOGY"
          ? "以数据或接口的开放程度、控制方式和再利用边界作结构类比"
          : "先界定个人信息处理事实，再识别其与开放技术活动的背景联系",
    holding,
    courseMeaning: record.insight.transferableMethod,
  };
}

export function normalizeOpenSourceCase(
  record: CaseWithOptionalOpenSource,
): CaseRecord {
  const relation =
    record.openSourceRelation ?? inferOpenSourceRelation(record);
  const touchpoints =
    record.openSourceTouchpoints?.length
      ? record.openSourceTouchpoints
      : inferOpenSourceTouchpoints(record, relation);
  const chain =
    record.openSourceChain ?? inferOpenSourceChain(record, relation);
  const relations = ensureOpenSourceNode(record.relations, relation, record);

  return {
    ...record,
    caseChannels: record.caseChannels?.length ? record.caseChannels : ["司法"],
    openSourceRelation: relation,
    openSourceTouchpoints: touchpoints,
    openSourceChain: chain,
    relations,
  };
}

export function normalizeOpenSourceCases(
  records: CaseWithOptionalOpenSource[],
): CaseRecord[] {
  return records.map(normalizeOpenSourceCase);
}

function ensureOpenSourceNode(
  relations: CaseRecord["relations"],
  relation: OpenSourceRelation,
  record: Pick<CaseRecord, "title" | "shortTitle">,
): CaseRecord["relations"] {
  if (relations.nodes.some((node) => node.type === "开源对象")) {
    return relations;
  }

  const id = uniqueNodeId("OS", relations.nodes);
  const target =
    relations.nodes.find((node) => node.type === "争议焦点") ??
    relations.nodes.find((node) => node.type === "权利义务") ??
    relations.nodes[0];
  const node: RelationNode = {
    id,
    type: "开源对象",
    title:
      relation === "DIRECT"
        ? "代码 / 许可证"
        : relation === "ANALOGY"
          ? "数据 / 接口"
          : "开放技术背景",
    description: `与“${record.shortTitle || record.title}”相连的开放要素。`,
    x: 38,
    y: 2,
  };
  const edge: RelationEdge | null = target
    ? { from: id, to: target.id, label: "识别开放触点" }
    : null;

  return {
    nodes: [node, ...relations.nodes],
    edges: edge ? [edge, ...relations.edges] : relations.edges,
  };
}

function uniqueNodeId(prefix: string, nodes: RelationNode[]): string {
  let index = nodes.length + 1;
  let id = `${prefix}-${index}`;
  const existing = new Set(nodes.map((node) => node.id));
  while (existing.has(id)) {
    index += 1;
    id = `${prefix}-${index}`;
  }
  return id;
}
