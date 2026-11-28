import {
  BookOpenCheck,
  Boxes,
  CircleDotDashed,
  Gavel,
  Scale,
} from "lucide-react";
import { openSourceScopeDescriptions } from "../data/openSource";
import type { CaseRecord, OpenSourceChain } from "../types";
import { OpenSourceScopeBadge } from "./OpenSourceBadge";

const chainStages: Array<{
  key: keyof OpenSourceChain;
  index: string;
  label: string;
  icon: typeof Boxes;
}> = [
  { key: "object", index: "01", label: "开放对象", icon: Boxes },
  { key: "behavior", index: "02", label: "利用行为", icon: CircleDotDashed },
  { key: "rule", index: "03", label: "判断规则", icon: Scale },
  { key: "holding", index: "04", label: "裁判 / 来源边界", icon: Gavel },
  { key: "courseMeaning", index: "05", label: "课程意义", icon: BookOpenCheck },
];

export function OpenSourceChainPanel({
  record,
  variant = "paper",
}: {
  record: CaseRecord;
  variant?: "paper" | "graph";
}) {
  return (
    <div className={`open-source-chain is-${variant}`}>
      <div className="open-source-chain-heading">
        <div>
          <span className="eyebrow">开源连接</span>
          <h2>五段连接链</h2>
        </div>
        {record.openSourceScope ? (
          <OpenSourceScopeBadge scope={record.openSourceScope} />
        ) : null}
      </div>
      <p className="open-source-chain-definition">
        {record.openSourceScope
          ? openSourceScopeDescriptions[record.openSourceScope]
          : ""}
      </p>
      <ol className="open-source-chain-stages">
        {chainStages.map((stage) => {
          const Icon = stage.icon;
          return (
            <li key={stage.key}>
              <span className="chain-stage-index">{stage.index}</span>
              <span className="chain-stage-label">
                <Icon size={14} aria-hidden="true" />
                {stage.label}
              </span>
              <p>{record.openSourceChain[stage.key]}</p>
            </li>
          );
        })}
      </ol>
      <p className="open-source-chain-caveat">
        这是研究者为课程建立的连接分析，不是诉讼中的证据认定；事实与裁判结论仍以来源材料载明范围为限。
      </p>
    </div>
  );
}
