import { relationLabel, scopeLabel } from "../data/openSource";
import type {
  OpenSourceRelation,
  OpenSourceScope,
  OpenSourceTouchpoint,
} from "../types";

export function OpenSourceScopeBadge({
  scope,
  size = "regular",
}: {
  scope: OpenSourceScope;
  size?: "regular" | "large";
}) {
  return (
    <span
      className={`os-scope os-scope-${scope} ${
        size === "large" ? "is-large" : ""
      }`.trim()}
    >
      <span>OPEN</span>
      <strong>{scopeLabel(scope)}</strong>
    </span>
  );
}

export function OpenSourceRelationBadge({
  relation,
  size = "regular",
}: {
  relation: OpenSourceRelation;
  size?: "regular" | "large";
}) {
  return (
    <span
      className={`os-relation os-relation-${relation.toLowerCase()} ${
        size === "large" ? "is-large" : ""
      }`.trim()}
    >
      <span>{relation}</span>
      <strong>{relationLabel(relation)}</strong>
    </span>
  );
}

export function OpenSourceTouchpoints({
  touchpoints,
}: {
  touchpoints: OpenSourceTouchpoint[];
}) {
  return (
    <span className="os-touchpoints" aria-label="开源触点">
      {touchpoints.map((touchpoint) => (
        <span key={touchpoint}>{touchpoint}</span>
      ))}
    </span>
  );
}
