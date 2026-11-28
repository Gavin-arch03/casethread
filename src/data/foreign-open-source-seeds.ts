import type {
  CaseSource,
  CaseType,
  OpenSourceRelation,
  OpenSourceScope,
  OpenSourceTouchpoint,
  Topic,
} from "../types";

export interface ForeignCaseSeed {
  id: string;
  title: string;
  shortTitle: string;
  jurisdictionDetail: string;
  court: string;
  decisionDate: string;
  proceduralStage: string;
  citation: string;
  sourceLabel: string;
  sourceUrl: string;
  sourceStatus: string;
  language: "英文";
  caseType: CaseType;
  topics: Topic[];
  topicBasis?: string;
  relation: OpenSourceRelation;
  openSourceScope?: OpenSourceScope;
  touchpoints: OpenSourceTouchpoint[];
  sources?: CaseSource[];
  summary: string;
  holding: string;
  issue: string;
  reasons: string[];
  courseMeaning: string;
  officialLabel?: string;
  statusLabel?: string;
  datasetTags?: string[];
}

export const foreignOpenSourceSeeds: ForeignCaseSeed[] = [
  {
    id: "OS-UK-01",
    title: "Getty Images v Stability AI",
    shortTitle: "生成模型与版权复制件",
    jurisdictionDetail: "英国",
    court: "England and Wales High Court (Chancery Division)",
    decisionDate: "2025-11-04",
    proceduralStage: "一审",
    citation: "[2025] EWHC 2863 (Ch)",
    sourceLabel: "英国国家法院判例库",
    sourceUrl: "https://caselaw.nationalarchives.gov.uk/ewhc/ch/2025/2863",
    sourceStatus: "国家法院判例库 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["算法与人工智能", "知识产权", "数据"],
    relation: "DIRECT",
    touchpoints: ["模型", "数据", "许可"],
    summary:
      "Getty 就 Stable Diffusion 训练、模型存储与输出主张版权及商标侵权。法院区分模型参数、训练活动与具体输出，并分别评价版权复制件、间接侵权和商标主张。",
    holding:
      "Getty 的版权间接侵权请求被驳回：法院认为 Stable Diffusion 模型不存储或复制版权作品，不属于 CDPA 意义上的侵权复制件。Getty 仅就早期 v1.x 模型输出少数带 iStock 水印图像所涉及的商标侵权取得有限、历史性胜诉；其他主要商标与额外损害赔偿请求未获支持。",
    issue:
      "生成模型不保存可识别作品副本时，能否仅凭训练来源或生成相似输出认定版权复制与间接侵权？",
    reasons: [
      "法院把模型本身、训练过程、提示词运行与具体输出拆开，要求分别寻找受控行为。",
      "通用模型能够生成相似内容，并不当然等于模型内部储存了每一件训练作品的复制件。",
      "有限商标结论依赖旧版模型输出水印的具体事实，不能外推为对所有模型版本或所有生成结果的禁令。",
    ],
    courseMeaning:
      "开源模型争议必须分层记录：数据集、训练代码、权重、许可证、推理输出各不相同，不能用一个“开源”标签替代侵权要件分析。",
  },
  {
    id: "OS-UK-02",
    title: "IBM v LzLabs",
    shortTitle: "软件许可与非法促成违约",
    jurisdictionDetail: "英国",
    court: "England and Wales High Court (Technology and Construction Court)",
    decisionDate: "2025-04-14",
    proceduralStage: "一审",
    citation: "[2025] EWHC 532 (TCC)",
    sourceLabel: "英国国家法院判例库",
    sourceUrl: "https://caselaw.nationalarchives.gov.uk/ewhc/tcc/2025/532",
    sourceStatus: "国家法院判例库 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权"],
    relation: "DIRECT",
    touchpoints: ["代码", "许可", "接口"],
    summary:
      "案件围绕大型机软件许可、兼容环境开发、反向工程及互操作边界展开。争议核心并非代码公开，而是被许可方能否以观察、研究、测试或互操作权为名越过具体许可限制。",
    holding:
      "法院认定 Winsopia 对 IBM 许可协议多项条款构成违约，LzLabs 与 Mr Moores 非法促成该违约，LzLabs、Winsopia 与 Mr Moores 承担非法手段共谋责任；针对 LzLabs UK、Cresswell 与 Rockmann 的部分请求失败。",
    issue:
      "闭源软件许可中的观察、研究、测试及互操作条款，能否为兼容实现和反向工程提供抗辩基础？",
    reasons: [
      "法院逐条解释许可文本，而非抽象地判断互操作是否天然正当。",
      "技术测试与兼容研究不自动免除合同限制；关键在于实际行为落入哪一授权条款。",
      "帮助第三方绕过许可限制也可能产生独立责任，不能只看最终软件是否相似。",
    ],
    courseMeaning:
      "开源与闭源的分界不只在源代码是否可见。许可条件、接口使用、研究测试和第三方协助都可能决定行为的合法性。",
  },
  {
    id: "OS-UK-03",
    title: "COPA v Wright",
    shortTitle: "开源协议身份声索与证据伪造",
    jurisdictionDetail: "英国",
    court: "England and Wales High Court (Chancery Division)",
    decisionDate: "2024-05-20",
    proceduralStage: "一审",
    citation: "[2024] EWHC 1198 (Ch)",
    sourceLabel: "英国国家法院判例库",
    sourceUrl: "https://caselaw.nationalarchives.gov.uk/ewhc/ch/2024/1198",
    sourceStatus: "国家法院判例库 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "开源与软件", "平台责任"],
    relation: "CONTEXT",
    touchpoints: ["代码", "社区", "标准"],
    summary:
      "本案不是开源许可证侵权案，而是围绕 Bitcoin 白皮书作者身份与社区声索展开。法院审查大量电子文件、元数据和证人陈述，判断声索者是否确为 Satoshi Nakamoto。",
    holding:
      "法院认定 Wright 不是 Satoshi Nakamoto，其提交的大量关键证据系伪造。该结论直接否定其依据作者身份提出的知识产权与相关声索。",
    issue:
      "当开放协议没有中心化权利登记时，法院如何依据代码历史、版本记录、社区记忆和电子证据确认作者身份？",
    reasons: [
      "法院把链下电子文档与开放代码历史相互校验，而非接受单一自述。",
      "文件元数据、格式异常及连续伪造痕迹足以削弱整套身份叙事。",
      "开源项目的去中心化降低了准入门槛，也提高了事后证明作者身份的证据成本。",
    ],
    courseMeaning:
      "开放社区的贡献、身份与声誉同样依赖证据链。去中心化不意味着事实无需证明，反而更依赖版本库、签名、时间戳和社区记录。",
  },
  {
    id: "OS-UK-04",
    title: "Tulip Trading Ltd v Bitcoin Association for BSV",
    shortTitle: "开源开发者是否负有资产救援义务",
    jurisdictionDetail: "英国",
    court: "England and Wales High Court (Chancery Division)",
    decisionDate: "2022-03-25",
    proceduralStage: "一审",
    citation: "[2022] EWHC 667 (Ch)",
    sourceLabel: "英国国家法院判例库",
    sourceUrl: "https://caselaw.nationalarchives.gov.uk/ewhc/ch/2022/667",
    sourceStatus: "国家法院判例库 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "平台责任", "数据"],
    relation: "DIRECT",
    touchpoints: ["代码", "社区", "标准"],
    summary:
      "原告因私钥被盗请求 Bitcoin 开发者修改协议或代码以追回资产。法院需要判断，不控制用户资产的开源开发者是否因其技术能力而承担衡平法上的注意或救助义务。",
    holding:
      "法院认为开发者不对原告承担其主张的衡平法义务，并撤销域外送达。仅仅能够修改开源代码，不足以在所有者和去中心化网络参与者之间创设一般救助义务。",
    issue:
      "开源代码的可修改能力，能否成为要求开发者保护第三方资产的法定或衡平法义务来源？",
    reasons: [
      "技术影响力与法律控制权并非同一概念，代码可改不等于对网络资产具有托管关系。",
      "去中心化协议中的开发者、矿工、节点运营者和用户角色需要分别定位。",
      "若在没有既有法律关系时广泛承认救助义务，将使开源维护者承受不可界定的责任。",
    ],
    courseMeaning:
      "分析开源治理时先画责任主体图：贡献者、维护者、基金会、节点和用户并不因共同使用代码而当然承担相同义务。",
  },
  {
    id: "OS-UK-05",
    title: "Jumar Solutions Ltd v McKee",
    shortTitle: "独立创作、开源材料与保密信息",
    jurisdictionDetail: "英国",
    court: "England and Wales High Court (Chancery Division)",
    decisionDate: "2016-06-10",
    proceduralStage: "一审",
    citation: "[2016] EWHC 1361 (Ch)",
    sourceLabel: "英国国家法院判例库",
    sourceUrl: "https://caselaw.nationalarchives.gov.uk/ewhc/ch/2016/1361",
    sourceStatus: "国家法院判例库 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权", "数据"],
    relation: "DIRECT",
    touchpoints: ["代码", "许可", "数据"],
    summary:
      "软件开发合作破裂后，原开发者主张后继开发软件复制其源代码并披露保密信息。法院需要把代码相似性、功能相似、开源材料和独立创作证据放在同一比较框架中。",
    holding:
      "软件著作权侵权请求失败：法院认为相似部分未达到侵权证明，且独立创作抗辩成立。保密信息请求则部分成立，因为 McKee 在部分开发中使用了 Jumar 的演示模型和测试标准；但没有证据显示软件使用或分发披露了该保密信息。",
    issue:
      "软件功能与结构相似时，如何区分可解释的开源/通用实现、独立创作与受保护表达的实际复制？",
    reasons: [
      "法院不只比较功能，还核对代码来源、输入特征、开源材料和实际编写过程。",
      "保密信息责任与著作权复制责任相互独立，同一事实可能只满足其中一项。",
      "使用保密材料形成开发思路，不等于之后发布软件必然披露该保密内容。",
    ],
    courseMeaning:
      "软件证据图应同时记录代码比对、功能相似、开源来源、独立创作材料和保密信息流，避免单一路径替代全部分析。",
  },
  {
    id: "OS-UK-06",
    title: "Point Solutions Ltd v Focus Business Solutions Ltd",
    shortTitle: "源代码比对不足与不侵权声明",
    jurisdictionDetail: "英国",
    court: "England and Wales High Court (Chancery Division)",
    decisionDate: "2005-12-16",
    proceduralStage: "一审",
    citation: "[2005] EWHC 3096 (Ch)",
    sourceLabel: "英国国家法院判例库",
    sourceUrl: "https://caselaw.nationalarchives.gov.uk/ewhc/ch/2005/3096",
    sourceStatus: "国家法院判例库 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权"],
    relation: "DIRECT",
    touchpoints: ["代码", "许可"],
    summary:
      "软件供应商请求法院确认其新系统未侵害前合作方软件著作权。争议暴露出功能描述、源代码证据和独立开发证明之间的缺口。",
    holding:
      "法院拒绝签发软件不侵权声明：原告未证明独立开发，也未能完成有效的源代码比对，因此不足以获得其所请求的确认。",
    issue:
      "主张自己不侵权的一方，需要提交何种源代码、版本和开发过程证据才能取得不侵权声明？",
    reasons: [
      "不侵权声明不是仅凭功能不同即可取得，仍要对受保护表达进行可复核比较。",
      "开发历史与版本证据决定独立创作抗辩能否被检验。",
      "缺少完整源材料和比对方法时，法院无法在现有证据上作确定判断。",
    ],
    courseMeaning:
      "开源或闭源软件案件的第一等证据是可比对的代码材料。没有版本、目录和比对路径，功能叙事无法替代表达判断。",
  },
  {
    id: "OS-EU-01",
    title: "SAS Institute Inc. v World Programming Ltd",
    shortTitle: "功能、语言与文件格式的版权边界",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2012-05-02",
    proceduralStage: "先决裁定",
    citation: "Case C-406/10",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62010CJ0406",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权", "算法与人工智能"],
    relation: "DIRECT",
    touchpoints: ["代码", "许可", "接口", "标准"],
    summary:
      "竞争者学习 SAS 系统的功能、编程语言和文件格式，并开发可读取其数据文件的替代软件。争议在于这些要素是否受软件著作权保护，以及许可限制如何影响。",
    holding:
      "软件的功能、编程语言和文件格式本身不受计算机程序保护；学习、观察或测试软件功能的行为可在许可范围内进行。若被许可方违反许可限制，仍可能承担合同责任。",
    issue:
      "实现互操作所必需的软件功能、语言和格式，何时属于不受保护的思想与功能，何时落入许可或表达控制？",
    reasons: [
      "法院把受保护的表达与为实现功能所必需的语言、格式和接口要素区分。",
      "观察、研究和测试权并不授权复制受保护代码。",
      "著作权不保护功能，不排除合同对具体使用方式另行作出有效限制。",
    ],
    courseMeaning:
      "开源兼容实现的核心分析表应同时列明：被复现功能、接口规范、实际代码复制、许可授权和合同限制。",
  },
  {
    id: "OS-EU-02",
    title: "UsedSoft GmbH v Oracle International Corp.",
    shortTitle: "软件许可与数字副本转售",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2012-07-03",
    proceduralStage: "先决裁定",
    citation: "Case C-128/11",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62011CJ0128",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权", "消费者保护"],
    relation: "DIRECT",
    touchpoints: ["代码", "许可"],
    summary:
      "Oracle 以许可协议和更新服务控制下载软件的再转让。法院需要判断软件副本的发行权是否因首次合法销售而在欧盟范围内用尽。",
    holding:
      "在永久许可且权利人获得相应报酬的情况下，下载软件副本的发行权可因首次销售用尽，后续转售原则上不再需要权利人授权。",
    issue:
      "没有实体光盘、只有下载和许可密钥时，发行权用尽与在线服务合同如何区分？",
    reasons: [
      "法院把功能上等同于有形副本的永久下载许可纳入发行权分析。",
      "用尽针对具体副本，并通常要求转售方停止继续使用或提供更新服务。",
      "若许可被限定为不可转让的服务，合同性质仍需结合具体权利义务判断。",
    ],
    courseMeaning:
      "开放许可与商业许可都需标清授权对象：复制、发行、修改、维护和更新是不同权利，不能只写“永久使用”。",
  },
  {
    id: "OS-EU-03",
    title: "Ryanair Ltd v PR Aviation BV",
    shortTitle: "数据库合同限制与网络抓取",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2015-01-15",
    proceduralStage: "先决裁定",
    citation: "Case C-30/14",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62014CJ0030",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "平台责任", "知识产权"],
    relation: "ANALOGY",
    touchpoints: ["数据", "接口", "标准"],
    summary:
      "Ryanair 的航班数据库未受特殊数据库权利或版权保护，PR Aviation 通过自动查询工具获取并再利用航班信息。争议延伸到使用条款能否限制该行为。",
    holding:
      "数据库既不受版权保护也不受数据库特殊权利保护时，欧盟数据库指令不阻止权利人在可用合同条款下限制其网络数据的再利用；合同效力仍受其他法律约束。",
    issue:
      "数据库本身不受数据库专有权保护时，平台还能否以使用条款控制公开数据的自动化查询和再利用？",
    reasons: [
      "数据库指令的强制例外只在受该指令保护的权利范围内适用。",
      "合同条款可成为另一层控制工具，但其效力不能由数据库指令自动推定。",
      "抓取行为需同时审查访问控制、合同同意、个人数据和竞争法。",
    ],
    courseMeaning:
      "“数据可公开访问”不等于“合同上可无限制再利用”，也不等于“技术上可任意抓取”。三者必须分层记录。",
  },
  {
    id: "OS-EU-04",
    title: "British Horseracing Board v William Hill",
    shortTitle: "数据库投资与数据提取",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2004-11-09",
    proceduralStage: "先决裁定",
    citation: "Case C-203/02",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62002CJ0203",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权"],
    relation: "ANALOGY",
    touchpoints: ["数据", "标准"],
    summary:
      "赛马管理机构投入大量资源生成赛马数据，并主张竞争者从数据库提取信息构成特殊数据库权利侵权。",
    holding:
      "取得、核实或呈现独立数据的投资可能受数据库特殊权利保护；但创建数据本身所投入的资源，不能单独为数据库创作者创设该权利。",
    issue:
      "生产数据、验证数据和组织数据库三类投资如何区分，决定谁享有数据库特殊权利、什么行为构成提取？",
    reasons: [
      "法院严格区分创建数据所需的投入与构建数据库所需的投入。",
      "大量人力或资金不当然导致数据库权利，先确定数据是否由权利人“取得”。",
      "数据库结构保护不延伸到可独立取出的单条事实。",
    ],
    courseMeaning:
      "开放数据课程应区分数据生成、数据整理和数据接口。所谓“数据资产”可能由不同权利和不同投入层构成。",
  },
  {
    id: "OS-EU-05",
    title: "Football Dataco Ltd v Sportradar GmbH",
    shortTitle: "跨境数据再利用的发生地",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2012-10-18",
    proceduralStage: "先决裁定",
    citation: "Case C-173/11",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62011CJ0173",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权", "平台责任"],
    relation: "ANALOGY",
    touchpoints: ["数据", "接口", "标准"],
    summary:
      "争议涉及体育赛事实时数据被跨境传输给投注网站用户，需要确定数据库特殊权利所称“再利用”发生在哪个成员国。",
    holding:
      "将数据传输给目标成员国用户，可构成在该成员国实施数据再利用；是否存在向该国公众实施再利用的意图，是定位侵权行为地的重要判断。",
    issue:
      "跨境 API 或数据服务把内容发送给另一成员国用户时，数据再利用应适用何处法律、由何地法院审理？",
    reasons: [
      "网络传输需要结合目标用户、商业意图与接收行为确定地域联系。",
      "单纯服务器位置不足以解释全部跨境数据活动。",
      "数据库权利的地域性与互联网的无边界性产生持续张力。",
    ],
    courseMeaning:
      "开放 API 或数据共享项目应记录数据流向、服务对象与部署地区，地域证据直接决定权利适用。",
  },
  {
    id: "OS-EU-06",
    title: "Infopaq International A/S v Danske Dagblades Forening",
    shortTitle: "文本抓取中的临时复制",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2009-07-16",
    proceduralStage: "先决裁定",
    citation: "Case C-5/08",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62008CJ0005",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权", "算法与人工智能"],
    relation: "ANALOGY",
    touchpoints: ["数据", "模型", "标准"],
    summary:
      "媒体监测企业扫描报纸文章，在计算机系统中提取关键词并形成摘要。争议在于扫描和抓取过程中的临时复制是否落入著作权。",
    holding:
      "数据抓取过程中的片段复制在满足条件时也可构成著作权意义上的复制；提取和使用受保护表达必须落入具体限制与例外。",
    issue:
      "文本与数据抓取流水线中短暂、自动的缓存和片段保存，何时是可以忽略的技术步骤，何时构成受控复制？",
    reasons: [
      "复制门槛并不要求永久保存或完整复制整部作品。",
      "技术目的不自动产生版权例外，仍要检查法定例外条件。",
      "抓取流程应拆分为访问、缓存、分析、存储和输出各阶段。",
    ],
    courseMeaning:
      "开源数据项目不能用“只是临时处理”概括整条管线。每个技术阶段都可能产生不同法律事件。",
  },
  {
    id: "OS-EU-07",
    title: "Nils Svensson and Others v Retriever Sverige AB",
    shortTitle: "超链接与向公众传播",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2014-02-13",
    proceduralStage: "先决裁定",
    citation: "Case C-466/12",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62012CJ0466",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "平台责任", "知识产权"],
    relation: "ANALOGY",
    touchpoints: ["接口", "标准"],
    summary:
      "新闻聚合服务链接到其他网站上的自由访问文章，争议在于提供可点击链接是否构成新的向公众传播。",
    holding:
      "链接到未经访问限制、已向公众开放的作品，通常不构成向“新的公众”传播；若绕过访问限制或面向新受众，结论可能不同。",
    issue:
      "开放接口、聚合链接与深层链接在何种条件下只是指路，何时变成新的公开传播？",
    reasons: [
      "法院以作品的初始公开范围和目标受众为参照。",
      "链接的技术形式不是唯一标准，访问控制与传播效果更为关键。",
      "自由访问不等于放弃其他权利，链接后的复制与再利用仍需分别判断。",
    ],
    courseMeaning:
      "建立开放资源目录时，应区分链接、缓存、镜像、嵌入和再分发五种行为。",
  },
  {
    id: "OS-EU-08",
    title: "GS Media BV v Sanoma Media Netherlands BV",
    shortTitle: "营利链接与知情状态",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2016-09-08",
    proceduralStage: "先决裁定",
    citation: "Case C-160/15",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62015CJ0160",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["平台责任", "知识产权", "数据"],
    relation: "ANALOGY",
    touchpoints: ["接口", "标准"],
    summary:
      "娱乐网站链接到未经许可公开的照片。法院需要判断链接者的营利目的和是否知悉内容未经授权，如何影响向公众传播责任。",
    holding:
      "链接到未经许可公开的内容并非一律侵权。营利性发布者通常应尽合理检查；若知悉或应知内容非法仍提供链接，可按向公众传播承担责任。",
    issue:
      "开放链接与索引服务如何按营利性、知情状态和内容来源分配责任？",
    reasons: [
      "法院把主观知情和客观传播效果结合，防止责任无限扩张。",
      "营利性、专业能力和内容吸引力会影响合理检查的期待。",
      "访问限制、付费墙和明显侵权信号是重要证据。",
    ],
    courseMeaning:
      "平台或社区索引开源资源时，应保留来源审查、投诉响应和链接替换记录，形成可证明的治理过程。",
  },
  {
    id: "OS-EU-09",
    title: "VG Bild-Kunst v Stiftung Preussischer Kulturbesitz",
    shortTitle: "嵌入框架与技术保护措施",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2021-03-09",
    proceduralStage: "先决裁定",
    citation: "Case C-392/19",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62019CJ0392",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["平台责任", "知识产权", "数据"],
    relation: "ANALOGY",
    touchpoints: ["接口", "标准"],
    summary:
      "文化机构拟通过框架链接嵌入第三方网站上的图片。图片权利人要求采用阻止深层链接的技术措施。争议在于该措施与向公众传播的关系。",
    holding:
      "通过规避有效技术保护措施进行框架嵌入，可能构成向公众传播；权利人可以借助此类措施限制第三方绕过其授权页面。",
    issue:
      "开放嵌入、框架链接与技术访问控制之间，如何判断是否形成了权利人所授权的传播渠道？",
    reasons: [
      "技术保护措施可以界定公众进入作品的授权路径。",
      "框架嵌入并非当然等同于普通超链接，需看实际展示与技术规避。",
      "开放浏览与技术可访问并非同一概念。",
    ],
    courseMeaning:
      "开放接口和嵌入组件的课程案例应同时记录授权页面、技术保护措施、调用方式与实际展示位置。",
  },
  {
    id: "OS-EU-10",
    title: "Google Spain SL and Google Inc. v AEPD and Mario Costeja González",
    shortTitle: "搜索引擎、索引与删除请求",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2014-05-13",
    proceduralStage: "先决裁定",
    citation: "Case C-131/12",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62012CJ0131",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["个人信息", "隐私", "平台责任"],
    relation: "CONTEXT",
    touchpoints: ["数据", "接口"],
    summary:
      "个人要求搜索引擎删除指向旧报纸公告的索引结果。源网页仍可访问，但搜索结果使个人信息更易被持续发现。",
    holding:
      "搜索引擎运营商在特定条件下是个人数据处理的控制者；信息主体可要求从搜索结果中移除不充分、不相关或超出目的范围的链接。",
    issue:
      "开放网络中的源信息仍存在时，索引结果能否独立成为个人信息保护与删除请求的对象？",
    reasons: [
      "法院区分源网站保存与搜索引擎索引传播。",
      "搜索结果的广泛可见性会改变个人信息的传播效果。",
      "公众知情、历史记录与个人权利需要按时间、相关性和公共利益衡量。",
    ],
    courseMeaning:
      "开放数据与个人数据并非互斥。索引、镜像和二次聚合会形成新的处理活动与责任节点。",
  },
  {
    id: "OS-EU-11",
    title: "Maximillian Schrems v Data Protection Commissioner",
    shortTitle: "跨境数据与充分保护标准",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2015-10-06",
    proceduralStage: "先决裁定",
    citation: "Case C-362/14",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62014CJ0362",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["个人信息", "数据", "数字行政"],
    relation: "CONTEXT",
    touchpoints: ["数据", "标准"],
    summary:
      "Facebook 用户质疑将欧盟个人数据传输至美国并在 Safe Harbor 框架下处理是否满足充分保护要求。",
    holding:
      "Safe Harbor 决定无效。第三方国家只有在实质等同的保护、监督和救济条件下，才能保障跨境个人数据的基本权利。",
    issue:
      "开放跨境数据流动与个人信息充分保护之间，如何建立可审查的标准和独立监督？",
    reasons: [
      "充分保护不是形式上的协议名称，而是实质权利、执行与救济。",
      "国家监控风险属于充分性评价的一部分。",
      "独立监管机构必须能够审查跨境传输的合法性。",
    ],
    courseMeaning:
      "数据共享协议也应有标准层：权利保障、监督机构、救济通道和持续复审，不能只写数据处理目的。",
  },
  {
    id: "OS-EU-12",
    title: "Data Protection Commissioner v Facebook Ireland and Maximillian Schrems",
    shortTitle: "标准合同条款与补充措施",
    jurisdictionDetail: "欧盟",
    court: "Court of Justice of the European Union",
    decisionDate: "2020-07-16",
    proceduralStage: "先决裁定",
    citation: "Case C-311/18",
    sourceLabel: "EUR-Lex 官方判决",
    sourceUrl: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62018CJ0311",
    sourceStatus: "EUR-Lex · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["个人信息", "数据", "数字行政"],
    relation: "CONTEXT",
    touchpoints: ["数据", "标准"],
    summary:
      "案件审查 Privacy Shield 与标准合同条款能否保障欧盟个人数据在美国得到充分保护，尤其涉及政府访问和救济机制。",
    holding:
      "Privacy Shield 决定无效；标准合同条款原则上仍可使用，但输出方与输入方必须逐案评估第三国法律，并在必要时补充技术和组织措施。",
    issue:
      "跨国云服务、数据接口与开源协作平台如何证明跨境传输在目的国仍具有实质保护？",
    reasons: [
      "标准合同条款本身不能自动弥补第三国法律造成的保护缺口。",
      "数据出口方需要持续进行传输影响评估，并在无法保障时暂停或终止传输。",
      "政府访问、通知义务、申诉和独立救济是评估的核心。",
    ],
    courseMeaning:
      "开放协作并不当然带来安全的数据流。跨境共享应把法律评估、技术加密、访问控制和退出机制写成可审查链条。",
  },
  {
    id: "OS-US-01",
    title: "Google LLC v Oracle America, Inc.",
    shortTitle: "软件接口与合理使用",
    jurisdictionDetail: "美国",
    court: "Supreme Court of the United States",
    decisionDate: "2021-04-05",
    proceduralStage: "最高法院终审",
    citation: "593 U.S. 1 (2021)",
    sourceLabel: "美国最高法院判决",
    sourceUrl: "https://www.supremecourt.gov/opinions/20pdf/18-956_d18f.pdf",
    sourceStatus: "美国最高法院 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权", "平台责任"],
    relation: "DIRECT",
    touchpoints: ["代码", "接口", "许可", "标准"],
    summary:
      "Google 为开发 Android，复制 Java API 声明及部分接口结构。法院假定这些接口声明可受版权保护，并进一步判断该复制是否构成合理使用。",
    holding:
      "最高法院假定接口声明可受版权保护但不作最终判断；即使受保护，Google 对声明代码的复制和有限使用仍构成合理使用。",
    issue:
      "开发者重实现广泛使用的软件接口，以兼容既有技能和生态时，如何评价四要素合理使用？",
    reasons: [
      "被使用内容具有功能性，并与开发者长期学习、使用的接口体系相连。",
      "Google 只复制实现兼容所需的声明结构，并自行编写大量实现代码。",
      "允许广泛接口锁定会阻碍后续创新，并损害公共利益。",
    ],
    courseMeaning:
      "接口既是法律对象，也是开放生态的基础设施。分析 API 案需区分声明、实现、文档、测试与社区惯例。",
  },
  {
    id: "OS-US-02",
    title: "Jacobsen v Katzer",
    shortTitle: "开源许可证条件与著作权",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Federal Circuit",
    decisionDate: "2008-08-13",
    proceduralStage: "上诉审",
    citation: "535 F.3d 1373 (Fed. Cir. 2008)",
    sourceLabel: "美国联邦巡回上诉法院判决",
    sourceUrl: "https://www.cafc.uscourts.gov/opinions-orders/08-1001.pdf",
    sourceStatus: "联邦巡回上诉法院 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权"],
    relation: "DIRECT",
    touchpoints: ["代码", "许可", "社区"],
    summary:
      "模型铁路软件项目采用 Artistic License。下游使用者复制并修改代码后，未按许可证标注来源或披露修改，引发违约与著作权侵权之分。",
    holding:
      "开源许可证中的署名和来源条件属于可执行的著作权许可条件；违反条件可能超出许可范围，从而承担著作权侵权责任，而不只是普通合同违约。",
    issue:
      "开源许可证在什么条件下只是合同承诺，何时构成对著作权使用授权的限制？",
    reasons: [
      "法院根据许可文本和当事人关系判断条件是否与授权范围相连。",
      "署名、来源和修改披露能够保护作者身份与后续用户的信息利益。",
      "开源不等于放弃权利，许可证决定何种使用被预先授权。",
    ],
    courseMeaning:
      "开源合规要从“许可证文本—具体条款—实际使用行为—救济路径”逐层判断，不能只看仓库是否公开。",
  },
  {
    id: "OS-US-03",
    title: "Artifex Software, Inc. v Hancom, Inc.",
    shortTitle: "GPL 执行与阶段性裁判",
    jurisdictionDetail: "美国",
    court: "United States District Court for the Northern District of California",
    decisionDate: "2017-09-12",
    proceduralStage: "地区法院命令",
    citation: "No. 3:16-cv-06982",
    sourceLabel: "GovInfo 法院档案",
    sourceUrl:
      "https://www.govinfo.gov/app/details/USCOURTS-cand-3_16-cv-06982/USCOURTS-cand-3_16-cv-06982-2",
    sourceStatus: "GovInfo 法院档案 · 命令页已核验，完整判决未载入",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权"],
    relation: "DIRECT",
    touchpoints: ["代码", "许可"],
    summary:
      "案件围绕 Ghostscript、GPL 许可条件以及 Hancom 将相关代码用于办公软件的行为展开，涉及开源许可证是合同、著作权条件还是两者兼有的争论。",
    holding:
      "当前载入的 2017-09-12 命令驳回 Artifex 的部分简易判决动议。该命令不足以支持“GPL 可执行性已有全面终局结论”或“一方全面败诉”等更宽泛表述。",
    issue:
      "GPL 的复制、修改与分发条件在具体商业产品中如何执行，以及阶段性程序文书能证明到何种程度？",
    reasons: [
      "开源许可证争议常同时涉及合同解释与著作权授权范围。",
      "简易判决只处理部分请求，不能替代对最终裁判与后续程序的完整追踪。",
      "商业集成、独立程序与衍生作品边界需要具体技术证据。",
    ],
    courseMeaning:
      "案例库必须区分判决、命令、动议裁定与新闻报道。程序阶段本身就是证据边界的一部分。",
  },
  {
    id: "OS-US-04",
    title: "Lotus Development Corp. v Borland International, Inc.",
    shortTitle: "菜单层级与方法操作",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the First Circuit",
    decisionDate: "1995-03-09",
    proceduralStage: "全席上诉审",
    citation: "49 F.3d 807 (1st Cir. 1995) (en banc)",
    sourceLabel: "Justia 判例全文",
    sourceUrl:
      "https://law.justia.com/cases/federal/appellate-courts/F3/49/807/551122/",
    sourceStatus: "公开判例库 · 判决全文已载入",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权"],
    relation: "DIRECT",
    touchpoints: ["代码", "接口", "标准"],
    summary:
      "Borland 为使电子表格用户沿用 Lotus 1-2-3 的命令体系，复制了菜单命令层级。争议在于该层级是受保护表达，还是操作方法。",
    holding:
      "法院认为菜单命令层级属于不受著作权保护的操作方法，Borland 的兼容实现不构成侵权。",
    issue:
      "用户已经学习的命令结构和操作路径，能否被著作权人通过界面表达控制？",
    reasons: [
      "菜单层级服务于操作与功能，表达空间受功能目标限制。",
      "兼容既有用户技能具有促进竞争与后续开发的公共利益。",
      "功能性判断不等于所有界面要素都自动不受保护。",
    ],
    courseMeaning:
      "研究开源兼容层时，要区分接口功能、用户操作方法和具体图形表达。复现功能不等同复制全部界面。",
  },
  {
    id: "OS-US-05",
    title: "Computer Associates International, Inc. v Altai, Inc.",
    shortTitle: "抽象—过滤—比较测试",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Second Circuit",
    decisionDate: "1992-06-22",
    proceduralStage: "上诉审",
    citation: "982 F.2d 693 (2d Cir. 1992)",
    sourceLabel: "Justia 判例全文",
    sourceUrl:
      "https://law.justia.com/cases/federal/appellate-courts/F2/982/693/137252/",
    sourceStatus: "公开判例库 · 判决全文已载入",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权"],
    relation: "DIRECT",
    touchpoints: ["代码", "标准"],
    summary:
      "前员工参与开发竞争性调度软件，原告主张源代码结构、组织和顺序被复制。法院需要提出可操作的软件实质相似判断方法。",
    holding:
      "法院采用抽象、过滤、比较三步法，剔除思想、功能必要要素和公共领域材料后再比较受保护表达；据此主要否定侵权。",
    issue:
      "源代码之外的结构、组织和顺序如何拆分为思想、效率必要要素与可保护表达？",
    reasons: [
      "先逐层抽象程序结构，避免把高层功能目标当作表达。",
      "过滤由效率、外部因素和公共材料决定的要素。",
      "只对剩余可保护表达作实质性比较。",
    ],
    courseMeaning:
      "软件证据图可按抽象—过滤—比较组织，特别适合分辨开源公共材料、兼容约束和原创表达。",
  },
  {
    id: "OS-US-06",
    title: "Sega Enterprises Ltd. v Accolade, Inc.",
    shortTitle: "互操作反向工程与中点复制",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Ninth Circuit",
    decisionDate: "1992-10-20",
    proceduralStage: "上诉审",
    citation: "977 F.2d 1510 (9th Cir. 1992)",
    sourceLabel: "美国版权局合理使用摘要",
    sourceUrl:
      "https://www.copyright.gov/fair-use/summaries/segaenters-accolade-9thcir1992.pdf",
    sourceStatus: "美国版权局摘要 · 官方来源页已核验，判决全文未载入",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权"],
    relation: "DIRECT",
    touchpoints: ["代码", "接口", "标准"],
    summary:
      "Accolade 为开发兼容 Sega 游戏机的游戏，反汇编并研究目标代码，过程中制作了中间复制件。",
    holding:
      "为理解兼容要求而进行的中点复制可构成合理使用；但最终产品仍不得复制超出兼容所需的受保护表达。",
    issue:
      "为开发互操作产品而反汇编、复制和研究闭源代码，何时属于合理使用？",
    reasons: [
      "复制服务于识别不受保护的功能要求，具有转化目的。",
      "最终产品未复制游戏程序表达，市场替代风险较低。",
      "合理使用只覆盖必要的中点复制，不扩张为任意复制。",
    ],
    courseMeaning:
      "互操作研究应把研究复制与发布代码分开记录，保留目的、范围、必要性和最终输出证据。",
  },
  {
    id: "OS-US-07",
    title: "Sony Computer Entertainment, Inc. v Connectix Corp.",
    shortTitle: "模拟器开发中的合理使用",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Ninth Circuit",
    decisionDate: "2000-02-10",
    proceduralStage: "上诉审",
    citation: "203 F.3d 596 (9th Cir. 2000)",
    sourceLabel: "美国版权局合理使用摘要",
    sourceUrl:
      "https://www.copyright.gov/fair-use/summaries/sony-connectix-9thcir2000.pdf",
    sourceStatus: "美国版权局摘要 · 官方来源页已核验，判决全文未载入",
    language: "英文",
    caseType: "民事",
    topics: ["开源与软件", "知识产权", "平台责任"],
    relation: "DIRECT",
    touchpoints: ["代码", "接口", "模型", "标准"],
    summary:
      "Connectix 为开发 PlayStation 模拟器，对 BIOS 进行反向工程并在开发中制作复制件。争议涉及中间复制与模拟器产品是否替代原作。",
    holding:
      "法院支持模拟器开发中的中点复制属于合理使用，并撤销相关禁令；分析重点包括转化目的、必要复制与市场影响。",
    issue:
      "开发兼容平台或模拟环境时，复制固件与系统代码的边界如何受合理使用约束？",
    reasons: [
      "复制用于识别接口和理解运行环境，目的具有转化性。",
      "模拟器增加了平台上的新用途，而非直接复制游戏内容。",
      "最终产品是否包含受保护代码及是否替代原作市场仍需分别判断。",
    ],
    courseMeaning:
      "兼容与模拟项目应保留研究固件、最终代码和分发物的清晰隔离，避免将必要研究复制与产品复制混为一谈。",
  },
  {
    id: "OS-US-08",
    title: "Perfect 10, Inc. v Amazon.com, Inc.",
    shortTitle: "图片索引、服务器测试与缓存",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Ninth Circuit",
    decisionDate: "2007-12-03",
    proceduralStage: "上诉审",
    citation: "508 F.3d 1146 (9th Cir. 2007)",
    sourceLabel: "美国联邦第九巡回上诉法院判决",
    sourceUrl:
      "https://cdn.ca9.uscourts.gov/datastore/opinions/2007/12/03/0655405.pdf",
    sourceStatus: "联邦第九巡回上诉法院 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "平台责任", "知识产权"],
    relation: "ANALOGY",
    touchpoints: ["数据", "接口", "标准"],
    summary:
      "图片搜索服务以缩略图、内嵌展示和链接方式索引第三方网站图片。案件需要区分存储、展示、链接和缓存等不同行为。",
    holding:
      "上诉法院撤销初步禁令，并强调服务器测试、缩略图合理使用与内嵌展示责任需分别判断；第三方网站存储图片并不当然使搜索服务承担直接侵权责任。",
    issue:
      "搜索引擎或开放索引在展示、缓存和链接第三方内容时，如何按技术行为与服务器控制分配责任？",
    reasons: [
      "法院拒绝把不同功能打包成单一侵权判断。",
      "缩略图具有指引和检索功能，但仍需完整合理使用分析。",
      "技术展示位置、缓存来源和用户指令影响直接侵权认定。",
    ],
    courseMeaning:
      "开放数据目录应把索引记录、缩略预览、缓存副本和源站链接分层展示，法律责任也应按层评价。",
  },
  {
    id: "OS-US-09",
    title: "Authors Guild v Google, Inc.",
    shortTitle: "大规模数字化与检索摘要",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Second Circuit",
    decisionDate: "2015-10-16",
    proceduralStage: "上诉审",
    citation: "804 F.3d 202 (2d Cir. 2015)",
    sourceLabel: "美国版权局合理使用摘要",
    sourceUrl:
      "https://www.copyright.gov/fair-use/summaries/authorsguild-google-2dcir2015.pdf",
    sourceStatus: "美国版权局摘要 · 官方来源页已核验，判决全文未载入",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权", "算法与人工智能"],
    relation: "ANALOGY",
    touchpoints: ["数据", "模型", "标准"],
    summary:
      "Google 大规模扫描图书，建立全文检索、片段展示与文本分析能力。作者团体主张该数字化和展示侵害版权。",
    holding:
      "大规模数字化用于检索和文本分析具有高度转化性，片段展示受到限制且未提供实质性替代，整体构成合理使用。",
    issue:
      "为了检索、分析和模型训练而复制大规模作品库，如何评价转化目的、披露程度与市场替代？",
    reasons: [
      "复制形成新的检索与知识发现用途，而非替代阅读整本书。",
      "片段展示限制在必要范围，避免成为原作替代品。",
      "市场损失需与转化用途和新市场影响一起评价。",
    ],
    courseMeaning:
      "数据与模型类案例应证明处理目的、输入控制、输出限制和市场影响，不能仅以“非商业研究”作结论。",
  },
  {
    id: "OS-US-10",
    title: "hiQ Labs, Inc. v LinkedIn Corp.",
    shortTitle: "公开资料抓取与访问边界",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Ninth Circuit",
    decisionDate: "2022-04-18",
    proceduralStage: "上诉审",
    citation: "31 F.4th 1180 (9th Cir. 2022)",
    sourceLabel: "Justia 判例全文",
    sourceUrl:
      "https://law.justia.com/cases/federal/appellate-courts/ca9/17-16783/17-16783-2022-04-18.html",
    sourceStatus: "公开判例库 · 判决全文已载入",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "个人信息", "平台责任"],
    relation: "ANALOGY",
    touchpoints: ["数据", "接口", "标准"],
    summary:
      "hiQ 抓取 LinkedIn 未登录用户可访问的公开职业资料。平台以访问限制和计算机欺诈法回应，案件与个人信息、平台控制和数据再利用交叉。",
    holding:
      "上诉法院认为抓取公开可访问资料不当然违反 CFAA 的“未经授权访问”，并维持初步禁令；案件随后因事实与程序变化被进一步处理，不能据此概括所有抓取均合法。",
    issue:
      "平台公开可访问的数据在技术、合同、个人信息与竞争法上，分别处于何种控制状态？",
    reasons: [
      "密码门或技术屏障是判断“授权访问”的关键，公开网页不同于受保护账户。",
      "CFAA 结论不处理版权、合同、隐私和竞争法的全部问题。",
      "个人信息即使公开，也不当然成为可无限再处理的开放数据。",
    ],
    courseMeaning:
      "“公开数据”必须拆成公众可浏览、技术上可抓取、合同上可再利用、个人信息上可处理四层，不能互相替代。",
  },
  {
    id: "OS-US-11",
    title: "Meta Platforms, Inc. v Bright Data Ltd.",
    shortTitle: "未登录公开数据与平台条款",
    jurisdictionDetail: "美国",
    court: "United States District Court for the Northern District of California",
    decisionDate: "2024-01-23",
    proceduralStage: "地区法院命令",
    citation: "No. 3:23-cv-00077",
    sourceLabel: "GovInfo 法院档案",
    sourceUrl:
      "https://www.govinfo.gov/app/details/USCOURTS-cand-3_23-cv-00077/USCOURTS-cand-3_23-cv-00077-7",
    sourceStatus: "GovInfo 法院档案 · 命令页已核验，完整附件未载入",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "平台责任", "个人信息"],
    relation: "ANALOGY",
    touchpoints: ["数据", "接口", "标准"],
    summary:
      "Meta 针对 Bright Data 抓取和销售未登录用户可访问的公开数据提出合同及其他请求。争议集中于平台条款能否覆盖未接受条款的访问者。",
    holding:
      "法院批准 Bright Data 的简易判决动议并驳回 Meta 的部分简易判决动议；Meta 针对未登录公开数据抓取的合同等主张未在该阶段获得支持。",
    issue:
      "无需登录即可访问的数据，平台使用条款何时能约束外部抓取者和后续数据购买者？",
    reasons: [
      "未登录访问者是否知悉并接受条款，是合同关系成立的核心事实。",
      "公开可访问性与合同约束力必须分开判断。",
      "命令聚焦特定请求，不能扩大为对全部抓取、隐私或竞争争议的终局裁定。",
    ],
    courseMeaning:
      "平台数据治理应把登录选择、条款提示、访问控制和技术限制一起留证，单靠 robots.txt 或公开页面不足以说明全部法律状态。",
  },
  {
    id: "OS-US-12",
    title: "Thomson Reuters Enterprise Centre GmbH v Ross Intelligence Inc.",
    shortTitle: "法律语料与训练用途",
    jurisdictionDetail: "美国",
    court: "United States District Court for the District of Delaware",
    decisionDate: "2025-02-11",
    proceduralStage: "地区法院简易判决",
    citation: "No. 1:20-cv-00613",
    sourceLabel: "CourtListener 案卷索引",
    sourceUrl:
      "https://www.courtlistener.com/docket/17329123/thomson-reuters-enterprise-centre-gmbh-v-ross-intelligence-inc/",
    sourceStatus: "公开案卷索引 · 裁判范围有限，判决全文未载入",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "算法与人工智能", "知识产权"],
    relation: "ANALOGY",
    touchpoints: ["数据", "模型", "许可"],
    summary:
      "法律检索创业公司 Ross 使用 Westlaw 材料开发竞争性检索系统。审理涉及编辑性 headnotes、批量语料、机器学习训练目的和市场替代。",
    holding:
      "据公开可核的 2025-02-11 简易判决信息，地区法院就合理使用作出不利于 Ross 的判断；该阶段结论尚不等同于经上诉确认的终局规则，页面不扩写判决未显示的市场结论。",
    issue:
      "使用受版权保护的编辑性法律材料训练检索模型，何时是转化性研究，何时替代原数据库市场？",
    reasons: [
      "训练数据的来源、编辑性选择和产品输出形式共同影响转化性判断。",
      "竞争性商业用途与原始数据库功能重叠，会加重市场替代分析。",
      "案例库应区分地区法院、上诉法院和后续程序，避免把阶段性结论写成终局法。",
    ],
    courseMeaning:
      "模型数据课程需要把语料来源、许可状态、预处理副本、训练用途、模型输出和市场竞争放在同一条证据链中。",
  },
  {
    id: "OS-AU-01",
    title: "Telstra Corporation Ltd v Phone Directories Company Pty Ltd",
    shortTitle: "自动化目录与人类作者",
    jurisdictionDetail: "澳大利亚",
    court: "Federal Court of Australia (Full Court)",
    decisionDate: "2010-12-15",
    proceduralStage: "全席上诉审",
    citation: "[2010] FCAFC 149",
    sourceLabel: "澳大利亚联邦法院判决",
    sourceUrl:
      "https://www.judgments.fedcourt.gov.au/judgments/Judgments/fca/full/2010/2010fcafc0149",
    sourceStatus: "澳大利亚联邦法院 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权", "算法与人工智能"],
    relation: "ANALOGY",
    touchpoints: ["数据", "模型", "标准"],
    summary:
      "电话目录主要由计算机流程生成，争议在于大量数据收集和编排是否足以形成受著作权保护的原创文字作品。",
    holding:
      "全席法院认为相关目录缺乏符合要求的人类作者与原创表达，不能依当时法律获得所主张的著作权。",
    issue:
      "数据生产高度自动化时，人类选择、编排和监督达到何种程度才足以形成作者身份？",
    reasons: [
      "收集和验证事实的劳动不当然等于文学作品的创作。",
      "计算机输出需要追溯到作出表达性选择的人类作者。",
      "数据质量、工作投入和著作权原创性属于不同评价。",
    ],
    courseMeaning:
      "数据集与模型生成物案件应保留人类选择链：目标、字段、规则、排除、编排和最终审校分别是什么。",
  },
  {
    id: "OS-AU-02",
    title: "IceTV Pty Limited v Nine Network Australia Pty Limited",
    shortTitle: "节目表数据与原创性",
    jurisdictionDetail: "澳大利亚",
    court: "High Court of Australia",
    decisionDate: "2009-04-22",
    proceduralStage: "终审",
    citation: "[2009] HCA 14",
    sourceLabel: "澳大利亚高等法院判决",
    sourceUrl:
      "https://www.hcourt.gov.au/cases-and-judgments/judgments/judgments-1998-current/icetv-pty-limited-v-nine-network-australia-pty-limited",
    sourceStatus: "澳大利亚高等法院 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权", "平台责任"],
    relation: "ANALOGY",
    touchpoints: ["数据", "标准"],
    summary:
      "IceTV 收集并整理电视节目时间信息，与电视台节目表存在部分相同数据。争议是电视台对节目表汇编是否享有可被该复制行为侵害的著作权。",
    holding:
      "高等法院认为 Nine 的周节目表未达到原创文字作品要求，IceTV 未侵害所主张的著作权；节目时间事实本身不因收集投入而成为作品。",
    issue:
      "事实数据的采集、核对与编排何时形成原创表达，何时仍只是不受保护的信息？",
    reasons: [
      "原创性关注表达如何形成，而非投入时间、成本或劳动多少。",
      "节目时间属于事实信息，汇编保护不能扩张为事实垄断。",
      "数据库、API 与节目单课程的优先问题是保护对象，而非先找侵权例外。",
    ],
    courseMeaning:
      "开放数据项目的权利清单应先标“事实、结构、注释、界面、商标”，再判断各层是否受保护。",
  },
  {
    id: "OS-SG-01",
    title: "Global Yellow Pages Ltd v Promedia Directories Pte Ltd",
    shortTitle: "目录数据复制与薄版权",
    jurisdictionDetail: "新加坡",
    court: "Court of Appeal of Singapore",
    decisionDate: "2017-04-19",
    proceduralStage: "上诉审",
    citation: "[2017] SGCA 28",
    sourceLabel: "新加坡最高法院判例",
    sourceUrl: "https://www.elitigation.sg/gd/s/2017_SGCA_28",
    sourceStatus: "新加坡最高法院 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权", "平台责任"],
    relation: "ANALOGY",
    touchpoints: ["数据", "标准"],
    summary:
      "竞争目录出版商复制电话目录中的大量事实数据。法院需要判断目录整体、单条列表、分类标题和在线目录各自是否受著作权保护，以及复制是否实质。",
    holding:
      "Promedia 主要复制的是不受著作权保护的数据；目录整体可能因选择或编排获得很薄的保护，但复制数据本身及不同编排未构成实质侵权。法院还在有限范围内处理了合理使用与无理威胁请求。",
    issue:
      "事实数据库的汇编版权很薄时，如何判断抓取者复制的是数据、结构还是受保护的原创编排？",
    reasons: [
      "著作权保护表达，不保护单条事实或数据的经济价值。",
      "目录整体可因分类与编排形成薄版权，但保护范围不能覆盖底层数据。",
      "判断实质性需比较受保护的选择和编排，而非只看复制数量。",
    ],
    courseMeaning:
      "数据库证据图应将字段、记录、分类树、编排、注释和界面分开，逐层判断开放与再利用。",
  },
  {
    id: "OS-US-13",
    title: "Doe v. GitHub, Inc.",
    shortTitle: "开源代码托管与训练数据权利管理信息",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Ninth Circuit",
    decisionDate: "2026-09-16",
    proceduralStage: "上诉审",
    citation: "191 F.4th 1061 (9th Cir. 2026), No. 24-7700",
    sourceLabel: "美国第九巡回上诉法院",
    sourceUrl:
      "https://cdn.ca9.uscourts.gov/datastore/opinions/2026/09/16/24-7700.pdf",
    sourceStatus: "美国第九巡回上诉法院 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权", "算法与人工智能"],
    relation: "DIRECT",
    touchpoints: ["代码", "数据", "模型", "许可"],
    summary:
      "开发者在使用 GitHub 托管代码时，主张 GitHub Copilot 以公开仓库中的开源代码训练模型并生成输出，侵害其版权及许可证利益。第九巡回法院重点审查《数字千年版权法》第1202(b)条能否适用于概率生成模型。",
    holding:
      "第九巡回法院维持驳回第1202(b)条请求。法院认为，原告所称损害来自模型生成与前人代码相似的新代码，而不是从既有复制件中移除或改变版权管理信息；生成过程不能等同于对训练代码复制件实施第1202(b)条所列行为。合同请求仍由地区法院继续审理，全案尚未终局。",
    issue:
      "生成式模型使用 GitHub 上的开源代码训练时，若模型生成相似代码且相关许可证信息未随输出出现，是否构成第1202(b)条意义上的版权管理信息删除或改变？",
    reasons: [
      "第1202(b)条以受保护作品的复制件或公开表演为行为对象，原告须证明被告曾持有该复制件并实施条文所列行为。",
      "概率模型生成的新作品即使与训练样本相似，也不是把训练样本从原复制件中移出后直接分发。",
      "开源许可证要求与代码托管背景足以使案件进入开源研究，但不能替代具体法定要件；合同路径与 DMCA 路径须分别评价。",
    ],
    courseMeaning:
      "开源代码托管、模型训练、许可证元数据和生成输出属于不同法律层。研究本案须同时记录抓取来源、许可证文本、训练副本、模型输出与具体诉因，不能把“开源”直接等同于许可信息已随模型传播。",
    officialLabel: "【典型案例】",
    statusLabel: "尚未终局",
    datasetTags: ["美国", "GitHub", "开源代码", "生成式人工智能", "典型案例"],
  },
  {
    id: "OS-US-14",
    title: "Van Loon v. Department of the Treasury",
    shortTitle: "开源智能合约与制裁财产边界",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Fifth Circuit",
    decisionDate: "2024-11-26",
    proceduralStage: "上诉审",
    citation: "122 F.4th 549 (5th Cir. 2024), No. 23-50669",
    sourceLabel: "美国第五巡回上诉法院",
    sourceUrl:
      "https://www.ca5.uscourts.gov/opinions/pub/23/23-50669-CV0.pdf",
    sourceStatus: "美国第五巡回上诉法院 · 官方判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "隐私", "数字行政"],
    relation: "DIRECT",
    touchpoints: ["代码", "标准", "社区"],
    summary:
      "美国财政部外国资产控制办公室将 Tornado Cash 及部分智能合约地址列入制裁名单，使用者主张该措施超越《国际紧急经济权力法》授权。案件把不可变、开源且无人控制的软件合约能否成为可封锁财产置于审查中心。",
    holding:
      "第五巡回法院认为，涉案不可变智能合约没有所有人、运营者或可辨识控制者，不能作为 IEEPA 下可由美国人持有或交易的“财产”而全面封锁。判决针对涉案合约及该法条授权边界，不宣告 Tornado Cash 的一切活动合法。相关程序及制裁措施后续仍有变化，故标为尚未终局。",
    issue:
      "不可变、去中心化且无人控制的开放源代码智能合约，能否因其提供交易功能而被视为可依 IEEPA 封锁的外国财产？",
    reasons: [
      "法院先依条文和普通含义识别“财产”，再要求存在可归属、可控制并可被封锁的利益。",
      "开源代码可以被复制部署，不等于部署者持续拥有或控制所有既存合约实例。",
      "隐私增强技术与数字资产治理需要同时审查行政权限、技术控制事实和制裁执行对象。",
    ],
    courseMeaning:
      "开源基础设施的责任图必须先区分代码作者、部署者、节点、用户和协议实例。技术名称相同，不当然形成同一运营主体或同一可制裁财产。",
    officialLabel: "【典型案例】",
    statusLabel: "尚未终局",
    datasetTags: ["美国", "开源智能合约", "制裁", "数据隐私", "典型案例"],
  },
  {
    id: "OS-US-15",
    title: "JustM2J, LLC v. Brewer",
    shortTitle: "开源挖矿项目与私钥证据开示",
    jurisdictionDetail: "美国",
    court: "United States District Court for the Eastern District of California",
    decisionDate: "2026-10-01",
    proceduralStage: "联合撤诉",
    citation: "No. 2:25-cv-00380-DAD-SCR",
    sourceLabel: "CourtListener 联邦案卷",
    sourceUrl:
      "https://www.courtlistener.com/docket/69582190/justm2j-llc-v-brewer/",
    sourceStatus:
      "CourtListener 联邦案卷 · 证据开示命令、联合撤诉与结案命令已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "隐私"],
    relation: "ANALOGY",
    touchpoints: ["代码", "社区", "数据"],
    summary:
      "原告围绕 Bittensor 及 FileTAO 开源挖矿项目主张权利，指称被告通过伪装的 PyPI 软件更新取得私钥、钱包控制及加密资产。案件先进入私钥、设备和钱包记录的证据开示阶段，后因双方联合撤诉而不带偏见结案，未形成实体裁判。",
    holding:
      "法院于 2025-08-18 仅处理证据开示中止申请：除为处理属人管辖抗辩所必需的开示外，驳回全面中止。双方随后于 2026-09-29 提交联合撤诉，法院于 2026-10-01 命令不带偏见撤诉并结案。法院没有裁判黑客行为、资产归属或赔偿责任，起诉状中的指控不得写成法院事实认定。",
    issue:
      "开源加密项目的私钥、钱包和设备数据在涉及属人管辖抗辩时，证据开示应如何限缩，以兼顾隐私与案件审理需要？",
    reasons: [
      "法院把一般实体争点与属人管辖抗辩所需的有限事实开示分开。",
      "私钥和加密资产记录高度敏感，但在被告主动提出管辖抗辩时，必要材料仍可能进入开示范围。",
      "证据程序命令不能替代实体审理；联合撤诉且不带偏见结案，也未留下侵害、权属或赔偿的实体认定。",
    ],
    courseMeaning:
      "开源项目里的代码、软件包、钱包和私钥形成连续数据链。法务记录须区分公开代码、更新供应链、账户元数据和私钥控制，避免把诉讼主张误作裁判结论。",
    officialLabel: "【典型案例】",
    statusLabel: "已撤诉（不带偏见）",
    datasetTags: [
      "美国",
      "开源挖矿",
      "私钥",
      "证据开示",
      "联合撤诉",
      "典型案例",
    ],
  },
  {
    id: "OS-US-16",
    title: "Frasco v. Flo Health, Inc.",
    shortTitle: "开源 SDK 与健康隐私数据传输",
    jurisdictionDetail: "美国",
    court: "United States District Court for the Northern District of California",
    decisionDate: "2025-08-04",
    proceduralStage: "陪审团裁决",
    citation: "No. 21-cv-00757-JD, ECF No. 756",
    sourceLabel: "CourtListener 联邦案卷",
    sourceUrl:
      "https://www.courtlistener.com/docket/55370837/756/frasco-v-flo-health-inc/",
    sourceStatus:
      "CourtListener 联邦案卷 · 陪审团裁决表及相关案卷条目已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "隐私", "个人信息"],
    relation: "CONTEXT",
    touchpoints: ["代码", "数据", "接口"],
    summary:
      "Flo Health 的月经周期与健康应用通过包含开源代码层的 Facebook SDK 与 Meta、Google 交换用户信息。争议聚焦应用是否向第三方披露月经、排卵和避孕等高度敏感数据，以及是否违反加州隐私与不正当竞争规范。",
    holding:
      "2025-08-04 陪审团就相关通信请求作出三项认定：Meta 使用电子设备故意窃听或录制为“是”；原告对谈话未被窃听或录制具有合理期待为“是”；Meta 取得所有当事人同意为“否”。这对应加州隐私侵入法的争点。和解批准程序随后推进，但截至已核卷宗未找到明确最终批准命令，全案仍标“尚未终局”。开源 SDK 本身不是责任依据，关键在部署者选择的传输配置与披露事实。",
    issue:
      "健康应用使用包含开源代码层的第三方 SDK 时，向广告平台传输敏感健康信息应如何归责，开源代码能否切断应用运营者的隐私责任？",
    reasons: [
      "SDK 的公开或开源代码层可以由多方复用，但应用运营者决定是否集成、配置事件并触发数据传输。",
      "月经、排卵及避孕信息指向私密健康状态，数据传输目的、接收方和用户告知是责任判断核心。",
      "陪审团裁决回答具体事实与同意问题；后续和解批准和剩余救济仍属不同程序层，不能写成全案实体终局。",
    ],
    courseMeaning:
      "开源 SDK 是技术背景，不是免责层。隐私证据链应从界面告知、权限、SDK 配置、事件字段、网络传输到第三方接收记录逐项固定。",
    officialLabel: "【典型案例】",
    statusLabel: "尚未终局",
    datasetTags: ["美国", "开源SDK", "健康数据", "隐私", "典型案例"],
  },
  {
    id: "OS-US-17",
    title: "Asher v. 0xbow",
    shortTitle: "开源隐私池项目与治理权利争议",
    jurisdictionDetail: "美国",
    court: "United States District Court for the Middle District of Tennessee",
    decisionDate: "2026-08-06",
    proceduralStage: "地区法院驳回动议",
    citation: "No. 3:25-cv-01057, 2026 WL 2268379",
    sourceLabel: "GovInfo 联邦法院文书",
    sourceUrl:
      "https://www.govinfo.gov/app/details/USCOURTS-tnmd-3_25-cv-01057",
    sourceStatus: "GovInfo 联邦法院文书 · 驳回动议命令已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "隐私"],
    relation: "CONTEXT",
    touchpoints: ["代码", "社区", "标准"],
    summary:
      "原告围绕开源 Privacy Pools 协议及其组织治理主张完全稀释后 12.3% 的股权，被告请求驳回合同及不当得利等请求。案件发生于开放隐私协议和社区治理背景，核心却是贡献、承诺与组织权益的分配。",
    holding:
      "法院于 2026-08-06 驳回全部驳回动议，认为原告关于合同关系及不当得利的请求足以继续审理。该裁定只确认诉状达到继续诉讼门槛，不确认原告主张的股权比例或实体权利最终成立，案件尚未终局。",
    issue:
      "开源隐私协议形成过程中，个人对项目贡献及组织治理的承诺能否产生可执行的合同或不当得利请求权？",
    reasons: [
      "驳回动议阶段接受诉状中的合理事实版本，不等于法院最终采信原告的实体主张。",
      "开放协议的代码贡献、组织承诺与股权或收益分配可以形成独立于软件许可的合同法问题。",
      "隐私协议的技术背景提示数据治理之外，开源社区还存在贡献者权利与治理透明度风险。",
    ],
    courseMeaning:
      "开源治理要保留贡献协议、组织承诺、股权安排和决策记录。代码开源解决复用边界，却不自动解决开发者、基金会与商业实体之间的权益归属。",
    officialLabel: "【典型案例】",
    statusLabel: "尚未终局",
    datasetTags: ["美国", "开源治理", "隐私池", "贡献者权益", "典型案例"],
  },
  {
    id: "OS-US-18",
    title: "Andersen v. Stability AI Ltd.",
    shortTitle: "开源生成模型与训练数据版权",
    jurisdictionDetail: "美国",
    court: "United States District Court for the Northern District of California",
    decisionDate: "2024-08-12",
    proceduralStage: "地区法院驳回动议",
    citation: "744 F. Supp. 3d 956 (N.D. Cal. 2024), No. 23-cv-00201-WHO",
    sourceLabel: "CourtListener 联邦案卷",
    sourceUrl:
      "https://storage.courtlistener.com/recap/gov.uscourts.cand.407208/gov.uscourts.cand.407208.223.0.pdf",
    sourceStatus:
      "CourtListener 联邦案卷 · 地区法院命令全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权", "算法与人工智能"],
    relation: "DIRECT",
    touchpoints: ["代码", "模型", "数据", "许可"],
    summary:
      "艺术家以 Stable Diffusion 在训练和生成过程中使用其作品为由提起版权诉讼。法院在驳回动议中审查训练图片、模型权重、生成内容与被告行为，并把 Stable Diffusion 描述为至少部分开源。",
    holding:
      "法院部分准许、部分驳回被告的驳回动议。针对 Stability、Runway 和 Midjourney 的版权法请求获准继续；针对这些被告的 DMCA 请求被不带修改机会驳回，不当得利请求获准修改；Midjourney 的兰哈姆法请求获准继续；针对 DeviantArt 的合同及诚信义务请求被不带修改机会驳回。该裁定只处理诉状门槛，不确认训练数据侵权或具体输出侵权，案件尚未终局。",
    issue:
      "在开源模型和权重可被多方下载、部署的情况下，训练数据版权、模型提供者责任与具体生成结果应如何分别主张和证明？",
    reasons: [
      "法院把原告作品、训练数据与 Stable Diffusion 模型内作品的存储和检索主张区分审查。",
      "针对主要模型提供者的版权请求达到继续诉讼门槛，但 DMCA、合同、诚信义务等请求按被告和诉因分别处理。",
      "开源发布使模型提供者与下游部署者分离，后续须依具体控制和生成事实确定责任。",
    ],
    courseMeaning:
      "生成模型案件须拆分训练集、代码、权重、托管平台和用户输出。部分开源表明技术与许可结构透明，不表明训练数据版权问题已获终局解决。",
    officialLabel: "【典型案例】",
    statusLabel: "尚未终局",
    datasetTags: ["美国", "开源生成模型", "训练数据", "版权", "典型案例"],
  },
  {
    id: "OS-US-19",
    title: "Synopsys, Inc. v. Risk Based Security, Inc.",
    shortTitle: "开源漏洞数据的商业秘密边界",
    jurisdictionDetail: "美国",
    court: "United States Court of Appeals for the Fourth Circuit",
    decisionDate: "2023-06-15",
    proceduralStage: "上诉审",
    citation: "70 F.4th 759 (4th Cir. 2023), No. 22-1812",
    sourceLabel: "CourtListener 判决数据库",
    sourceUrl:
      "https://www.courtlistener.com/opinion/9407312/synopsys-inc-v-risk-based-security-inc/",
    sourceStatus: "CourtListener 判决数据库 · 第四巡回法院判决全文已核验",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "知识产权", "网络安全"],
    relation: "ANALOGY",
    touchpoints: ["数据", "标准"],
    summary:
      "Risk Based Security 从公开漏洞来源汇编信息形成 VulnDB 数据库，并向 Synopsys 提供商业许可。双方争议 VulnDB 中的漏洞记录是否因汇编、核验和标准化投入而构成可独立受保护的商业秘密。",
    holding:
      "第四巡回法院维持简易判决，认定 RBS 未证明其拟主张的 75 项秘密因保密性而具有独立经济价值，不能获得弗吉尼亚统一商业秘密法保护。判决针对该批记录的商业秘密要件，不否定公开漏洞数据库的汇编版权或其他合同请求，实体程序已终局。",
    issue:
      "从公开来源收集、核验并标准化的开源漏洞数据，在何种条件下能成为具有独立经济价值的商业秘密？",
    reasons: [
      "秘密性要求信息不因公开来源或正常获取方式而普遍可知。",
      "统一商业秘密法保护的是符合要件的信息，不保护仅由收集劳动形成的抽象数据投入。",
      "数据库合同、许可与商业秘密是不同路径；一项请求失败不等于整个数据产品没有其他法律保护。",
    ],
    courseMeaning:
      "开放漏洞数据项目应区分公开事实、标准化字段、人工核验、评级模型与合同交付。欲主张商业秘密，须证明具体信息同时具备秘密性与独立经济价值。",
    officialLabel: "【典型案例】",
    datasetTags: ["美国", "开源漏洞数据", "商业秘密", "网络安全", "典型案例"],
  },
  {
    id: "OS-US-20",
    title: "Software Freedom Conservancy v. Vizio, Inc.",
    shortTitle: "智能电视源代码请求权",
    jurisdictionDetail: "美国",
    court: "Orange County Superior Court, California",
    decisionDate: "2025-12-04",
    proceduralStage: "审理中（非终局初步意见）",
    citation: "No. 30-2021-01226723-CU-BC-CJC",
    sourceLabel: "Software Freedom Conservancy 官方案件页",
    sourceUrl: "https://sfconservancy.org/copyleft-compliance/vizio.html",
    sourceStatus:
      "SFC官方案件页、第一次修订诉状及2025-12-04 tentative ruling已核验；案件页更新至2026-02-27，仍在审理",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "隐私", "个人信息", "开源与软件", "知识产权", "消费者保护"],
    topicBasis:
      "智能电视使用Linux及GPL/LGPL软件，并通过观看习惯数据投放定向广告。案件直接争点是完整对应源代码，数据、隐私和个人信息维度来自联网电视的实际处理行为与消费者对设备的控制。",
    relation: "DIRECT",
    openSourceScope: "core",
    touchpoints: ["代码", "许可", "数据"],
    sources: [
      {
        label: "SFC：Software Freedom Conservancy v. Vizio案件页",
        url: "https://sfconservancy.org/copyleft-compliance/vizio.html",
        publisher: "Software Freedom Conservancy",
        publishedAt: "2026-02-27",
        kind: "官方",
      },
      {
        label: "SFC v. Vizio：第一次修订诉状",
        url:
          "https://usethesource.sfconservancy.org/tmp_vizio_docs/software-freedom-conservancy-v-vizio-first_amended_complaint-2024-01-10.pdf",
        publisher: "Software Freedom Conservancy",
        publishedAt: "2024-01-10",
        kind: "裁判",
      },
      {
        label: "SFC v. Vizio：2025-12-04 tentative ruling",
        url:
          "https://sfconservancy.org/docs/2025-12-04-sleal-tentative-rulings.pdf",
        publisher: "Orange County Superior Court",
        publishedAt: "2025-12-04",
        kind: "裁判",
      },
    ],
    summary:
      "Software Freedom Conservancy购买Vizio智能电视后，要求Vizio提供Linux及其他GPL/LGPL组件的完整对应源代码，以便用户修改并重新安装电视软件。Vizio拒绝提供后，SFC以购买者和GPLv2第三方受益人的身份在加州州法院起诉。涉案电视同时以软件追踪观看习惯并用于定向广告，使嵌入式开源合规、消费者设备控制与联网电视数据处理交织。",
    holding:
      "截至2026-02-27，案件仍在Orange County Superior Court审理，审判安排于2026年下旬。2025-12-04文件是tentative ruling，不是终局判决；其就特定电视型号的源代码合同义务初步倾向SFC，但对一般购买者和第三方受益人范围未作同样支持。法院尚未作出可表述为“Vizio已终局违约”的生效判决。",
    issue:
      "购买运行GPLv2/LGPLv2.1软件的智能电视的消费者或第三方受益人，能否请求制造商提供完整对应源代码并允许修改和重装？观看习惯数据的商业利用如何影响消费者设备控制与隐私评价？",
    reasons: [
      "SFC主张Vizio分发Linux及其他互惠许可软件，应以GPLv2/LGPLv2.1允许的方式提供完整对应源代码。",
      "SFC以电视购买者和GPLv2第三方受益人身份起诉，要求法院确认消费者取得和修改源代码的权利。",
      "Vizio电视用软件追踪观看活动并投放定向广告，使源代码、更新控制与数据处理风险集中于同一设备。",
      "2025-12-04 tentative ruling只表达非约束性初步意见，须与最终命令及后续审理区分。",
    ],
    courseMeaning:
      "联网设备案应同时审查固件中的开源组件、许可证义务、源代码交付、安装与更新控制，以及设备处理的观看数据。开源代码公开或第三方受益人规则不能自动解决隐私责任；隐私风险也不能替代GPL源代码义务的逐项证明。",
    officialLabel: "【典型案例】",
    statusLabel: "审理中",
    datasetTags: [
      "美国",
      "智能电视",
      "GPL执行",
      "完整对应源代码",
      "观看数据",
      "典型案例",
    ],
  },
  {
    id: "OS-DE-01",
    title: "Harald Welte / gpl-violations.org v. D-Link Germany GmbH",
    shortTitle: "NAS固件与GPL可执行性",
    jurisdictionDetail: "德国",
    court: "Landgericht Frankfurt am Main",
    decisionDate: "2006-09-06",
    proceduralStage: "一审判决",
    citation: "2-06 O 224/06",
    sourceLabel: "gpl-violations.org 官方公告",
    sourceUrl:
      "https://gpl-violations.org/news/20060922-dlink-judgement_frankfurt/",
    sourceStatus:
      "gpl-violations.org判决公告及译本说明已核验；公开公告称D-Link可上诉，未载明后续终局",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "网络安全", "开源与软件", "知识产权"],
    topicBasis:
      "DSM-G600是网络附加存储设备，承担局域网数据存储与管理功能；案件直接对象是设备固件中的Linux及其他GPL软件，数据维度来自该设备的实际用途及用户对固件和数据管理能力的控制。",
    relation: "DIRECT",
    openSourceScope: "core",
    touchpoints: ["代码", "许可", "数据"],
    sources: [
      {
        label: "gpl-violations.org：法兰克福地方法院D-Link判决公告",
        url:
          "https://gpl-violations.org/news/20060922-dlink-judgement_frankfurt/",
        publisher: "gpl-violations.org",
        publishedAt: "2006-09-22",
        kind: "官方",
      },
      {
        label: "gpl-violations.org：D-Link判决译本说明",
        url:
          "https://gpl-violations.org/news/20061110-dlink-judgement_frankfurt/",
        publisher: "gpl-violations.org",
        publishedAt: "2006-11-10",
        kind: "官方",
      },
    ],
    summary:
      "D-Link Germany销售采用Linux的DSM-G600网络附加存储设备，但未按GPL提供完整对应源代码及许可材料。Harald Welte通过gpl-violations.org发出停止侵害要求后，D-Link签署停止销售声明却拒绝补偿测试购买、重新设计和法律咨询费用，并在诉讼中质疑GPL的约束力。法兰克福地方法院审查GPL能否作为软件著作权许可条件执行。",
    holding:
      "法兰克福地方法院于2006年9月6日判决支持gpl-violations.org关于源代码请求的核心主张，确认D-Link违反GPL，并认可GPL在德国法下的效力；法院还判令D-Link补偿部分测试购买、重新设计和法律费用。公开公告称D-Link可以上诉，且未载明后续终局，因此本库将其标为具有里程碑意义的一审裁判，不写为已经无可争议的终审结论。",
    issue:
      "嵌入式Linux设备分销商未提供完整对应源代码和许可证材料时，GPL能否在德国著作权法下作为可执行许可条件，权利人可请求停止侵害及哪些费用？",
    reasons: [
      "法院确认GPL关于源代码和许可条件的主张在德国法下可执行。",
      "D-Link分发含Linux及其他GPL程序的NAS固件，却未按许可证提供完整对应材料。",
      "法院支持部分执法费用，但认为原告请求的某些法律费用过高。",
      "判决体现互惠许可对嵌入式和网络设备供应链的持续约束。",
    ],
    courseMeaning:
      "D-Link案把GPL从抽象许可证文本落到NAS固件、二进制分发和源代码交付。设备企业应将内核、修改、构建脚本、许可证文本、源代码要约和停止销售流程纳入统一合规，不能以“硬件产品”或“厂商固件”为由切断开源义务。",
    officialLabel: "【典型案例】",
    statusLabel: "一审判决；上诉终局待核",
    datasetTags: ["德国", "GPL执行", "NAS", "嵌入式Linux", "数据设备", "典型案例"],
  },
  {
    id: "OS-DE-02",
    title: "gpl-violations.org v. Fortinet UK Ltd.",
    shortTitle: "安全设备隐匿GPL使用",
    jurisdictionDetail: "德国",
    court: "Landgericht München I",
    decisionDate: "2005-04-14",
    proceduralStage: "临时禁令",
    citation: "案号未载于已核公开公告",
    sourceLabel: "gpl-violations.org 官方公告",
    sourceUrl: "https://gpl-violations.org/news/20050414-fortinet/",
    sourceStatus:
      "gpl-violations.org临时禁令公告已核验；案号、被申请人完整答辩及后续实体终局未见公开材料",
    language: "英文",
    caseType: "民事",
    topics: ["数据", "网络安全", "开源与软件", "知识产权"],
    topicBasis:
      "FortiGate与FortiWiFi系列防火墙处理网络流量和企业数据，产品固件直接使用Linux及其他GPL程序。案件核心是隐藏该使用并不提供完整源代码，数据与网络安全维度来自设备功能及固件透明性。",
    relation: "DIRECT",
    openSourceScope: "core",
    touchpoints: ["代码", "许可", "数据"],
    sources: [
      {
        label: "gpl-violations.org：慕尼黑法院对Fortinet发布临时禁令",
        url: "https://gpl-violations.org/news/20050414-fortinet/",
        publisher: "gpl-violations.org",
        publishedAt: "2005-04-14",
        kind: "官方",
      },
    ],
    summary:
      "gpl-violations.org调查发现Fortinet的FortiGate和FortiWiFi安全产品在FortiOS中使用Linux内核及其他GPL软件，并通过技术方式隐藏该使用，未向接收者提供完整对应源代码和许可文本。项目于2005年3月发出停止侵害通知，Fortinet未及时签署声明或完成和解，慕尼黑第一地方法院随后发布临时禁令。",
    holding:
      "慕尼黑第一地方法院于2005年4月14日发布临时禁令，要求Fortinet在产品完全符合GPL条件前停止相关产品分销。该命令是临时救济，公开公告未载明案号、实体审理结论或后续终局，不能表述为已经取得最终损害赔偿判决。",
    issue:
      "安全设备制造商将GPL软件嵌入固件并以技术方式隐藏使用、拒绝提供完整对应源代码时，法院能否先行禁止产品分销？",
    reasons: [
      "FortiOS使用Linux内核及其他GPL软件，但未提供完整对应源代码和许可证文本。",
      "项目方称Fortinet不仅未履行许可条件，还以密码学技术隐藏GPL软件的使用。",
      "法院在实体终局前以临时禁令保护许可条件，说明嵌入式分发风险具有紧迫性。",
      "安全产品的固件透明、漏洞修复与开源许可义务需要在供应链治理中同时处理。",
    ],
    courseMeaning:
      "Fortinet案显示，网络安全设备不能以技术封闭或固件加密消除GPL义务。企业应保留第三方组件清单、对应源代码和构建材料，并区分安全保护、商业秘密与许可证要求的强制披露。",
    officialLabel: "【典型案例】",
    statusLabel: "临时禁令；实体终局待核",
    datasetTags: [
      "德国",
      "GPL执行",
      "网络安全设备",
      "嵌入式Linux",
      "临时禁令",
      "典型案例",
    ],
  },
];
