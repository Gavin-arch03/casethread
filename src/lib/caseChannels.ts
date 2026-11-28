import type { CaseChannel, CaseRecord } from "../types";

export type CaseChannelFilter = CaseChannel | "全部";

export const caseChannelOptions = [
  { value: "全部", label: "全部" },
  { value: "司法", label: "司法" },
  { value: "行政", label: "行政" },
  { value: "仲裁", label: "仲裁" },
  { value: "热点事件观察", label: "热点事件观察" },
] as const satisfies ReadonlyArray<{
  value: CaseChannelFilter;
  label: string;
}>;

export const caseChannelDocumentLabels: Record<CaseChannel, string> = {
  司法: "司法·判决",
  行政: "行政·处理决定",
  仲裁: "仲裁·裁决",
  热点事件观察: "热点事件观察",
};

export function getCaseChannels(
  record: Pick<CaseRecord, "caseChannels">,
): CaseChannel[] {
  const channels = [...new Set(record.caseChannels ?? [])];
  return channels.length > 0 ? channels : ["司法"];
}
