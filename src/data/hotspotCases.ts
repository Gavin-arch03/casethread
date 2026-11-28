import type {
  CaseRecord,
  CaseSource,
  HotspotObservation,
  OpenSourceRelation,
  OpenSourceScope,
  OpenSourceTouchpoint,
  Topic,
} from "../types";

interface HotspotSeed {
  id: string;
  title: string;
  shortTitle: string;
  jurisdiction: "中国大陆" | "域外";
  jurisdictionDetail: string;
  date: string;
  topics: Topic[];
  relation: OpenSourceRelation;
  scope?: OpenSourceScope;
  touchpoints: OpenSourceTouchpoint[];
  sources: CaseSource[];
  background: string;
  dispute: string;
  development: string;
  legalAnalysis: string;
  openSource: string;
  topicAnalysis: string;
  socialImpact: string;
  claims: string;
  outcome: string;
}

const hotspotSeedInputs: Omit<HotspotSeed, "jurisdiction">[] = [
  {
    id: "HOT-CN-001",
    title: "滴滴网络安全审查与行政处罚事件",
    shortTitle: "滴滴网络安全审查",
    jurisdictionDetail: "中国大陆",
    date: "2022-07-21",
    topics: ["数据", "个人信息", "隐私", "网络安全", "平台责任"],
    relation: "CONTEXT",
    touchpoints: ["代码", "数据", "接口"],
    sources: [
      {
        label: "国家互联网信息办公室：对滴滴全球股份有限公司依法作出网络安全审查相关行政处罚",
        url: "https://www.cac.gov.cn/2022-07/21/c_1660021534306352.htm",
        publisher: "国家互联网信息办公室",
        publishedAt: "2022-07-21",
        kind: "官方",
      },
      {
        label: "中国新闻网：滴滴被罚80.26亿元",
        url: "https://www.chinanews.com.cn/cj/2022/07-21/9808616.shtml",
        publisher: "中国新闻网",
        publishedAt: "2022-07-21",
        kind: "新闻",
      },
    ],
    background:
      "滴滴出行于2021年7月被启动网络安全审查，相关应用随后从应用商店下架。监管机关对平台的数据处理、个人信息收集使用、网络安全管理和数据处理活动进行了联合审查。该事件是《数据安全法》《个人信息保护法》施行初期针对超大型平台开展的代表性监管行动。",
    dispute:
      "争议集中在出行平台是否可以超范围收集个人信息、是否在用户未充分知情或同意的情况下处理数据、是否对敏感个人信息和核心业务数据采取足够的分类分级保护，以及平台关闭、跨境处理和数据利用之间的边界。",
    development:
      "2022年7月21日，国家互联网信息办公室公布处罚决定，认定滴滴存在违反《网络安全法》《数据安全法》《个人信息保护法》的16项违法事实，处以80.26亿元罚款，并对其董事长、总裁各处100万元罚款。公开通报同时载明整改和恢复上架安排。",
    legalAnalysis:
      "法律评价应分为四步：先识别具体信息字段与处理目的；再核对告知同意、必要性和最小化；随后审查敏感个人信息、数据分类分级和安全事件控制；最后评价平台高管责任。《网络安全法》要求网络运营者履行安全保护义务，《数据安全法》要求建立全流程数据安全管理制度，《个人信息保护法》要求目的明确、合理必要和告知同意。行政处罚之外，还可能涉及用户民事请求和监管信用后果。",
    openSource:
      "官方材料没有披露滴滴使用哪一项开源软件，也不应把普通软件供应链臆称为开源争议。可核验的分析路径是把Android客户端、第三方SDK、服务端基础组件和数据接口视为移动互联网基础设施，再讨论这些组件在权限申请、数据回传、接口控制和日志留存中的合规责任。开源代码公开不等于数据处理自动合法，许可证也不能替代个人信息保护义务。",
    topicAnalysis:
      "本案的数据主题包括出行轨迹、设备信息和业务数据；个人信息主题包括乘客、司机及联系人信息；隐私主题包括精确位置、行踪轨迹和与个人信息处理相关的私生活风险。三者可以同时标注，但应以官方处罚认定的具体事实区分，不能把所有数据都笼统称为敏感个人信息。",
    socialImpact:
      "该案使网络安全审查、平台数据合规和高管个人责任成为公开监管节点。它提高了大型平台对数据资产盘点和关闭后数据处理的注意义务，也推动公众持续关注出行、位置和平台基础服务的数据边界。",
    claims:
      "监管机关围绕个人信息收集使用、数据安全管理和平台整改作出行政处罚；企业主张整改并恢复业务。",
    outcome:
      "已公布行政处罚和整改要求，企业被罚80.26亿元；后续经营恢复不等于处罚事实消失。",
  },
  {
    id: "HOT-CN-002",
    title: "知网网络安全审查与行政处罚事件",
    shortTitle: "知网网络安全审查",
    jurisdictionDetail: "中国大陆",
    date: "2023-09-06",
    topics: ["数据", "个人信息", "网络安全", "平台责任"],
    relation: "CONTEXT",
    touchpoints: ["数据", "接口", "标准"],
    sources: [
      {
        label: "人民网：网络安全审查办公室对知网作出行政处罚",
        url: "http://society.people.com.cn/n1/2023/0906/c1008-40072119.html",
        publisher: "人民网",
        publishedAt: "2023-09-06",
        kind: "新闻",
      },
      {
        label: "新华网：知网被罚5000万元",
        url: "https://www.news.cn/legal/2023-09/06/c_1129849035.htm",
        publisher: "新华网",
        publishedAt: "2023-09-06",
        kind: "新闻",
      },
    ],
    background:
      "知网长期提供学术文献检索、下载和数据库服务，掌握大量论文元数据、用户检索记录和机构使用数据。2022年6月，网络安全审查办公室启动对知网的数据处理活动审查。2023年9月公布处理结果。",
    dispute:
      "争议涉及学术数据库对用户数据的处理是否具有明确合法性基础、是否超范围收集、数据安全管理措施是否充分，以及平台过往可能发生的网络安全事件如何影响监管评价。学术资源基础设施的公共属性也引发竞争与开放获取讨论。",
    development:
      "2023年9月6日，监管机关公布认定知网违反《网络安全法》《数据安全法》《个人信息保护法》，责令停止违法处理个人信息并处罚款5000万元。公开材料要求平台落实整改和安全审查意见。",
    legalAnalysis:
      "知网同时具有网络运营者、个人信息处理者和学术数据控制者身份。评价时应区分论文文献、作者个人信息、用户账号和检索行为数据。合法性基础、告知同意、最小必要、访问控制、日志、供应链安全和数据出境需要分别审查。学术数据库的公开可检索性不等于可以无限复制作者信息；取得文献著作权许可也不等于取得个人信息处理授权。",
    openSource:
      "官方材料没有说明知网的技术栈。将知网置于开放基础设施讨论，只能作结构类比：检索系统、数据库、元数据格式和接口都可能依赖开源组件，但开放组件不改变平台对用户数据和文献数据的控制责任。若未来建设开放学术索引，还应处理开放许可、元数据归属、隐私去标识和接口限流。",
    topicAnalysis:
      "该事件以数据与个人信息为主，隐私风险集中在检索历史、账号使用和作者可识别信息。论文摘要属于内容数据，作者姓名、机构和账号另构成个人信息。不能把“学术公开”直接等同于“个人信息可任意处理”。",
    socialImpact:
      "该案把学术数据库纳入网络安全审查视野，引发对学术资源垄断、开放获取、个人信息最小化和公共基础设施治理的讨论。它也提示平台规模越大，数据治理和接口开放越需要透明边界。",
    claims:
      "监管机关主张知网的数据处理存在违法问题并要求整改；平台需执行行政处罚和安全审查意见。",
    outcome:
      "已作出5000万元罚款及整改要求，后续合规执行属于持续观察事项。",
  },
  {
    id: "HOT-CN-003",
    title: "学习通疑似用户数据泄露事件",
    shortTitle: "学习通数据泄露疑云",
    jurisdictionDetail: "中国大陆",
    date: "2022-06",
    topics: ["数据", "个人信息", "隐私", "网络安全", "平台责任"],
    relation: "CONTEXT",
    touchpoints: ["数据", "接口", "代码"],
    sources: [
      {
        label: "央视网：学习通回应疑似用户数据泄露",
        url: "https://news.cctv.com/2022/06/21/ARTIc7r5k53PUR9YgKKKuE0Z220621.shtml",
        publisher: "央视网",
        publishedAt: "2022-06-21",
        kind: "新闻",
      },
      {
        label: "人民日报客户端：学习通疑似数据泄露事件追踪",
        url: "https://www.peopleapp.com/article/6761247/6631887",
        publisher: "人民日报客户端",
        kind: "新闻",
      },
    ],
    background:
      "学习通是高校在线教学平台。2022年6月，网络出现有人声称出售平台用户数据的消息，涉及学校、姓名、手机号等字段。平台否认相关数据来自自身数据库并向公安机关报案，数据真实性和责任主体仍应以正式调查结论为准。",
    dispute:
      "核心问题包括泄露数据是否真实、数据来源是平台系统、第三方接口还是外部撞库，平台何时负有报告和安全事件处置义务，以及高校与平台之间的数据处理者责任如何划分。报道阶段不能把疑似样本直接认定为已完成归因的泄露。",
    development:
      "事件先由媒体报道和网络卖家信息推动，平台作出否认、报案和安全排查回应。公开来源未提供最终侦查或行政处罚结论，因此页面将事实状态标为“待核／持续观察”，不补写攻击者身份和泄露规模。",
    legalAnalysis:
      "应适用《网络安全法》的等级保护与事件报告要求、《数据安全法》的风险监测和事件处置要求、《个人信息保护法》的泄露通知及补救义务。若查明非法获取、出售或提供个人信息，还涉及刑法第二百五十三条之一。平台与学校之间的委托处理、共同处理或独立控制关系，必须依据合同和实际决定权认定。",
    openSource:
      "教育平台普遍使用开源Web框架、移动端组件和数据库。公开漏洞公告、依赖库版本和接口鉴权常成为攻击入口。开源软件本身不是违法主体，但持续修补、依赖清单、安全更新和最小权限配置属于平台的可归责技术治理。上述连接属于技术背景分析，不表示官方已认定具体开源组件导致泄露。",
    topicAnalysis:
      "数据主题覆盖账号和教学记录；个人信息包括姓名、手机号、学校等可识别字段；隐私风险出现在学习行为和身份信息被拼接后。即使单条数据已在校园或社交网络出现，批量聚合仍可能显著提高风险。",
    socialImpact:
      "该事件引发学生对教育平台安全、学校统一采购和平台数据控制的担忧，也推动媒体关注“疑似泄露”报道的证据边界。它适合作为网络安全事件响应与平台责任的教学事件，而不宜作为已终局裁判。",
    claims:
      "网络卖家声称掌握平台数据；平台否认并报案。真实性和责任归属尚未见公开终局结论。",
    outcome:
      "平台启动调查和报案，公开材料不足以完成数据来源归因；标记为待核。",
  },
  {
    id: "HOT-CN-004",
    title: "“开盒挂人”网络治理事件",
    shortTitle: "开盒挂人治理",
    jurisdictionDetail: "中国大陆",
    date: "2025-05-27",
    topics: ["个人信息", "隐私", "数据", "平台责任", "数据犯罪"],
    relation: "CONTEXT",
    touchpoints: ["数据", "社区", "接口"],
    sources: [
      {
        label: "国家互联网信息办公室：持续整治“开盒”问题",
        url: "https://www.cac.gov.cn/2025-05/27/c_1749968642745140.htm",
        publisher: "国家互联网信息办公室",
        publishedAt: "2025-05-27",
        kind: "官方",
      },
      {
        label: "人民网：“开盒挂人”治理观察",
        url: "http://society.people.com.cn/n1/2025/0530/c1008-40490737.html",
        publisher: "人民网",
        publishedAt: "2025-05-30",
        kind: "新闻",
      },
    ],
    background:
      "“开盒”通常指搜集、拼合并公开他人姓名、身份证件、住址、联系方式、社交账号等个人信息，常伴随网络暴力、骚扰和线下威胁。“挂人”则把个人信息和指控集中发布，形成群体围攻。2023年以来，监管机关和平台持续开展专项治理。",
    dispute:
      "争议涉及个人信息聚合是否属于“已公开信息”的再处理、平台收到举报后的删除和断开链接义务、群组组织者的共同责任，以及曝光违法行为与侵害人格权之间的界限。公共利益表达不当然授权公开身份证、住址等无关信息。",
    development:
      "2025年5月，国家互联网信息办公室公开阶段性治理信息，各平台处置相关账号、群组和内容。公开材料显示治理从单条删帖扩展到线索发现、跨平台联动和违法线索移送。具体案件数量与处罚结果应以各机关后续正式文件为准。",
    legalAnalysis:
      "《个人信息保护法》第十三条、第十七条、第二十三条等要求合法性基础、告知和共享规则；《民法典》人格权编保护隐私、个人信息和名誉；刑法第二百五十三条之一规制非法获取、出售或提供公民个人信息。平台还需依据《网络信息内容生态治理规定》和网络安全义务处置违法信息。分析时必须区分公开来源的单条信息与恶意拼接后的整体风险。",
    openSource:
      "公开仓库中的爬虫、账号关联、域名查询和社工库工具可能被滥用于信息聚合。开源披露与安全研究具有正当用途，但提供批量画像、自动撞库或规避访问控制的功能会提高滥用风险。平台和仓库维护者可通过接口限流、禁止凭证交易、删除恶意数据和保留审计日志降低外部性。",
    topicAnalysis:
      "该事件首先属于个人信息与隐私问题，数据是聚合、关联和传播的载体。姓名本身可能已公开，但与住址、家庭成员、工作单位和实时位置拼接后，风险发生质变。",
    socialImpact:
      "开盒治理把网络暴力从言论问题推进到数据供应链问题。它影响平台审核、未成年人保护、新闻报道匿名化和普通用户的账号安全习惯，也促使研究者讨论公共监督与人格权保护的边界。",
    claims:
      "监管机关要求平台清理开盒内容、处置违规账号并移送违法线索；受害者和公众要求停止侵害。",
    outcome:
      "专项治理处于持续状态，公开信息主要是处置概况，个案责任仍待具体执法或裁判确认。",
  },
  {
    id: "HOT-CN-005",
    title: "AI“一键脱衣”与恶意换脸事件",
    shortTitle: "AI脱衣与恶意换脸",
    jurisdictionDetail: "中国大陆",
    date: "2023-2024",
    topics: ["个人信息", "隐私", "算法与人工智能", "人格权", "平台责任"],
    relation: "ANALOGY",
    touchpoints: ["模型", "代码", "数据", "接口"],
    sources: [
      {
        label: "人民日报客户端：AI“一键脱衣”乱象调查",
        url: "https://www.peopleapp.com/column/30038678337-500003683696",
        publisher: "人民日报客户端",
        kind: "新闻",
      },
      {
        label: "新华网：用AI换脸来诈骗 千层套路该怎么破",
        url: "http://www.fj.xinhuanet.com/20230525/77aec68fd8134525b9164f32bd67948d/c.html",
        publisher: "新华网",
        publishedAt: "2023-05-25",
        kind: "新闻",
      },
    ],
    background:
      "生成式图像工具使普通用户可以用少量照片生成逼真的人像、换脸或裸露图像。相关服务以网站、App、小程序和聊天机器人等形式传播，受害人往往事先不知情，图像还可能进入群聊和社交平台扩散。",
    dispute:
      "事件涉及肖像权、名誉权、隐私和个人信息保护，也涉及模型提供者、托管平台、提示词发布者和传播者的责任分配。争议点在于生成内容是否属于“制作、使用、公开肖像”，平台接到通知后是否及时采取必要措施，以及技术中立是否能覆盖明知滥用的产品设计。",
    development:
      "媒体调查和多地治理行动持续披露相关服务及售卖教程。公开材料尚未形成统一终局判决，因此本条作为热点事件观察，重点分析可适用的规范和责任路径。",
    legalAnalysis:
      "《民法典》第一千零一十九条、第一千零二十条保护肖像制作与使用，第一千零二十四条保护名誉，第一千零三十二至一千零三十九条保护隐私和个人信息。《个人信息保护法》适用于人脸信息的收集、训练和输出；《互联网信息服务深度合成管理规定》要求显著标识、身份核验和处置违法内容。若制作淫秽物品或实施敲诈，还可能触及行政或刑事责任。",
    openSource:
      "部分换脸和图像生成能力来自公开扩散模型、推理代码和社区权重。开源许可通常解决复制、修改和分发条件，不能免除开发者对高风险用途的限制、平台的违法内容治理和使用者的侵权责任。模型卡、用途限制、安全过滤和可追溯水印是开源治理的重要环节。",
    topicAnalysis:
      "人脸图像既可作为个人信息，也承载肖像和隐私利益；裸化图像进一步造成名誉与人格尊严风险。数据层面包括训练图片、提示词、生成结果和传播记录，不能只用“模型输出”概括全部处理链。",
    socialImpact:
      "该事件提高了公众对深度伪造、性别暴力和平台审核的认识，也推动学校、企业和平台制定未经同意不得生成他人敏感图像的技术与社区规则。",
    claims:
      "受害人要求停止制作和传播，平台应删除违法内容；服务提供者常以技术工具或用户生成内容抗辩。",
    outcome:
      "治理和诉讼仍在发展，具体平台责任依通知、明知、获利和控制能力判断。",
  },
  {
    id: "HOT-CN-006",
    title: "全国首例AI声音侵权案与声音克隆治理",
    shortTitle: "AI声音侵权首案",
    jurisdictionDetail: "中国大陆",
    date: "2024-04-23",
    topics: ["个人信息", "人格权", "算法与人工智能", "数据"],
    relation: "ANALOGY",
    touchpoints: ["模型", "数据", "接口"],
    sources: [
      {
        label: "人民日报客户端：全国首例AI声音侵权案",
        url: "https://www.peopleapp.com/column/30044551534-500005339548",
        publisher: "人民日报客户端",
        kind: "新闻",
      },
      {
        label: "中国法院网：配音师声音被AI化使用案",
        url: "https://www.chinacourt.cn/article/detail/2024/04/id/7912814.shtml",
        publisher: "中国法院网",
        publishedAt: "2024-04",
        kind: "官方",
      },
    ],
    background:
      "一名配音师发现其声音被采集、AI化后用于有声产品，遂起诉相关公司。北京互联网法院审理后认定自然人的声音具有人格属性，未经许可使用可识别的声音 AI 化成果可能构成侵权。该案被媒体称为全国首例AI声音侵权案。",
    dispute:
      "争议包括声音是否属于受保护的人格利益、AI合成声音与原始声音的可识别程度、录音制品许可是否覆盖声音AI化和后续商业使用，以及技术开发者、产品运营者和传播平台的责任。",
    development:
      "2024年4月23日，北京互联网法院作出一审判决，判令被告停止侵权、赔礼道歉并赔偿损失。案件把“声音的可识别性”置于保护中心，并追问录音许可的范围。",
    legalAnalysis:
      "《民法典》第一千零二十三条第二款将自然人声音保护参照肖像权规则；第一千零一十九条要求未经同意不得制作、使用、公开他人肖像。《个人信息保护法》则把声纹和声音数据纳入个人信息处理规则。《生成式人工智能服务管理暂行办法》和深度合成规定要求标识、数据合法来源和投诉处置。作品许可、表演者权和人格权需要分别审查。",
    openSource:
      "声音克隆通常依赖开源语音模型、声码器和推理接口。案件本身没有确认使用了特定开源项目，但技术分析可指出：模型权重和代码的公开许可不能替代声音权利人的同意；下游产品应保留训练授权、声纹访问、用途限制和合成标识。",
    topicAnalysis:
      "声音是可识别的个人信息，也可能承载人格尊严和商业价值；训练音频、声纹特征和合成输出构成不同数据层。隐私风险来自未授权采集、克隆和可追踪性降低后的滥用。",
    socialImpact:
      "该案为配音、有声书、客服和虚拟人产业划定更清楚的授权边界，并提醒平台在AI语音产品上线前核查声音来源和合成标识。",
    claims:
      "配音师主张未经许可采集、AI化和商业化使用其声音构成侵权；被告以技术或授权范围抗辩。",
    outcome:
      "一审支持停止侵害、赔礼道歉和赔偿。该案已成为声音AI化治理的标志性裁判。",
  },
  {
    id: "HOT-CN-007",
    title: "扫码点餐强制收集个人信息治理",
    shortTitle: "扫码点餐信息收集",
    jurisdictionDetail: "中国大陆",
    date: "2023-08-08",
    topics: ["个人信息", "数据", "消费者保护", "平台责任"],
    relation: "CONTEXT",
    touchpoints: ["接口", "代码", "数据"],
    sources: [
      {
        label: "市场监管总局：餐饮场所扫码点餐问题治理",
        url: "https://www.samr.gov.cn/xw/df/art/2023/art_bf0066d50335431eb57bc670c098d2e1.html",
        publisher: "国家市场监督管理总局",
        publishedAt: "2023",
        kind: "官方",
      },
      {
        label: "法治日报：扫码点餐不得强制收集个人信息",
        url: "http://www.legaldaily.com.cn/index/content/2023-08/08/content_8885079.html",
        publisher: "法治日报",
        publishedAt: "2023-08-08",
        kind: "新闻",
      },
    ],
    background:
      "餐饮商家普遍用二维码、小程序或点餐系统替代人工点单。部分系统在点餐前强制要求关注公众号、注册会员、授权手机号或提供微信头像，消费者无法选择只完成点餐所必需的处理。",
    dispute:
      "争议集中在点餐服务所必需的信息范围、捆绑授权是否自愿、商家与SaaS服务商的角色，以及拒绝授权后能否继续提供基础餐饮服务。扫码技术提高效率不当然使营销数据收集成为必要。",
    development:
      "市场监管部门开展消费领域个人信息保护治理，媒体和消协持续曝光强制扫码、强制关注和过度索权。公开报道显示整改以行政指导、约谈、责令整改和消费提示为主，具体个案结果依各地执法文件。",
    legalAnalysis:
      "《个人信息保护法》第六条要求最小必要，第十四条要求自愿、明确同意，第十六条禁止以拒绝处理非必要信息为由拒绝提供产品或服务。《消费者权益保护法》第八条、第九条、第二十九条保护知情权、选择权和个人信息。点餐系统如由第三方SaaS提供，商家仍是面向消费者的主要告知主体，服务商承担受托处理和安全义务。",
    openSource:
      "二维码、小程序框架、订单系统和第三方登录组件常使用开源库或开放接口。开放接口可以降低开发成本，但默认索取手机号、头像或位置会放大过度收集。技术治理应包括按功能分层授权、匿名点餐、短期令牌和日志最小化。",
    topicAnalysis:
      "手机号、头像和消费记录属于个人信息；消费习惯和位置可形成隐私画像；订单数据则具有经营分析和数据安全问题。应以“完成点餐是否确有必要”作为字段审查的起点。",
    socialImpact:
      "扫码点餐治理直接影响线下消费体验，强化了“拒绝非必要授权仍应获得基础服务”的规则，也推动商家和小程序服务商重新设计授权流程。",
    claims:
      "消费者要求在不提交无关个人信息的情况下完成点餐；商家和系统服务商以会员运营、营销或技术设置为由要求授权。",
    outcome:
      "监管部门持续整改，规则方向明确：不得强制关注、注册或授权非必要个人信息。",
  },
  {
    id: "HOT-CN-008",
    title: "门店与售楼处人脸识别过度采集事件",
    shortTitle: "线下人脸识别",
    jurisdictionDetail: "中国大陆",
    date: "2021-03-15",
    topics: ["个人信息", "隐私", "数据", "消费者保护"],
    relation: "CONTEXT",
    touchpoints: ["模型", "接口", "数据"],
    sources: [
      {
        label: "央视网：3·15晚会曝光人脸识别摄像头",
        url: "https://news.cctv.com/2021/03/15/ARTIieo9QjynMSXTVDb224QE210315.shtml",
        publisher: "央视网",
        publishedAt: "2021-03-15",
        kind: "新闻",
      },
      {
        label: "中国经济网：售楼处人脸识别与消费者信息",
        url: "http://finance.ce.cn/stock/gsgdbd/202104/24/t20210424_36506072.shtml",
        publisher: "中国经济网",
        publishedAt: "2021-04-24",
        kind: "新闻",
      },
    ],
    background:
      "2021年央视3·15晚会曝光部分门店安装带人脸识别功能的摄像头，在消费者不知情的情况下记录到店次数、性别和年龄等信息。此后售楼处、汽车门店和商业场所的人脸识别问题持续受到监管关注。",
    dispute:
      "争议包括人脸信息是否属于敏感个人信息、公共场所采集是否需要单独同意、营销风控目的能否证成必要性，以及摄像头供应商、门店和商业地产管理者的责任。",
    development:
      "曝光后多地开展专项检查，商家拆除或整改设备，监管机关持续发布人脸识别技术应用规范。2025年《人脸识别技术应用安全管理办法》进一步强化备案、影响评估、替代方案和公共场所限制。",
    legalAnalysis:
      "《个人信息保护法》第二十六条规定公共场所安装图像采集设备应遵守公共安全目的要求，第二十八至二十九条要求敏感个人信息单独同意和必要性证明。《人脸识别技术应用安全管理办法》要求优先采用非人脸识别方式，处理超过一定规模时履行备案和影响评估。《民法典》保护肖像权和隐私。",
    openSource:
      "人脸检测、特征提取和视频分析常依赖开源计算机视觉模型与SDK。模型准确率或开源许可证不是合法性依据；部署者必须证明场景必要性、取得适当授权、控制模板和原始影像访问，并提供非人脸识别替代方式。",
    topicAnalysis:
      "人脸信息是典型敏感个人信息，连续到店记录可形成消费轨迹和隐私画像。消费者无法合理预期商业门店为营销目的持续识别，风险明显高于完成当次服务所必需。",
    socialImpact:
      "该事件提升了公众对“无感采集”的警觉，并推动商业场所从默认采集转向告知、替代方案和数据最小化。它也促使企业重新评估监控设备供应商和内部访问权限。",
    claims:
      "消费者要求在不知情和非必要情况下停止人脸识别；商家多主张防盗、风控或营销管理。",
    outcome:
      "媒体曝光和专项整改形成明确的合规压力；具体个案责任依设备和数据处理链认定。",
  },
  {
    id: "HOT-CN-009",
    title: "App与SDK违规收集个人信息专项整治",
    shortTitle: "App与SDK个人信息治理",
    jurisdictionDetail: "中国大陆",
    date: "2024-11-13",
    topics: ["个人信息", "数据", "网络安全", "平台责任"],
    relation: "CONTEXT",
    touchpoints: ["代码", "接口", "数据"],
    sources: [
      {
        label: "工业和信息化部：App侵害用户权益专项整治行动",
        url: "https://wap.miit.gov.cn/xwdt/gxdt/sjdt/art/2024/art_b701733535824be6b624da93ddad39b5.html",
        publisher: "工业和信息化部",
        publishedAt: "2024",
        kind: "官方",
      },
      {
        label: "央视网：违规收集个人信息App被通报",
        url: "https://news.cctv.com/2024/11/13/ARTIVm8K2B1rbgb448GIM2MH241113.shtml",
        publisher: "央视网",
        publishedAt: "2024-11-13",
        kind: "新闻",
      },
    ],
    background:
      "移动应用通过SDK接入广告、统计、支付、推送和地图等功能。部分App和SDK在用户同意前启动收集、超范围索取权限、频繁自启动或共享设备标识，个人信息保护问题从单一App扩展到组件供应链。",
    dispute:
      "争议涉及App开发者与SDK提供者的责任分配、首次启动前的收集边界、设备标识和剪贴板的敏感性、用户撤回同意后的处理，以及应用商店和分发平台的审核义务。",
    development:
      "工信部多年开展App专项整治，并逐步把SDK、应用分发平台和终端权限纳入治理。央视等媒体持续报道通报、整改和下架名单。具体名单、整改期限和复测结果以监管公告为准。",
    legalAnalysis:
      "《个人信息保护法》要求告知、同意、最小必要、共享管理和安全保护；《App违法违规收集使用个人信息行为认定方法》和《移动互联网应用程序个人信息保护管理规定》细化启动、权限、账号注销和SDK责任。《网络安全法》要求网络运营者保障安全。SDK提供者不能以“集成在App中”为由逃避处理者义务。",
    openSource:
      "许多统计、广告和工具SDK使用开源代码，移动操作系统和开发框架本身也大量来源于开源生态。开源组件便于审计和替换，但集成者仍需核对权限、网络请求、数据目的地和版本安全。开源透明不会自动产生用户同意。",
    topicAnalysis:
      "设备标识、应用列表、剪贴板、位置和通讯录均可能构成个人信息；广告画像和跨应用关联产生隐私风险；后台数据回传和日志形成数据安全问题。需要区分必要功能与商业分析。",
    socialImpact:
      "持续治理改变了移动应用权限提示、SDK清单和隐私政策实践，也推动应用商店建立上线前合规审查。用户对“同意前收集”和“频繁索权”的容忍度显著下降。",
    claims:
      "监管机关要求App和SDK整改违规收集；企业以兼容性、广告运营或统计分析为抗辩理由。",
    outcome:
      "专项整治持续进行，违规应用面临通报、限期整改和下架等后果。",
  },
  {
    id: "HOT-CN-010",
    title: "蔚来用户数据被窃取勒索事件",
    shortTitle: "蔚来用户数据勒索",
    jurisdictionDetail: "中国大陆",
    date: "2022-12",
    topics: ["数据", "个人信息", "网络安全", "平台责任", "数据犯罪"],
    relation: "CONTEXT",
    touchpoints: ["数据", "接口", "代码"],
    sources: [
      {
        label: "澎湃新闻：蔚来用户数据被窃取并遭勒索",
        url: "https://www.thepaper.cn/newsDetail_forward_21252428",
        publisher: "澎湃新闻",
        kind: "新闻",
      },
      {
        label: "36氪：蔚来数据安全事件回应",
        url: "https://www.36kr.com/p/2053731487510534",
        publisher: "36氪",
        kind: "新闻",
      },
    ],
    background:
      "2022年12月，蔚来披露部分用户基本信息和车辆销售数据遭到外部窃取，并被索要赎金。公司称已报警并成立专项小组，公开报道显示泄露范围涉及部分用户信息。",
    dispute:
      "争议包括企业是否及时告知用户、数据分类分级是否充分、车辆与账户数据之间的关联、第三方供应商责任，以及向黑客支付赎金是否合法和是否会鼓励更多攻击。",
    development:
      "企业公开承认数据被窃并报警，媒体报道黑客索要赎金。后续侦查、处罚和用户救济情况应以官方文件为准。该事件未形成公开终局裁判，页面标为热点事件观察。",
    legalAnalysis:
      "《数据安全法》要求建立数据安全管理制度和事件处置机制，《个人信息保护法》第五十七条要求发生泄露、篡改、丢失时立即采取补救并通知履行个人信息保护职责的部门和个人。《网络安全法》要求采取技术措施防范攻击。若非法获取或出售数据，还可能适用刑法第二百八十五条、第二百八十六条和第二百五十三条之一。",
    openSource:
      "智能汽车和云平台通常依赖开源操作系统、消息组件、数据库和物联网协议。公开报道未确认具体漏洞来源。可讨论的治理点是软件物料清单、依赖漏洞响应、最小权限、密钥隔离和安全日志；开源组件的公开性不能被用来推定企业已尽安全义务。",
    topicAnalysis:
      "用户账号、联系方式和车辆信息属于个人信息；车辆位置、行驶轨迹和驾驶行为可能形成高敏感画像；经营数据和安全日志属于数据安全议题。勒索行为把数据犯罪与平台安全治理连接起来。",
    socialImpact:
      "事件强化了智能汽车数据安全的社会关注，推动车企审视供应商接入、用户告知和数据留存。它也提出企业遭勒索时如何平衡刑事侦查、用户知情和应急处置。",
    claims:
      "黑客以泄露数据索要赎金；企业报警并启动应急响应，用户要求知情和救济。",
    outcome:
      "企业确认数据被窃并报警；公开终局归因和处罚结果待核。",
  },
  {
    id: "HOT-CN-011",
    title: "开源大模型工具Ollama安全风险事件",
    shortTitle: "Ollama安全风险",
    jurisdictionDetail: "中国大陆",
    date: "2025",
    topics: ["数据", "个人信息", "算法与人工智能", "网络安全", "开源与软件"],
    relation: "DIRECT",
    touchpoints: ["代码", "模型", "接口", "许可"],
    sources: [
      {
        label: "澎湃新闻：Ollama安全风险与暴露接口调查",
        url: "https://m.thepaper.cn/newsDetail_forward_30289619",
        publisher: "澎湃新闻",
        kind: "新闻",
      },
      {
        label: "安全内参：Ollama相关漏洞与风险分析",
        url: "https://www.secrss.com/articles/76245",
        publisher: "安全内参",
        kind: "研究",
      },
    ],
    background:
      "Ollama是用于本地运行和管理开源大模型的工具，常用于个人电脑、开发环境和私有部署。公开安全研究提示，错误绑定监听地址、缺少鉴权、默认端口暴露或模型文件加载不当，可能使未授权用户读取模型、调用推理接口或接触本机数据。",
    dispute:
      "争议涉及开源工具维护者、部署者、云服务商和模型发布者的安全责任，漏洞披露与利用风险，用户提示词和本地文件的个人信息保护，以及“本地运行即安全”的错误预期。",
    development:
      "安全研究者和媒体披露相关漏洞、暴露实例与修复建议；项目方通过版本更新和安全文档改进。不同版本和部署方式风险不同，不能把某一漏洞概括为所有Ollama部署均已被入侵。",
    legalAnalysis:
      "部署者应履行《网络安全法》的安全保护义务和《数据安全法》的风险管理义务；处理个人信息时适用《个人信息保护法》的最小必要、访问控制和泄露通知。开源许可证解决复制、修改和分发，不替代产品安全、漏洞修复和侵权责任。若利用漏洞非法获取数据，还可能触犯刑法。",
    openSource:
      "Ollama是直接开源案件：开放代码、模型下载和本地推理形成可审计的技术基础，也造成版本扩散和默认配置风险。课程分析应区分上游维护者、下游打包者、企业部署者和最终用户的责任，并保留软件物料清单、补丁记录和接口暴露证据。",
    topicAnalysis:
      "模型提示词、对话记录和本地文档可能包含个人信息；企业知识库和模型缓存构成数据资产；隐私风险来自未鉴权访问、日志留存和模型输出泄露。开源模型权重本身也可能包含训练数据相关风险。",
    socialImpact:
      "Ollama风险事件把开源模型的“易用性”和“安全默认值”放在同一张桌子上，影响企业私有部署、个人知识库和模型供应链治理。",
    claims:
      "安全研究者要求修复漏洞和限制暴露接口；部署者需要评估是否发生未授权访问。",
    outcome:
      "项目持续发布修复和文档更新；具体暴露范围与责任依部署事实认定。",
  },
  {
    id: "HOT-INT-001",
    title: "Log4Shell开源组件漏洞事件",
    shortTitle: "Log4Shell",
    jurisdictionDetail: "全球",
    date: "2021-12-22",
    topics: ["数据", "隐私", "个人信息", "网络安全", "开源与软件"],
    relation: "DIRECT",
    touchpoints: ["代码", "接口", "标准", "社区"],
    sources: [
      {
        label: "CISA：Mitigating Log4Shell and Other Log4j-Related Vulnerabilities",
        url: "https://www.cisa.gov/news-events/alerts/2021/12/22/mitigating-log4shell-and-other-log4j-related-vulnerabilities",
        publisher: "CISA",
        publishedAt: "2021-12-22",
        kind: "官方",
      },
      {
        label: "CVE-2021-44228",
        url: "https://www.cve.org/CVERecord?id=CVE-2021-44228",
        publisher: "CVE Program",
        publishedAt: "2021-12-10",
        kind: "官方",
      },
    ],
    background:
      "Apache Log4j是广泛使用的Java日志组件。2021年12月披露的Log4Shell漏洞允许攻击者通过特制日志内容触发远程代码执行，影响大量企业系统、云服务和嵌入式应用。",
    dispute:
      "争议涉及开源维护者的资源与责任、使用者的软件物料清单和补丁义务、云服务商的告知义务，以及漏洞被利用后个人信息泄露和关键基础设施风险的责任分配。",
    development:
      "CISA发布紧急缓解指引，全球企业开展资产排查和版本升级。后续出现多个相关CVE和衍生漏洞。公开材料确认该漏洞的广泛影响，但具体受害系统和个人数据类型依各部署而定。",
    legalAnalysis:
      "企业作为网络运营者和个人信息处理者，应依据《网络安全法》《数据安全法》《个人信息保护法》及其所在地法履行漏洞管理、访问控制、事件响应和通知义务。开源许可证通常不提供安全担保，但不能排除企业因自身部署过失承担产品、消费者或数据保护责任。跨境场景还需考虑欧盟NIS2、GDPR及各国外资和供应链规则。",
    openSource:
      "Log4Shell是直接开源基础设施事件。它说明“代码公开”能够加快审计和修复，但不能自动保证维护资源、依赖透明和下游补丁。法律分析应追踪上游项目、依赖打包者、系统集成者、云服务商和最终运营者的责任链。",
    topicAnalysis:
      "漏洞本身是网络安全与软件问题；被攻陷系统可能泄露账号、日志、个人信息和隐私记录。日志数据常被企业忽视，但它可能包含请求参数、身份标识和行为轨迹。",
    socialImpact:
      "Log4Shell成为软件物料清单、开源维护者资助和关键基础设施漏洞治理的全球标志事件，直接推动供应链安全立法与企业安全审计。",
    claims:
      "安全机构要求立即排查和修补；开源项目发布修复版本；下游组织承担部署和通知责任。",
    outcome:
      "漏洞已公开修复，但衍生风险和下游补丁差异持续多年。",
  },
  {
    id: "HOT-INT-002",
    title: "XZ Utils后门与开源维护者供应链事件",
    shortTitle: "XZ Utils后门",
    jurisdictionDetail: "全球",
    date: "2024-03-29",
    topics: ["数据", "隐私", "个人信息", "网络安全", "开源与软件"],
    relation: "DIRECT",
    touchpoints: ["代码", "许可", "社区", "标准"],
    sources: [
      {
        label: "CISA：Reported Supply Chain Compromise Affecting XZ Utils",
        url: "https://www.cisa.gov/news-events/alerts/2024/03/29/reported-supply-chain-compromise-affecting-xz-utils-data-compression-library-cve-2024-3094",
        publisher: "CISA",
        publishedAt: "2024-03-29",
        kind: "官方",
      },
      {
        label: "CVE-2024-3094",
        url: "https://www.cve.org/CVERecord?id=CVE-2024-3094",
        publisher: "CVE Program",
        publishedAt: "2024-03-29",
        kind: "官方",
      },
    ],
    background:
      "XZ Utils是常见的压缩工具和库，被多个Linux发行版和软件包使用。安全研究报告指出，项目发布包中被植入恶意代码，可能影响sshd认证路径。维护者长期参与和社交工程成为供应链攻击的一部分。",
    dispute:
      "争议涉及开源社区信任、维护者身份和权限、发布包与仓库源码不一致、下游发行版审核，以及攻击未遂时是否需要通知用户和承担法律责任。",
    development:
      "CISA和CVE项目发布安全公告，主要发行版回滚受影响版本并开展排查。公开材料显示恶意代码进入发布流程，但不能把所有使用xz的系统都推定为已被入侵。",
    legalAnalysis:
      "下游发行版和企业应依据网络安全、关键基础设施和产品安全规则履行供应链审查；处理个人数据的组织还要证明安全措施和事件通知。开源许可证通常不构成质量保证，但项目治理、签名、可复现构建和发布审核会影响过失判断。若攻击者身份和行为可归因，还可能涉及计算机犯罪和制裁问题。",
    openSource:
      "该事件直接触及开源项目的贡献者治理与发布权限。代码开源并不等于构建产物透明；审查必须覆盖提交历史、维护者变更、打包脚本、签名密钥和下游构建。法律责任应在攻击者、项目维护者、打包者和部署者之间分层，而非把“开源”当作单一被告。",
    topicAnalysis:
      "后门可能导致远程访问、凭证窃取和数据泄露，进而危及个人信息与隐私。由于恶意代码目标在认证路径，风险首先是系统完整性和数据安全，其次才是具体个人信息类别。",
    socialImpact:
      "XZ事件成为开源维护者倦怠、社会工程和软件供应链治理的全球案例，推动企业增加对关键开源项目的审计、资助和发布验证。",
    claims:
      "安全机构要求下游排查和降级；开源社区和发行版承担修复与披露责任。",
    outcome:
      "主要发行版已处置受影响版本；攻击归因和长期影响仍按官方公告观察。",
  },
  {
    id: "HOT-INT-003",
    title: "Polyfill.io供应链攻击事件",
    shortTitle: "Polyfill.io投毒",
    jurisdictionDetail: "全球",
    date: "2024-06-28",
    topics: ["数据", "隐私", "个人信息", "网络安全", "开源与软件"],
    relation: "DIRECT",
    touchpoints: ["代码", "接口", "标准", "社区"],
    sources: [
      {
        label: "The Hacker News：Over 110,000 Websites Affected by Polyfill.io Supply Chain Attack",
        url: "https://thehackernews.com/2024/06/over-110000-websites-affected-by.html",
        publisher: "The Hacker News",
        publishedAt: "2024-06-28",
        kind: "新闻",
      },
      {
        label: "Qualys：Polyfill.io Supply Chain Attack",
        url: "https://blog.qualys.com/vulnerabilities-threat-research/2024/06/28/polyfill-io-supply-chain-attack",
        publisher: "Qualys",
        publishedAt: "2024-06-28",
        kind: "研究",
      },
    ],
    background:
      "Polyfill.io提供浏览器兼容脚本，许多网站通过第三方脚本地址加载。域名和CDN控制权变化后，安全研究者发现返回的脚本可能被篡改并注入恶意跳转或采集逻辑，影响大量站点。",
    dispute:
      "争议涉及域名、CDN和开源项目控制权分离、网站运营者的第三方脚本审查、用户访问数据被劫持的风险，以及原项目名称和社区信任如何被商业主体利用。",
    development:
      "安全公司、内容分发网络和研究者发布阻断、替换和排查建议，网站运营者被要求移除旧脚本或改为自托管。受影响站点数量依扫描口径不同，不能把“超过11万”理解为全部发生数据泄露。",
    legalAnalysis:
      "网站运营者对嵌入脚本和收集行为承担合规责任；第三方脚本可能构成受托处理或独立处理，取决于实际决定权。个人信息被劫持可能触发《个人信息保护法》和GDPR的安全与通知义务，也可能构成计算机犯罪、欺诈或商标不正当竞争。",
    openSource:
      "Polyfill.io事件说明了开源名称、域名、CDN与代码仓库并非同一控制对象。采用开源脚本时应锁定版本、自托管、校验完整性并制定替代方案；仅凭“开源”标签无法保证供应链可信。",
    topicAnalysis:
      "被注入脚本可读取页面内容、Cookie、设备信息和用户行为，形成个人信息与隐私风险。多数公开报告关注网站完整性，具体数据字段和泄露范围仍需站点自行取证。",
    socialImpact:
      "该事件推动网站安全从“是否使用开源库”转向“谁控制交付链”，成为第三方脚本、CDN和前端供应链治理的典型教材。",
    claims:
      "安全研究者要求移除或固定版本；网站运营者需评估脚本是否被篡改。",
    outcome:
      "多数站点已替换或阻断旧脚本，具体损害和法律责任依运营者取证。",
  },
  {
    id: "HOT-INT-004",
    title: "tj-actions/changed-files GitHub Action投毒事件",
    shortTitle: "tj-actions GitHub Action投毒",
    jurisdictionDetail: "全球",
    date: "2025-03-14",
    topics: ["数据", "个人信息", "网络安全", "开源与软件", "平台责任"],
    relation: "DIRECT",
    touchpoints: ["代码", "许可", "社区", "接口"],
    sources: [
      {
        label: "GitHub Security Advisory GHSA-mw4p-6x4p-x5m5",
        url: "https://github.com/tj-actions/changed-files/security/advisories/GHSA-mw4p-6x4p-x5m5",
        publisher: "GitHub",
        kind: "官方",
      },
      {
        label: "Snyk：Reconstructing the tj-actions/changed-files GitHub Actions Compromise",
        url: "https://snyk.io/blog/reconstructing-tj-actions-changed-files-github-actions-compromise/",
        publisher: "Snyk",
        kind: "研究",
      },
    ],
    background:
      "tj-actions/changed-files是GitHub Actions市场中的常用自动化组件，被许多开源和企业仓库用于判断变更文件。2025年3月，恶意提交和标签重写导致部分工作流运行攻击代码，可能暴露CI/CD环境中的令牌和密钥。",
    dispute:
      "争议涉及开源维护者账户安全、Action标签可变性、GitHub市场审核、下游仓库固定版本义务，以及CI/CD凭证被盗后企业和贡献者的责任。",
    development:
      "GitHub安全公告和Snyk分析披露攻击链，建议固定提交SHA、轮换密钥和审计工作流日志。部分仓库可能仅暴露短期令牌，不能直接推定源代码或个人数据已经泄露。",
    legalAnalysis:
      "企业应适用网络与数据安全义务、访问控制和事件通知；开源许可证和市场服务条款不能替代平台和下游的合理安全措施。若攻击者非法访问系统、窃取凭证或数据，可能承担计算机犯罪和侵权责任。维护者责任要看是否违反明确的安全承诺和可归责过失。",
    openSource:
      "Action以代码和标签形式分发，标签可被重写，因而“版本号相同”不等于内容相同。最佳实践是固定完整SHA、最小化令牌权限、隔离不可信工作流并建立软件物料清单。该案直接展示开源协作、平台市场和CI/CD安全的责任交叉。",
    topicAnalysis:
      "泄露的令牌可能访问私有仓库、构建密钥和发布渠道，进而威胁源代码和用户数据；个人信息风险取决于仓库和部署环境内容。应把凭证安全、数据安全和供应链完整性放在同一证据链。",
    socialImpact:
      "事件推动开发者重新审视GitHub Actions的可变标签和默认权限，也强化了开源市场平台对高风险组件的安全治理责任。",
    claims:
      "安全公告要求固定SHA和轮换密钥；下游组织应调查工作流日志。",
    outcome:
      "恶意版本被处置，具体暴露范围由各仓库审计结果决定。",
  },
  {
    id: "HOT-INT-005",
    title: "GitHub公开仓库凭据泄露规模事件",
    shortTitle: "公开仓库凭据泄露",
    jurisdictionDetail: "全球",
    date: "2024",
    topics: ["数据", "隐私", "个人信息", "网络安全", "开源与软件"],
    relation: "DIRECT",
    touchpoints: ["代码", "社区", "接口", "标准"],
    sources: [
      {
        label: "GitHub Blog：Next Evolution of GitHub Advanced Security",
        url: "https://github.blog/security/application-security/next-evolution-github-advanced-security/",
        publisher: "GitHub",
        kind: "官方",
      },
      {
        label: "GitGuardian：State of Secrets Sprawl Report",
        url: "https://www.gitguardian.com/state-of-secrets-sprawl-report-2024",
        publisher: "GitGuardian",
        kind: "研究",
      },
    ],
    background:
      "开源协作需要提交代码、配置和工作流，部分开发者在公开仓库中误提交访问令牌、数据库密码、私钥或云服务凭证。安全研究持续发现公开提交历史中的秘密信息，即使文件后来删除，历史仍可能保留。",
    dispute:
      "争议涉及代码托管平台的自动扫描和通知义务、仓库所有者删除和轮换责任、第三方抓取者使用泄露凭据的违法性，以及公开代码与企业数据保护之间的张力。",
    development:
      "GitHub持续扩展秘密扫描、推送保护和历史告警；GitGuardian等机构发布公开暴露统计和修复建议。具体凭据是否仍有效、是否被利用，需要权利人和平台逐一核验。",
    legalAnalysis:
      "泄露凭据可能触发网络与数据安全事件通知、个人信息泄露通知和合同违约。未经授权使用凭据访问系统可能构成计算机犯罪；平台在收到明确通知后是否及时处置会影响责任。开源许可证并不授权使用仓库中误放的秘密。",
    openSource:
      "开源仓库的公开历史是现代软件供应链的主要暴露面。技术治理包括提交前扫描、短期令牌、环境变量、密钥托管、推送保护和历史清理；法律治理则需要明确平台通知、仓库响应和第三方披露边界。",
    topicAnalysis:
      "API密钥和数据库凭证本身不是个人信息，但可打开包含用户数据的系统；日志、测试数据和配置还可能直接包含个人信息。事件应作为数据安全与隐私风险入口，而非单纯代码卫生问题。",
    socialImpact:
      "凭据泄露使秘密扫描成为开源平台的基础安全能力，也提醒企业把公开仓库和内部生产环境隔离，并定期轮换。",
    claims:
      "平台和安全研究者要求删除、轮换和启用扫描；仓库所有者对历史暴露承担责任。",
    outcome:
      "平台安全能力持续增强，具体泄露事件按仓库和凭证类型分别处置。",
  },
  {
    id: "HOT-INT-006",
    title: "Ultralytics PyPI包投毒事件",
    shortTitle: "Ultralytics PyPI投毒",
    jurisdictionDetail: "全球",
    date: "2024-12-11",
    topics: ["数据", "个人信息", "网络安全", "开源与软件", "平台责任"],
    relation: "DIRECT",
    touchpoints: ["代码", "模型", "社区", "接口"],
    sources: [
      {
        label: "PyPI Blog：Ultralytics Attack Analysis",
        url: "https://blog.pypi.org/posts/2024-12-11-ultralytics-attack-analysis/",
        publisher: "Python Package Index",
        publishedAt: "2024-12-11",
        kind: "官方",
      },
      {
        label: "Ultralytics Security",
        url: "https://github.com/ultralytics/ultralytics/security",
        publisher: "Ultralytics",
        kind: "官方",
      },
    ],
    background:
      "Ultralytics是常用的计算机视觉和YOLO工具包。2024年12月，PyPI上发布的包版本被发现包含恶意代码，攻击者利用包发布凭据注入后门，安装后可能读取环境信息并尝试进一步传播。",
    dispute:
      "争议涉及上游维护者的账户和发布安全、包仓库的审核与撤销机制、下游开发者的依赖锁定和虚拟环境隔离，以及恶意包读取的令牌、数据和用户隐私。",
    development:
      "PyPI安全团队发布攻击分析并移除受影响版本，Ultralytics开展凭证轮换和调查。公开材料确认供应链被破坏，但不能推定每个安装者都发生了数据泄露。",
    legalAnalysis:
      "恶意包安装可能触发计算机犯罪、合同和产品安全责任；若读取个人信息，还涉及数据保护与通知。企业应保存依赖清单、锁定哈希、隔离构建环境和审计凭证使用。开源许可证不构成恶意代码的免责条款。",
    openSource:
      "PyPI投毒直接进入开源包生态。法律责任分布在发布者、包仓库、镜像、依赖解析器和下游组织之间。技术治理要强调可信发布、双因素认证、短期令牌、哈希锁定和安装后行为监控。",
    topicAnalysis:
      "恶意代码可能读取环境变量、云令牌、浏览器数据和本地文件，个人信息风险取决于被感染机器。事件首先破坏数据和系统完整性，其次才可能触发隐私泄露。",
    socialImpact:
      "Ultralytics事件成为AI开源包和Python供应链治理的案例，推动研究团队将模型代码、权重下载和包发布安全纳入同一生命周期。",
    claims:
      "包仓库下架恶意版本；维护者要求用户升级和轮换凭证；下游应检查安装日志。",
    outcome:
      "恶意版本已移除，后续取证和个别损害依安装环境认定。",
  },
  {
    id: "HOT-INT-007",
    title: "Shai-Hulud npm供应链蠕虫事件",
    shortTitle: "Shai-Hulud npm蠕虫",
    jurisdictionDetail: "全球",
    date: "2025-09",
    topics: ["数据", "个人信息", "网络安全", "开源与软件", "平台责任"],
    relation: "DIRECT",
    touchpoints: ["代码", "社区", "接口", "许可"],
    sources: [
      {
        label: "Palo Alto Unit 42：npm Supply Chain Attack",
        url: "https://unit42.paloaltonetworks.com/npm-supply-chain-attack/",
        publisher: "Palo Alto Networks Unit 42",
        kind: "研究",
      },
      {
        label: "Microsoft Security：Shai-Hulud 2.0 Guidance",
        url: "https://www.microsoft.com/en-us/security/blog/2025/12/09/shai-hulud-2-0-guidance-for-detecting-investigating-and-defending-against-the-supply-chain-attack/",
        publisher: "Microsoft Security",
        publishedAt: "2025-12-09",
        kind: "官方",
      },
    ],
    background:
      "Shai-Hulud是针对npm生态的供应链蠕虫，恶意包通过窃取发布令牌、修改包内容和利用安装脚本传播。2025年出现多个波次，影响大量开发者项目和CI环境。",
    dispute:
      "争议涉及开源包发布账户、npm平台的撤销能力、企业安装脚本策略、凭证隔离和开发者通知，以及个人信息与源代码、API令牌被收集后的责任。",
    development:
      "安全厂商发布攻击链和检测规则，npm生态清理恶意包，企业开展令牌轮换和依赖审计。公开材料显示攻击者重点窃取云和开发凭证，具体受害人范围仍持续更新。",
    legalAnalysis:
      "恶意安装脚本可能构成非法获取计算机信息系统数据、破坏计算机信息系统或未授权访问；平台和发布者在收到通知后应采取合理措施。企业应依据数据安全与个人信息保护规则开展风险评估、日志保存和必要通知。",
    openSource:
      "npm的开放发布和广泛复用提高传播速度。防线包括禁止不可信生命周期脚本、锁定依赖、最小令牌权限、隔离构建环境和监测包发布异常。开源生态的协作便利与平台安全责任需要同时评价。",
    topicAnalysis:
      "泄露的环境变量和云凭证可能打开用户数据库；源代码、开发者账号和包元数据可能包含个人信息。隐私风险来自凭证跨越开发环境和生产环境。",
    socialImpact:
      "该事件强化了开发者对npm安装脚本、供应链蠕虫和凭证轮换的认识，也推动平台和企业在开源包接入前增加安全门槛。",
    claims:
      "安全厂商要求检测恶意包并轮换凭证；平台撤销受影响版本。",
    outcome:
      "恶意包和传播链持续处置，企业暴露范围依审计结果确定。",
  },
  {
    id: "HOT-INT-008",
    title: "Hugging Face恶意模型与不安全加载事件",
    shortTitle: "Hugging Face恶意模型",
    jurisdictionDetail: "全球",
    date: "2024",
    topics: ["数据", "个人信息", "算法与人工智能", "网络安全", "开源与软件"],
    relation: "DIRECT",
    touchpoints: ["模型", "代码", "许可", "社区"],
    sources: [
      {
        label: "JFrog：Data Scientists Targeted by Malicious Hugging Face ML Models",
        url: "https://jfrog.com/blog/data-scientists-targeted-by-malicious-hugging-face-ml-models-with-silent-backdoor/",
        publisher: "JFrog Security Research",
        kind: "研究",
      },
      {
        label: "安全内参：恶意Hugging Face模型风险",
        url: "https://www.secrss.com/articles/64126",
        publisher: "安全内参",
        kind: "研究",
      },
    ],
    background:
      "Hugging Face托管大量开源模型和数据集。安全研究发现，部分模型文件利用Python pickle等序列化格式在加载时执行代码，攻击者可借此在研究人员或企业环境中植入后门。",
    dispute:
      "争议涉及模型托管平台的扫描和下架义务、模型发布者的供应链责任、下游使用者的加载安全、开源许可证与安全保证，以及模型、数据和凭证之间的数据保护边界。",
    development:
      "研究者披露恶意模型和检测方法，平台加强模型安全扫描并推广SafeTensors等更安全的格式。公开材料确认恶意模型样本存在，不代表平台所有模型均不安全。",
    legalAnalysis:
      "恶意模型加载可能构成计算机犯罪和侵权；处理个人信息的企业还应履行数据安全和影响评估。平台是否承担责任取决于是否知道、是否有能力扫描以及收到通知后的措施。开源许可通常不承诺安全，但不得免除故意植入后门。",
    openSource:
      "模型权重是开放基础设施的一层，许可证解决再利用条件，不解决代码执行、数据来源和隐私风险。模型卡、文件格式、哈希、来源证明和沙箱加载是开源模型治理的必要环节。",
    topicAnalysis:
      "模型可能读取本地训练数据、环境变量和用户文件；模型训练数据也可能包含个人信息。安全事件首先是数据完整性与隐私泄露风险，再是生成内容的侵权风险。",
    socialImpact:
      "恶意模型事件提高了AI研究者对模型文件格式、沙箱和供应链扫描的重视，推动开放模型生态把便利下载与可信加载分开治理。",
    claims:
      "研究者要求移除恶意模型并使用安全格式；用户应隔离加载和审计本地环境。",
    outcome:
      "平台持续扫描和下架恶意模型；个别感染范围依下载与执行记录认定。",
  },
  {
    id: "HOT-INT-009",
    title: "DeepSeek开放权重模型遭意大利数据保护机构审查",
    shortTitle: "DeepSeek意大利审查",
    jurisdictionDetail: "意大利／欧盟",
    date: "2025-01-30",
    topics: ["数据", "个人信息", "隐私", "算法与人工智能", "数字行政"],
    relation: "ANALOGY",
    touchpoints: ["模型", "数据", "接口", "许可"],
    sources: [
      {
        label: "Garante：Intelligenza artificiale, DeepSeek",
        url: "https://privacy.it/2025/01/30/intelligenza-artificiale-deepseek/",
        publisher: "Garante per la protezione dei dati personali",
        publishedAt: "2025-01-30",
        kind: "官方",
      },
      {
        label: "AP：Italy blocks DeepSeek chatbot",
        url: "https://apnews.com/article/italy-blocks-deepseek-chatbot-artificial-intelligence-dc7e87835ed7a125b5e46614ddbd80d0",
        publisher: "Associated Press",
        publishedAt: "2025-01",
        kind: "新闻",
      },
    ],
    background:
      "DeepSeek发布开放权重模型并在多个国家提供聊天服务。2025年1月，意大利数据保护机构Garante对相关服务提出紧急信息请求并限制处理，关注个人数据收集、法律依据、透明度和数据流向。",
    dispute:
      "争议涉及开放权重是否意味着模型发布者不受GDPR约束、服务运营者与模型下载者是否承担不同责任、用户输入和训练数据的法律基础，以及向第三国传输数据的保障。",
    development:
      "Garante公开紧急决定，意大利应用分发受到限制，相关公司被要求说明数据处理。开放权重模型仍可被研究者和企业下载，监管措施主要针对面向用户的聊天服务及其数据控制行为。",
    legalAnalysis:
      "GDPR要求合法性基础、透明度、数据最小化、影响评估和跨境传输保障。模型权重公开不等于训练数据合法，也不等于下游部署者免除责任。下游企业在欧盟提供服务时，应独立判断控制者/处理者身份、训练来源、提示词留存、自动化决策和用户权利实现。",
    openSource:
      "DeepSeek是开放权重与闭源服务并存的案例。许可证可能允许模型下载和商业使用，但无法替代GDPR问责。开源模型治理应把权重、代码、训练数据声明、服务日志和第三方接口分开评估责任。",
    topicAnalysis:
      "提示词、账号和对话记录属于个人信息；训练数据可能包含隐私内容；模型输出可能泄露或错误关联可识别个人。数据安全与隐私风险同时存在，不能只看权重是否可下载。",
    socialImpact:
      "该事件成为开放权重模型与欧盟数据保护监管交汇的标志案例，影响各国应用商店、企业采购和跨境AI服务的合规设计。",
    claims:
      "监管机关要求说明数据处理并限制相关服务；模型提供者和服务运营者主张技术与地域责任边界。",
    outcome:
      "意大利监管处于持续审查状态，后续决定和跨境执行仍待官方材料。",
  },
  {
    id: "HOT-INT-010",
    title: "德国MG4车载系统开源许可证争议",
    shortTitle: "MG4开源许可争议",
    jurisdictionDetail: "德国／欧盟",
    date: "2025-08-19",
    topics: ["数据", "开源与软件", "知识产权", "消费者保护", "网络安全"],
    relation: "DIRECT",
    scope: "core",
    touchpoints: ["代码", "许可", "数据", "标准"],
    sources: [
      {
        label: "JUN Legal：对MG进口商提起开源许可诉讼",
        url:
          "https://www.jun.legal/news/pressemitteilung-klage-gegen-mg-importeur-wegen-verletzung-von-open-source-bedingungen-eingereicht",
        publisher: "JUN Legal GmbH",
        publishedAt: "2025-08-19",
        kind: "官方",
      },
      {
        label: "JUN Legal：MG4开源信息缺失的当前进展",
        url:
          "https://www.jun.legal/news/mg-4-electric-im-fokus-aktueller-stand-zu-fehlenden-foss-angaben",
        publisher: "JUN Legal GmbH",
        publishedAt: "2025-11-13",
        kind: "官方",
      },
      {
        label: "MG Motor Europe：MG4 Open Source Software Licenses",
        url:
          "https://cdn.mgmotor.eu/oss_license_attribution_latest/OSS_License_Notice_EH32_20260305.html",
        publisher: "MG Motor Europe",
        publishedAt: "2026-03-05",
        kind: "官方",
      },
      {
        label: "德国JUN律所MG4开源许可诉讼及出海合规启示",
        url: "https://mp.weixin.qq.com/s/K8NMnUSjDuRqw34EnxQHcg",
        publisher: "软件网络连法圈",
        publishedAt: "2026-09-01",
        kind: "研究",
      },
      {
        label: "ITMR Legal：MG4、开源许可与质量担保责任",
        url: "https://itmr-legal.de/blog/mg4-open-source-regress",
        publisher: "ITMR Legal",
        publishedAt: "2026-02-28",
        kind: "研究",
      },
    ],
    background:
      "JUN Legal于2025年8月19日公开称，其已围绕一辆承租的MG4 Electric向慕尼黑第一地方法院起诉德国进口商SAIC Motor Deutschland GmbH。该所主张，涉案车载软件大量使用Linux及其他开源组件，却未附必要的版权声明、许可证文本，亦未按相关许可提供源代码或有效的源代码获取方式。诉讼首先请求后续履行，即提供符合许可条件的同等车辆，或者补齐许可信息与源代码；若仍不能履行，才可能进一步主张减价、解除合同或损害赔偿。",
    dispute:
      "争议并非只问车辆能否行驶，而是车载信息娱乐及控制软件使用GPL、LGPL等组件后，是否及时、完整地履行了声明、许可证副本、源代码或书面要约义务。争点还延伸到已交付车辆如何处理、零部件供应商是否提供完整软件物料清单、不同开源许可证是否兼容，以及联网汽车补充开放软件安装信息时如何同时满足网络安全与型式认证要求。公开材料尚不足以证明法院已经认定MG4整车构成著作权侵权。",
    development:
      "JUN Legal在2025年11月13日的更新中称，针对进口商的后续履行之诉仍在慕尼黑第一地方法院进行。MG Motor Europe其后发布MG4开源软件许可清单，列明mbedTLS、FreeRTOS、OpenSSL、iproute2等组件及其许可证，并提供许可文本和源代码联系渠道。该披露可证明车辆包含相关开源组件，但不能单独解决披露是否及时、清单是否完整、源代码供给是否满足各许可证以及已售车辆如何补救等争议。",
    legalAnalysis:
      "德国法下，开源许可证通常被作为著作权许可条件处理；未遵守与授权范围相连的条件，可能导致许可终止，并使继续复制或分发失去权利基础。消费者法层面，缺失有效软件使用授权或违反数字要素约定，可能被讨论为权利瑕疵或物的瑕疵，首先产生后续履行请求，履行不能后再涉及减价、解除或赔偿。监管层面，UNECE R155/R156强调软件更新与网络安全，GPLv3的安装信息义务又要求保障用户修改和重装能力，制造商须通过隔离架构、签名机制、可替换组件和合规设计协调两者。上述均为争点框架；截至已核材料，尚无公开终局判决。",
    openSource:
      "本案是嵌入式汽车软件从许可证文本进入产品责任与消费者救济的典型样本。开源合规对象不只是仓库中的源代码，还包括实际装车二进制、SBOM、版权声明、许可证副本、对应源代码、源代码书面要约、构建与安装信息以及供应商传导义务。Linux内核适用GPLv2，其他组件可能分别采用GPL、LGPL、Apache、MIT等许可，必须逐组件核对版本、链接方式、修改事实、分发行为和许可证兼容性，不能以一份笼统声明替代。",
    topicAnalysis:
      "车载系统作为联网软件运行环境，可能处理车辆状态、设备标识、账号、位置、日志、诊断与OTA更新数据；具体字段、处理目的、保存期限和共享对象仍应以车型技术文档与隐私材料核验。源代码和更新控制又直接影响车主能否检查、修改和维护处理数据的设备。因此，本案可同时标为数据、个人信息与隐私相关，但核心直接争点仍是开源许可及消费者后续履行，不得把潜在数据处理写成已经查实的数据泄露。",
    socialImpact:
      "该事件把开源许可证违反从开发者之间的许可争议推进到汽车消费者质量担保、进口商责任、租赁资产和监管准入层面。若后续裁判支持该路径，可能推动汽车及嵌入式设备行业把SBOM、源代码要约和供应商开源担保纳入采购、OTA与召回流程。",
    claims:
      "JUN Legal请求德国进口商后续履行，包括交付许可合规的同等车辆，或提供完整许可信息及源代码；其公开材料还讨论减价、解除合同和监管投诉等后续路径。",
    outcome:
      "截至已核官方更新，慕尼黑第一地方法院的后续履行之诉仍在进行。公开材料未载明可核案号、实体裁判、型式认证撤销决定或终局责任认定。",
  },
];

const hotspotSeeds: HotspotSeed[] = hotspotSeedInputs.map((seed) => ({
  ...seed,
  jurisdiction: seed.id.startsWith("HOT-CN-") ? "中国大陆" : "域外",
}));

export const hotspotCases: CaseRecord[] = hotspotSeeds.map(buildHotspotCase);

function buildHotspotCase(seed: HotspotSeed): CaseRecord {
  const observation: HotspotObservation = {
    background: seed.background,
    dispute: seed.dispute,
    development: seed.development,
    legalAnalysis: seed.legalAnalysis,
    openSource: seed.openSource,
    topicAnalysis: seed.topicAnalysis,
    socialImpact: seed.socialImpact,
  };
  const source = seed.sources[0];
  const chain = {
    object:
      seed.relation === "DIRECT"
        ? "开源代码、模型、包或开放技术接口"
        : "开放技术基础设施与平台数据活动",
    behavior: seed.dispute,
    rule:
      seed.relation === "DIRECT"
        ? "同时核对开源许可、供应链安全、数据处理和下游主体责任"
        : "先确认数据与个人信息处理事实，再评价开源技术背景的安全和合规影响",
    holding: seed.outcome,
    courseMeaning: seed.openSource,
  };

  return {
    id: seed.id,
    title: seed.title,
    shortTitle: seed.shortTitle,
    recordKind: "hotspot",
    jurisdiction: seed.jurisdiction,
    jurisdictionDetail: seed.jurisdictionDetail,
    language: "中文",
    caseType: "事件",
    caseChannels: ["热点事件观察"],
    topics: seed.topics,
    court: "公开报道、监管信息与技术分析（非裁判程序）",
    decisionDate: seed.date,
    proceduralStage: "热点事件观察",
    sourceStatus: "两家独立来源交叉核验；事实、责任和结果以官方材料为限",
    sourceLabel: source.publisher ?? "公开来源",
    sources: seed.sources,
    sourceUrl: source.url,
    wordVersion: "案线案例库 2026.11 / 热点事件观察",
    officialLabel: "【热点事件】",
    labelBasis: "新闻报道、官方通报或安全研究，不等同于正式裁判",
    statusLabel: "尚未终局",
    officialPublishedAt: source.publishedAt,
    datasetTags: ["热点事件", "双来源核验", "开源相关", "非正式裁判"],
    completeness: "部分闭环",
    missingFields: ["正式裁判身份与终局责任认定"],
    impactEvidence:
      "事件已进入监管、行业安全公告、主流媒体报道或学术讨论，并影响后续产品治理或政策讨论。",
    openSourceRelation: seed.relation,
    openSourceScope: seed.scope ?? "infrastructure",
    openSourceBrief: seed.openSource,
    openSourceTouchpoints: seed.touchpoints,
    openSourceChain: chain,
    summary: `${seed.background}${seed.dispute}`,
    basicFacts: observation.background,
    roles: [
      {
        role: "事件相关方",
        party: "平台、开发者、监管机关或受影响用户",
        claim: seed.claims,
        grounds: [seed.background, seed.dispute],
      },
    ],
    issues: [
      seed.dispute,
      "开源技术背景、数据处理和法律责任如何分配到具体主体？",
    ],
    holding: seed.outcome,
    judgeReasoning: [
      observation.legalAnalysis,
      observation.topicAnalysis,
      observation.openSource,
    ],
    insight: {
      conclusion: seed.outcome,
      transferableMethod:
        "先区分已核事实、来源主张和分析推断，再按数据对象、开源技术链、责任主体和救济路径建立证据表。",
      openQuestion:
        "正式调查、监管决定或后续裁判能否补足责任主体、损害范围和终局结论？",
    },
    legalNorms: [],
    evidence: {
      nodes: [
        {
          id: "E1",
          title: "官方或主流来源",
          category: "书证",
          status: "采信",
          proves: "事件时间、公开事实和主要回应",
          finding: seed.development,
          citation: seed.sources.map((item) => item.label).join("；"),
          summary: "至少两家独立来源交叉核验；报道不等于司法认定。",
          x: 14,
          y: 24,
        },
        {
          id: "E2",
          title: "数据与个人信息风险",
          category: "电子数据",
          status: "争点",
          proves: "受影响的个人信息、数据或系统范围",
          finding: seed.topicAnalysis,
          citation: "官方通报与技术分析",
          summary: "未公开的损害范围明确标为待核。",
          x: 42,
          y: 18,
        },
        {
          id: "E3",
          title: "开源技术链",
          category: "书证",
          status: "部分采信",
          proves: "开源代码、模型、接口或社区治理的连接",
          finding: seed.openSource,
          citation: "项目文档、安全公告或来源报道",
          summary: "开源事实与分析推断分开记录。",
          x: 70,
          y: 28,
        },
      ],
      edges: [
        { from: "E1", to: "E2", label: "识别风险" },
        { from: "E2", to: "E3", label: "映射技术链" },
        { from: "E3", to: "E1", label: "回查来源" },
      ],
    },
    relations: {
      nodes: [
        {
          id: "R1",
          type: "主体",
          title: "事件主体",
          description: "平台、开发者、监管机关或受影响用户",
          x: 12,
          y: 14,
        },
        {
          id: "R2",
          type: "开源对象",
          title: "技术连接",
          description: seed.openSource,
          x: 42,
          y: 10,
        },
        {
          id: "R3",
          type: "争议焦点",
          title: "数据与责任",
          description: seed.dispute,
          x: 72,
          y: 18,
        },
        {
          id: "R4",
          type: "裁判结论",
          title: "当前进展",
          description: seed.outcome,
          x: 42,
          y: 48,
        },
      ],
      edges: [
        { from: "R1", to: "R2", label: "使用或影响" },
        { from: "R2", to: "R3", label: "形成风险" },
        { from: "R3", to: "R4", label: "阶段性结果" },
      ],
    },
    hotspotObservation: observation,
  };
}

