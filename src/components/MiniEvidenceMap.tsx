import type { CaseRecord } from "../types";

interface MiniEvidenceMapProps {
  record: CaseRecord;
  onOpen: () => void;
}

export function MiniEvidenceMap({ record, onOpen }: MiniEvidenceMapProps) {
  const nodes = record.evidence.nodes.slice(0, 4);
  const focus = truncateText(record.issues[0] ?? "尚未录入争议焦点", 30);
  const holding = truncateText(
    record.holding || "尚未录入裁判结论",
    58,
  );

  return (
    <div className="mini-map" aria-label={`${record.title} 的证据链缩略图`}>
      <div className="mini-map-head">
        <span>证据如何支持争议焦点</span>
        <span className="mini-map-code">{record.id}</span>
      </div>
      <div className="mini-map-canvas">
        <svg viewBox="0 0 600 310" aria-hidden="true">
          <path className="map-line draw-line" d="M78 94 C170 94 185 150 282 150" />
          <path className="map-line draw-line delay-1" d="M108 188 C178 188 204 168 282 160" />
          <path className="map-line draw-line delay-2" d="M346 150 C410 147 424 100 516 100" />
          <path className="map-line draw-line delay-3" d="M344 164 C408 184 432 220 516 220" />
          <circle className="line-joint" cx="292" cy="156" r="4" />
          <circle className="line-joint" cx="334" cy="156" r="4" />
        </svg>
        {nodes.map((node, index) => (
          <button
            className={`mini-node node-${index + 1}`}
            key={node.id}
            type="button"
            onClick={onOpen}
          >
            <span>{node.category}</span>
            <strong>{node.title}</strong>
            <em>{node.status}</em>
          </button>
        ))}
        <button className="focus-node" type="button" onClick={onOpen}>
          <span>争议焦点</span>
          <strong>{focus}</strong>
        </button>
        <button
          className="holding-node"
          type="button"
          onClick={onOpen}
          title={record.holding}
        >
          <span>裁判结论</span>
          <strong>{holding}</strong>
        </button>
      </div>
      <button className="text-action mini-map-action" type="button" onClick={onOpen}>
        打开案例研判
        <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}

function truncateText(value: string, maxLength: number): string {
  return value.length > maxLength
    ? `${value.slice(0, maxLength - 1)}…`
    : value;
}
