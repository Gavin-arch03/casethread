import type { CaseRecord, CaseRole } from "../types";

type BasicFactInput = Pick<
  CaseRecord,
  | "summary"
  | "roles"
  | "court"
  | "decisionDate"
  | "proceduralStage"
  | "citation"
  | "issues"
  | "holding"
  | "sourceLabel"
  | "sourceStatus"
>;

const minimumLength = 260;
const maximumLength = 340;

const genericRoleText = [
  /^围绕/iu,
  /^请求驳回(?:原告|申请人|上诉人|黄某欢|原判|被诉处理)/iu,
  /提出请求或指控/iu,
  /提出抗辩、说明或其他程序性回应/iu,
  /^对指控事实、罪名、证据和量刑发表意见/iu,
  /^案件公开文本未显示独立(?:民事)?抗辩内容/iu,
  /^具体(?:请求|辩护|答辩).+来源文本为准/iu,
  /^争点涉及[：:]/iu,
];

const placeholderParties = new Set([
  "案件当事人",
  "其他程序参与人及裁判机关",
]);

export function buildBasicFacts(record: BasicFactInput): string {
  const cardOnly = /检索卡已载明|正文暂未载入/iu.test(record.sourceStatus);
  const pieces = [
    compact(record.summary, 205),
    roleContext(record.roles),
    proceduralContext(record),
    issuesContext(record.issues),
    cardOnly
      ? "现有检索卡未载明完整基本事实、证据采信与裁判理由；本页不以页外材料补写。"
      : outcomeContext(record.holding),
    sourceContext(record),
  ];

  let text = "";
  for (const piece of pieces) {
    const sentence = normalize(piece);
    if (!sentence || text.includes(sentence)) continue;
    const addition = ensureSentenceEnd(sentence);
    if (`${text}${addition}`.length > maximumLength && text.length >= minimumLength) {
      break;
    }
    if (`${text}${addition}`.length > maximumLength) {
      text += compact(sentence, maximumLength - text.length - 1);
      break;
    }
    text += addition;
  }

  if (text.length < minimumLength) {
    text += ` 该案现载于${record.sourceLabel ?? "公开案例来源"}，本案事实以来源页所载内容为限。`;
  }

  return fitLength(text, maximumLength);
}

function roleContext(roles: CaseRole[]): string {
  const claims = roles
    .map((role) => {
      const party = normalize(role.party);
      const claim = normalize(role.claim).replace(/[。；]+$/u, "");
      const isGeneric = genericRoleText.some((pattern) => pattern.test(claim));
      if (
        placeholderParties.has(party) ||
        claim.length < 10 ||
        claim.length > 90 ||
        isGeneric ||
        textAlreadyNamesRole(claim)
      ) {
        return "";
      }
      return `${party}${claim}`;
    })
    .filter(Boolean)
    .slice(0, 2);

  return claims.length ? `程序材料显示，${claims.join("；")}` : "";
}

function proceduralContext(record: BasicFactInput): string {
  const date = formatDate(record.decisionDate);
  const citation = record.citation ? `，案号为${record.citation}` : "";
  const dateText = date ? `，裁判日期为${date}` : "";
  return `案件由${record.court}审理，程序阶段为${record.proceduralStage}${citation}${dateText}`;
}

function issuesContext(issues: string[]): string {
  const items = issues
    .map((issue) => normalize(issue).replace(/[。；？]+$/u, ""))
    .filter(Boolean)
    .slice(0, 2);
  return items.length ? `案情所对应的程序争点包括：${items.join("；")}` : "";
}

function outcomeContext(holding: string): string {
  const outcome = firstSentence(holding);
  if (
    !outcome ||
    /正文暂未载入|不作推断/iu.test(outcome) ||
    /^(?:无|暂无)/u.test(outcome)
  ) {
    return "";
  }
  return `裁判结果显示，${outcome}`;
}

function sourceContext(record: BasicFactInput): string {
  const label = record.sourceLabel ?? "现有公开材料";
  return `上述案情依据${label}整理，具体表述以来源原文为准`;
}

function textAlreadyNamesRole(text: string): boolean {
  return /^(?:本院|法院|检察机关|公益诉讼起诉人|原告|被告|上诉人|申请人|被告人)/u.test(
    text,
  );
}

function normalize(value: string): string {
  return value.replace(/\s+/gu, " ").trim();
}

function ensureSentenceEnd(value: string): string {
  return /[。！？…]$/u.test(value) ? value : `${value}。`;
}

function firstSentence(value: string): string {
  const normalized = normalize(value);
  const match = normalized.match(/^.+?[。！？](?:\s|$)/u);
  return normalize(match?.[0] ?? normalized);
}

function compact(value: string, maxLength: number): string {
  const normalized = normalize(value);
  if (normalized.length <= maxLength) return normalized;

  const candidate = normalized.slice(0, Math.max(0, maxLength - 1));
  const boundary = Math.max(
    candidate.lastIndexOf("。"),
    candidate.lastIndexOf("；"),
    candidate.lastIndexOf("，"),
  );
  return `${candidate.slice(0, boundary > maxLength * 0.55 ? boundary : -1).trim()}…`;
}

function fitLength(value: string, maxLength: number): string {
  const normalized = normalize(value);
  if (normalized.length <= maxLength) return normalized;

  const candidate = normalized.slice(0, maxLength - 1);
  const boundary = Math.max(
    candidate.lastIndexOf("。"),
    candidate.lastIndexOf("；"),
  );
  return boundary >= minimumLength
    ? candidate.slice(0, boundary + 1)
    : `${candidate.trim()}…`;
}

function formatDate(value: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/u.exec(value);
  if (!match) return value;
  return `${match[1]}年${Number(match[2])}月${Number(match[3])}日`;
}
