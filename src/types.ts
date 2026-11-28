export type Jurisdiction = "中国大陆" | "域外";
export type Language = "中文" | "英文";
export type CaseType = "民事" | "行政" | "刑事" | "事件";
export type CaseChannel = "司法" | "行政" | "仲裁" | "热点事件观察";
export type RecordKind = "formal" | "hotspot";
export type CaseCompleteness = "完整" | "部分闭环" | "待核";
export type OpenSourceRelation = "DIRECT" | "ANALOGY" | "CONTEXT";
export type OpenSourceScope = "core" | "infrastructure";
export type OpenSourceTouchpoint =
  | "代码"
  | "许可"
  | "数据"
  | "模型"
  | "社区"
  | "接口"
  | "标准";
export type OpenSourceChain = {
  object: string;
  behavior: string;
  rule: string;
  holding: string;
  courseMeaning: string;
};
export interface ProceduralStep {
  id: string;
  date: string;
  stage: string;
  court: string;
  citation?: string;
  claims: string;
  issues: string[];
  reasoning: string[];
  decision: string;
}
export type Topic =
  | "隐私"
  | "个人信息"
  | "数据"
  | "平台责任"
  | "算法与人工智能"
  | "网络安全"
  | "知识产权"
  | "开源与软件"
  | "消费者保护"
  | "数字行政"
  | "数据犯罪"
  | "人格权";
export type LawLevel =
  | "宪法条款"
  | "法律"
  | "行政法规"
  | "司法解释"
  | "部门规章"
  | "联邦制定法"
  | "域外立法"
  | "许可协议"
  | "判例规则";

export type LawThemeId =
  | "lawful-basis"
  | "consent-transparency"
  | "sensitive-children"
  | "data-security"
  | "platform-responsibility"
  | "algorithm-ai"
  | "data-competition"
  | "open-source-software"
  | "consumer-digital"
  | "digital-administration"
  | "data-crime"
  | "foreign-data";

export interface LawTheme {
  id: LawThemeId;
  name: string;
  description: string;
  order: number;
}

export interface LawRecord {
  id: string;
  title: string;
  shortTitle: string;
  jurisdiction: Jurisdiction;
  jurisdictionDetail: string;
  level: LawLevel;
  articleNumber: string;
  provisionText: string;
  summary: string;
  decisionVersion: string;
  currentStatus: string;
  currentEquivalent?: string;
  topics: Topic[];
  themeId: LawThemeId;
  themeName: string;
  themeOrder: number;
  sourceLabel: string;
  sourceUrl: string;
  verifiedAt?: string;
}

export interface CaseLawAnalysis {
  doctrine: string;
  framework: string;
  caseMapping: string;
  evaluation: string;
  boundary: string;
}

export interface CaseLawApplication {
  lawId: string;
  applicationType: string;
  judgeApplication: string;
  judgeInterpretation: string;
  locator: string;
  analysis: CaseLawAnalysis;
}

export interface CaseRole {
  role: string;
  party: string;
  claim: string;
  grounds: string[];
}

export interface EvidenceNode {
  id: string;
  title: string;
  category: "书证" | "电子数据" | "当事人陈述" | "鉴定意见";
  status: "采信" | "部分采信" | "未采信" | "争点";
  proves: string;
  finding: string;
  citation: string;
  summary: string;
  x: number;
  y: number;
}

export interface EvidenceEdge {
  from: string;
  to: string;
  label: string;
}

export interface RelationNode {
  id: string;
  type:
    | "主体"
    | "权利义务"
    | "法律依据"
    | "争议焦点"
    | "裁判结论"
    | "开源对象";
  title: string;
  description: string;
  x: number;
  y: number;
}

export interface RelationEdge {
  from: string;
  to: string;
  label: string;
}

export interface CaseSource {
  label: string;
  url: string;
  publisher?: string;
  publishedAt?: string;
  kind?: "官方" | "裁判" | "新闻" | "研究";
  note?: string;
}

export interface HotspotObservation {
  background: string;
  dispute: string;
  development: string;
  legalAnalysis: string;
  openSource: string;
  topicAnalysis: string;
  socialImpact: string;
}

export interface CaseRecord {
  id: string;
  title: string;
  shortTitle: string;
  recordKind?: RecordKind;
  jurisdiction: Jurisdiction;
  jurisdictionDetail?: string;
  language: Language;
  caseType: CaseType;
  caseChannels?: CaseChannel[];
  topics: Topic[];
  topicBasis?: string;
  court: string;
  decisionDate: string;
  proceduralStage: string;
  sourceStatus: string;
  sourceLabel?: string;
  sources?: CaseSource[];
  citation?: string;
  sourceUrl?: string;
  riskLevel?: "低" | "中" | "高";
  wordVersion: string;
  officialType?:
    | "最高人民法院指导性案例"
    | "最高人民法院典型案例"
    | "最高人民检察院指导性案例"
    | "最高人民检察院典型案例";
  officialLabel?: string;
  labelBasis?: string;
  statusLabel?: string;
  officialPublishedAt?: string;
  datasetTags?: string[];
  completeness?: CaseCompleteness;
  missingFields?: string[];
  impactEvidence?: string;
  openSourceRelation: OpenSourceRelation;
  openSourceScope?: OpenSourceScope;
  openSourceBrief?: string;
  openSourceTouchpoints: OpenSourceTouchpoint[];
  openSourceChain: OpenSourceChain;
  summary: string;
  basicFacts?: string;
  proceduralHistory?: ProceduralStep[];
  roles: CaseRole[];
  issues: string[];
  holding: string;
  judgeReasoning: string[];
  insight: {
    conclusion: string;
    transferableMethod: string;
    openQuestion: string;
  };
  legalNorms: CaseLawApplication[];
  evidence: {
    nodes: EvidenceNode[];
    edges: EvidenceEdge[];
  };
  relations: {
    nodes: RelationNode[];
    edges: RelationEdge[];
  };
  hotspotObservation?: HotspotObservation;
}
