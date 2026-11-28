import { useState } from "react";
import type { MouseEvent as ReactMouseEvent } from "react";
import { ArrowLeft, CheckCircle2, CircleAlert, ExternalLink } from "lucide-react";
import type { CaseRecord, EvidenceNode } from "../types";
import { OpenSourceChainPanel } from "./OpenSourceChainPanel";

interface EvidenceCanvasProps {
  record: CaseRecord;
  animateConnectors?: boolean;
}

export function EvidenceCanvas({
  record,
  animateConnectors = true,
}: EvidenceCanvasProps) {
  const [selectedId, setSelectedId] = useState(
    record.evidence.nodes[0]?.id ?? "",
  );
  const [instantSelection, setInstantSelection] = useState(false);
  const selected =
    record.evidence.nodes.find((node) => node.id === selectedId) ??
    record.evidence.nodes[0];

  if (!selected) {
    return (
      <div className="graph-empty">
        <CircleAlert size={22} aria-hidden="true" />
        <h2>主稿尚未录入可结构化的证据</h2>
        <p>
          请在“证据链字段”下补充编号、证明对象、法院态度和原文定位。
        </p>
      </div>
    );
  }

  return (
    <div className="evidence-layout">
      <OpenSourceChainPanel record={record} variant="graph" />
      <section
        className={`graph-stage evidence-stage relation-${record.openSourceRelation.toLowerCase()}`}
        aria-label="证据链画布"
      >
        <div className="graph-stage-heading">
          <div>
            <h2>证据材料与证明对象</h2>
            <p>
              点击节点查看案件来源、开源触点和研究者分析；材料等级不替代法院证据认定。
            </p>
          </div>
          <span className="graph-hint">
            <ArrowLeft size={14} aria-hidden="true" />
            从对象到边界
          </span>
        </div>
        <div className="evidence-canvas">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {record.evidence.edges.map((edge) => {
              const from = record.evidence.nodes.find((node) => node.id === edge.from);
              const to = record.evidence.nodes.find((node) => node.id === edge.to);
              if (!from || !to) return null;
              return (
                <line
                  className={
                    animateConnectors
                      ? "evidence-connector"
                      : "evidence-connector is-instant"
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
          {record.evidence.nodes.map((node) => (
            <EvidenceButton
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
        <div className="evidence-legend">
          <span><i className="legend-dot accepted" />法院采信</span>
          <span><i className="legend-dot partial" />部分采信</span>
          <span><i className="legend-dot rejected" />未采信</span>
          <span><i className="legend-dot disputed" />研究分析节点</span>
        </div>
      </section>

      <aside className="evidence-inspector" aria-label="证据详情">
        <div
          className="inspector-content"
          data-motion={instantSelection ? "instant" : undefined}
          key={selected.id}
        >
          <div className="inspector-heading">
            <span>证据详情</span>
            <Status status={selected.status} />
          </div>
          <h2>{selected.title}</h2>
          <dl className="inspector-facts">
            <div>
              <dt>证据类型</dt>
              <dd>{selected.category}</dd>
            </div>
            <div>
              <dt>证明对象</dt>
              <dd>{selected.proves}</dd>
            </div>
            <div>
              <dt>材料 / 研究态度</dt>
              <dd>{selected.finding}</dd>
            </div>
            <div>
              <dt>来源定位</dt>
              <dd>{selected.citation}</dd>
            </div>
          </dl>
          <div className="inspector-note">
            <span>研究摘要</span>
            <p>{selected.summary}</p>
          </div>
          <div className="source-link source-link-static">
            <ExternalLink size={15} aria-hidden="true" />
            来源定位：{selected.citation}
          </div>
          <p className="graph-method-caveat">
            “开源连接链”是课程分析结构，不是诉讼证据，也不新增来源材料没有载明的案件事实。
          </p>
        </div>
      </aside>
    </div>
  );
}

function EvidenceButton({
  node,
  selected,
  onSelect,
}: {
  node: EvidenceNode;
  selected: boolean;
  onSelect: (id: string, instant: boolean) => void;
}) {
  function handleClick(event: ReactMouseEvent<HTMLButtonElement>) {
    onSelect(
      node.id,
      event.detail === 0 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    );
  }

  return (
    <button
      className={`evidence-node status-${node.status} ${selected ? "selected" : ""}`}
      style={{ left: `${node.x}%`, top: `${node.y}%` }}
      onClick={handleClick}
      type="button"
      aria-pressed={selected}
    >
      <span>{node.category}</span>
      <strong>{node.title}</strong>
      <small>{node.status}</small>
    </button>
  );
}

function Status({ status }: { status: EvidenceNode["status"] }) {
  if (status === "采信" || status === "部分采信") {
    return (
      <span className="inspector-status accepted">
        <CheckCircle2 size={14} aria-hidden="true" />
        {status}
      </span>
    );
  }

  return (
    <span className="inspector-status disputed">
      <CircleAlert size={14} aria-hidden="true" />
      {status}
    </span>
  );
}
