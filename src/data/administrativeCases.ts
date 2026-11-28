import type {
  CaseRecord,
  CaseSource,
  EvidenceNode,
  RelationNode,
} from "../types";

const source: CaseSource = {
  label:
    "国家网信办发布近期网络安全、数据安全、个人信息保护相关执法典型案例",
  url: "https://www.cac.gov.cn/2025-09/16/c_1759741437315419.htm",
  publisher: "国家互联网信息办公室",
  publishedAt: "2025-09-16",
  kind: "官方",
  note:
    "官方通报表述；具体决定日期、决定文号、罚款金额在公开页面中未载明。",
};

interface AdministrativeSeed {
  id: string;
  title: string;
  shortTitle: string;
  facts: string;
  issues: string[];
  reasoning: string[];
  holding: string;
  topics: CaseRecord["topics"];
  touchpoints: CaseRecord["openSourceTouchpoints"];
  openSourceBrief: string;
  impactEvidence: string;
}

const seeds: AdministrativeSeed[] = [
  {
    id: "OS-CN-ADM-001",
    title: "山东某医学检验有限公司数据泄露案",
    shortTitle: "医学检验系统目录遍历泄露数据",
    facts:
      "国家网信办2025年9月16日发布的执法典型案例载明，山东某医学检验有限公司的涉事系统开启目录浏览功能，存在目录遍历和未授权访问漏洞，防火墙入侵防护策略配置不正确，且未依法留存相关网络日志。搜索引擎爬虫通过遍历请求获取网站组织架构和文件，导致系统相关数据泄露。属地网信办认定该公司未履行网络安全、数据安全保护义务，违反《网络安全法》《数据安全法》《网络数据安全管理条例》。",
    issues: [
      "目录浏览、目录遍历、未授权访问和防火墙策略错误是否共同构成数据安全保护义务的履行缺陷？",
      "网络日志未依法留存与搜索引擎爬虫获取组织架构及文件之间，应如何建立事实因果关系？",
      "公开通报未载明罚款金额时，法律分析能否继续认定行政责任成立但精确责任幅度待核？",
    ],
    reasoning: [
      "官方通报把技术配置、日志留存和数据泄露结果纳入同一保护义务链条，而不是只评价攻击者行为。",
      "目录浏览扩大系统结构和文件的可发现性；未授权访问和遍历漏洞使爬虫得以继续获取数据；日志缺失同时削弱追踪和证明能力。",
      "由于公开页面没有决定日期、文号、处罚金额和执法机关全称，这些项目只能标为待核，不能据发布时间推定。",
    ],
    holding:
      "属地网信办已依法责令企业改正，并予以警告、罚款处罚；罚款金额、决定日期和决定文号待核。",
    topics: ["数据", "个人信息", "网络安全", "数字行政"],
    touchpoints: ["数据", "接口", "代码"],
    openSourceBrief:
      "官方材料没有披露具体软件或许可证。可核验的开源连接只到技术治理层面：网站服务器、数据库、爬虫入口和日志组件可能来自开放技术栈，但必须先核对软件物料清单和部署事实。即使组件开源，部署者仍须负责目录权限、漏洞修补、防火墙策略和日志留存；开放许可不能转移行政法上的安全义务。",
    impactEvidence:
      "入选国家网信办2025年网络安全、数据安全、个人信息保护执法典型案例，说明该事实类型被作为全国执法示范材料公开。",
  },
  {
    id: "OS-CN-ADM-002",
    title: "重庆某科技公司汽车租赁OA系统数据被窃取案",
    shortTitle: "OA数据库弱口令被窃取159次",
    facts:
      "国家网信办2025年9月16日发布的执法典型案例载明，重庆某科技公司用于汽车租赁服务的“OA信息系统”开放3306端口提供MySQL数据库服务，未设置用户密码并存在弱口令漏洞，相关数据被先后窃取159次。属地网信办认定该公司未履行网络安全、数据安全保护义务，违反《网络安全法》《数据安全法》《网络数据安全管理条例》。",
    issues: [
      "数据库端口直接暴露、空口令和弱口令是否足以说明企业未采取必要技术措施保障数据安全？",
      "数据被窃取159次这一重复性事实如何影响持续不作为与损害扩大之间的责任评价？",
      "系统是否包含个人信息、客户数据和租赁业务数据，公开通报未逐一列明时如何标注分析边界？",
    ],
    reasoning: [
      "官方通报明确指向数据库服务暴露、身份认证缺失和弱口令三个技术事实，并把持续发生的窃取结果纳入责任评价。",
      "数据库公开可达且认证薄弱时，数据被反复读取并非单一偶发事件，而是暴露状态持续存在的结果。",
      "公开材料未披露具体数据字段、受影响人数、决定日期、文号和罚款金额，故不作超出通报的事实推断。",
    ],
    holding:
      "属地网信办已依法责令企业改正，并予以警告、罚款处罚；罚款金额、决定日期和决定文号待核。",
    topics: ["数据", "个人信息", "网络安全", "数字行政"],
    touchpoints: ["数据", "接口"],
    openSourceBrief:
      "MySQL、OA系统及接口组件是否为开源部署，官方材料未说明。可以分析的开放技术治理点是：数据库服务暴露和空口令属于部署与配置责任，不能因为软件开放、免费或由第三方授权使用而免除。企业应通过最小暴露端口、强认证、权限隔离、补丁管理和日志审计控制风险。",
    impactEvidence:
      "入选国家网信办2025年网络安全、数据安全、个人信息保护执法典型案例，且通报载明重复窃取159次，具有较强示范与警示效果。",
  },
];

function evidenceFor(seed: AdministrativeSeed): CaseRecord["evidence"] {
  const nodes: EvidenceNode[] = [
    {
      id: "E1",
      title: "国家网信办执法典型案例通报",
      category: "书证",
      status: "采信",
      proves: "官方认定的技术事实、义务违反和处罚种类",
      finding: seed.facts,
      citation: "国家网信办，2025-09-16",
      summary: "官方典型案例可证明已公开事实，不能补足通报未载明的决定日期、文号和罚款金额。",
      x: 10,
      y: 18,
    },
    {
      id: "E2",
      title: "系统配置与访问路径",
      category: "电子数据",
      status: "采信",
      proves: "数据暴露、未授权访问及其持续性",
      finding: seed.reasoning[0],
      citation: "官方通报中的系统配置事实",
      summary: "技术配置与窃取结果之间仍应按具体访问路径、日志和持续时间评价。",
      x: 40,
      y: 12,
    },
    {
      id: "E3",
      title: "保护义务与行政责任",
      category: "书证",
      status: "采信",
      proves: "企业未履行安全保护义务并受到行政处理",
      finding: seed.holding,
      citation: "《网络安全法》《数据安全法》《网络数据安全管理条例》",
      summary: "决定书全文未公开，精确裁量理由待核。",
      x: 70,
      y: 20,
    },
  ];
  return {
    nodes,
    edges: [
      { from: "E1", to: "E2", label: "确认配置" },
      { from: "E2", to: "E3", label: "评价义务" },
      { from: "E3", to: "E1", label: "回查依据" },
    ],
  };
}

function relationsFor(seed: AdministrativeSeed): CaseRecord["relations"] {
  const nodes: RelationNode[] = [
    {
      id: "R1",
      type: "主体",
      title: "数据处理企业",
      description: "涉案系统运营者和数据安全保护义务主体",
      x: 10,
      y: 12,
    },
    {
      id: "R2",
      type: "开源对象",
      title: "开放技术基础设施",
      description: seed.openSourceBrief,
      x: 40,
      y: 8,
    },
    {
      id: "R3",
      type: "权利义务",
      title: "必要安全措施",
      description: seed.issues.join("；"),
      x: 70,
      y: 16,
    },
    {
      id: "R4",
      type: "法律依据",
      title: "网络与数据安全规范",
      description: "《网络安全法》《数据安全法》《网络数据安全管理条例》",
      x: 30,
      y: 46,
    },
    {
      id: "R5",
      type: "裁判结论",
      title: "行政处理",
      description: seed.holding,
      x: 62,
      y: 48,
    },
  ];
  return {
    nodes,
    edges: [
      { from: "R1", to: "R2", label: "部署或使用" },
      { from: "R2", to: "R3", label: "形成风险" },
      { from: "R3", to: "R4", label: "规范评价" },
      { from: "R4", to: "R5", label: "产生责任" },
      { from: "R5", to: "R1", label: "责令改正" },
    ],
  };
}

function buildAdministrativeCase(seed: AdministrativeSeed): CaseRecord {
  return {
    id: seed.id,
    title: seed.title,
    shortTitle: seed.shortTitle,
    recordKind: "formal",
    jurisdiction: "中国大陆",
    jurisdictionDetail: "中国大陆 · 网信行政执法",
    language: "中文",
    caseType: "行政",
    caseChannels: ["行政"],
    topics: seed.topics,
    court: "属地网信办（具体机关待核）",
    decisionDate: "待核",
    proceduralStage: "行政处理决定",
    sourceStatus:
      "国家网信办官方典型案例 · 决定机关全称、决定日期和文号待核",
    sourceLabel: source.publisher,
    sources: [source],
    sourceUrl: source.url,
    riskLevel: "高",
    wordVersion: "案线案例库 2026.11 / 行政处理决定",
    officialLabel: "【官方执法典型案例】",
    labelBasis: "国家互联网信息办公室公开发布的执法典型案例",
    officialPublishedAt: "2025-09-16",
    datasetTags: ["行政", "网信执法", "数据安全", "官方典型案例"],
    completeness: "部分闭环",
    missingFields: [
      "决定作出日期待核",
      "决定文号待核",
      "罚款金额待核",
      "具体属地网信办待核",
    ],
    impactEvidence: seed.impactEvidence,
    openSourceRelation: "CONTEXT",
    openSourceScope: "infrastructure",
    openSourceBrief: seed.openSourceBrief,
    openSourceTouchpoints: seed.touchpoints,
    openSourceChain: {
      object: "网站、数据库、接口与日志等技术基础设施",
      behavior: seed.facts,
      rule:
        "分别核对开放组件事实、部署配置、访问控制、日志留存与经营者的法定安全义务",
      holding: seed.holding,
      courseMeaning: seed.openSourceBrief,
    },
    summary: seed.facts,
    basicFacts: seed.facts,
    proceduralHistory: [
      {
        id: `${seed.id}-decision`,
        date: "待核",
        stage: "行政处理决定",
        court: "属地网信办（具体机关待核）",
        claims:
          "网信部门要求企业改正未履行网络安全、数据安全保护义务的行为；企业被处以警告、罚款。",
        issues: seed.issues,
        reasoning: seed.reasoning,
        decision: seed.holding,
      },
    ],
    roles: [
      {
        role: "执法机关",
        party: "属地网信办",
        claim: "认定企业未履行法定保护义务并责令改正、给予行政处罚。",
        grounds: [
          "《网络安全法》《数据安全法》《网络数据安全管理条例》",
          seed.facts,
        ],
      },
      {
        role: "被处理企业",
        party: "涉案系统运营企业",
        claim: "官方通报未公开企业答辩、陈述申辩及决定书全文。",
        grounds: ["决定日期、文号、罚款金额和裁量细节待核。"],
      },
    ],
    issues: seed.issues,
    holding: seed.holding,
    judgeReasoning: seed.reasoning,
    insight: {
      conclusion:
        "行政责任可以依官方典型案例确认，但精确处罚信息和完整裁量理由仍须待决定书原文补齐。",
      transferableMethod:
        "先固定系统配置与数据结果，再逐项映射网络、数据安全义务，最后核对处罚决定公开程度。",
      openQuestion:
        "未公开的决定书、日志、数据字段和损害范围能否通过正式申请或后续材料补齐？",
    },
    legalNorms: [],
    evidence: evidenceFor(seed),
    relations: relationsFor(seed),
  };
}

export const administrativeCases: CaseRecord[] =
  seeds.map(buildAdministrativeCase);
