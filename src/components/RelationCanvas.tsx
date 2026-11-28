import { useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { GitBranch, Info } from "lucide-react";
import type { CaseRecord, RelationNode } from "../types";
import { OpenSourceChainPanel } from "./OpenSourceChainPanel";

interface RelationCanvasProps {
  record: CaseRecord;
  animateConnectors?: boolean;
}

export function RelationCanvas({
  record,
  animateConnectors = true,
}: RelationCanvasProps) {
  const [selectedId, setSelectedId] = useState(
    record.relations.nodes[0]?.id ?? "",
  );
  const [instantSelection, setInstantSelection] = useState(false);
  const selected =
    record.relations.nodes.find((node) => node.id === selectedId) ??
    record.relations.nodes[0];

  if (!selected) {
    return (
      <div className="graph-empty">
        <Info size={22} aria-hidden="true" />
        <h2>主稿尚未录入法律关系节点</h2>
        <p>请在“法律关系字段”下补充主体、权利义务、争点与裁判结论。</p>
      </div>
    );
  }

  return (
    <div className="relation-layout">
      <OpenSourceChainPanel record={record} variant="graph" />
      <section
        className={`graph-stage relation-stage relation-${record.openSourceRelation.toLowerCase()}`}
        aria-label="法律关系图"
      >
        <div className="graph-stage-heading">
          <div>
            <h2>主体、争点与裁判结论</h2>
            <p>
              关系图只呈现来源材料与课程标注中明确的连接，不自动推断未载明事实。
            </p>
          </div>
          <span className="graph-hint">
            <GitBranch size={14} aria-hidden="true" />
            点击节点查看说明
          </span>
        </div>
        <div className="relation-canvas">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {record.relations.edges.map((edge) => {
              const from = record.relations.nodes.find((node) => node.id === edge.from);
              const to = record.relations.nodes.find((node) => node.id === edge.to);
              if (!from || !to) return null;
              return (
                <line
                  className={
                    animateConnectors
                      ? "relation-connector"
                      : "relation-connector is-instant"
                  }
                  key={`${edge.from}-${edge.to}`}
                  pathLength={1}
                  x1={from.x + 9}
                  y1={from.y + 8}
                  x2={to.x + 9}
                  y2={to.y}
                />
              );
            })}
          </svg>
          {record.relations.nodes.map((node) => (
            <RelationButton
              key={node.id}
              node={node}
              selected={selectedId === node.id}
              onSelect={(id, instant) => {
                setInstantSelection(instant);
                setSelectedId(id);
              }}
            />
          ))}
        </div>
        <div className="relation-legend">
          <span><i className="relation-swatch open-source" />开源对象</span>
          <span><i className="relation-swatch subject" />主体</span>
          <span><i className="relation-swatch duty" />权利义务</span>
          <span><i className="relation-swatch authority" />法律依据</span>
          <span><i className="relation-swatch dispute" />争议焦点</span>
          <span><i className="relation-swatch holding" />裁判结论</span>
        </div>
      </section>

      <aside className="relation-inspector" aria-label="关系节点说明">
        <div
          className="inspector-content"
          data-motion={instantSelection ? "instant" : undefined}
          key={selected.id}
        >
          <span className="relation-type">{selected.type}</span>
          <h2>{selected.title}</h2>
          <p>{selected.description}</p>
          <div className="relation-caveat">
            <Info size={16} aria-hidden="true" />
            <p>
              “开源对象”是研究入口。关系图与五段链用于组织问题，不构成新的诉讼证据或对法院立场的扩张解释。
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

function RelationButton({
  node,
  selected,
  onSelect,
}: {
  node: RelationNode;
  selected: boolean;
  onSelect: (id: string, instant: boolean) => void;
}) {
  const typeClass = {
    主体: "subject",
    权利义务: "duty",
    法律依据: "authority",
    争议焦点: "dispute",
    裁判结论: "holding",
    开源对象: "open-source",
  }[node.type];

  function handleClick(event: ReactMouseEvent<HTMLButtonElement>) {
    onSelect(
      node.id,
      event.detail === 0 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }

  return (
    <button
      className={`relation-node ${typeClass} ${selected ? "selected" : ""}`}
      style={{ left: `${node.x}%`, top: `${node.y}%` }}
      type="button"
      aria-pressed={selected}
      onClick={handleClick}
    >
      <span>{node.type}</span>
      <strong>{node.title}</strong>
    </button>
  );
}
