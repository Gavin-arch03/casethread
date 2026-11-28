import type { MouseEvent } from "react";
import type { LucideIcon } from "lucide-react";

export type FilterAccent =
  | "jurisdiction"
  | "language"
  | "procedure"
  | "topic"
  | "level"
  | "relation"
  | "scope"
  | "touchpoint";

interface FilterChipGroupProps<T extends string> {
  label: string;
  options: readonly T[];
  selected: readonly T[];
  onChange: (values: T[]) => void;
  accent: FilterAccent;
  icon: LucideIcon;
  multiple?: boolean;
  allLabel?: string;
  counts?: Partial<Record<T, number>>;
  getOptionLabel?: (option: T) => string;
  className?: string;
}

export function FilterChipGroup<T extends string>({
  label,
  options,
  selected,
  onChange,
  accent,
  icon: Icon,
  multiple = false,
  allLabel = "全部",
  counts,
  getOptionLabel = (option) => option,
  className = "",
}: FilterChipGroupProps<T>) {
  const allSelected = selected.length === 0;

  function commitChange(
    values: T[],
    event: MouseEvent<HTMLButtonElement>,
  ) {
    if (
      event.detail === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const group = event.currentTarget.closest<HTMLFieldSetElement>(
        ".filter-chip-group",
      );
      group?.setAttribute("data-motion", "instant");
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          delete group?.dataset.motion;
        });
      });
    }
    onChange(values);
  }

  return (
    <fieldset
      className={`filter-group filter-chip-group ${className}`.trim()}
      data-accent={accent}
    >
      <legend>
        <span className="filter-legend-title">
          <Icon size={13} aria-hidden="true" />
          {label}
        </span>
        {selected.length > 1 ? (
          <span className="filter-legend-count" aria-label={`已选 ${selected.length} 项`}>
            {selected.length}
          </span>
        ) : null}
      </legend>
      <div>
        <button
          aria-pressed={allSelected}
          className="filter-option"
          onClick={(event) => commitChange([], event)}
          type="button"
        >
          <span className="filter-option-label">{allLabel}</span>
        </button>
        {options.map((option) => {
          const isSelected = selected.includes(option);
          const count = counts?.[option];

          return (
            <button
              aria-pressed={isSelected}
              className="filter-option"
              key={option}
              onClick={(event) => {
                if (selected.includes(option)) {
                  commitChange(
                    selected.filter((item) => item !== option),
                    event,
                  );
                } else {
                  commitChange(
                    multiple ? [...selected, option] : [option],
                    event,
                  );
                }
              }}
              type="button"
            >
              <span className="filter-option-label">
                {getOptionLabel(option)}
              </span>
              {count !== undefined ? (
                <small className="filter-option-count">{count}</small>
              ) : null}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
