import { useLayoutEffect, useRef } from "react";
import type { CSSProperties, MouseEvent } from "react";
import type { LucideIcon } from "lucide-react";

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
  icon: LucideIcon;
}

export type SegmentedControlVariant = "pill" | "underline";
export type SegmentInteractionSource = "pointer" | "keyboard";

interface SegmentedControlProps<T extends string> {
  label: string;
  value: T;
  options: readonly SegmentOption<T>[];
  onChange: (value: T, source: SegmentInteractionSource) => void;
  className?: string;
  variant?: SegmentedControlVariant;
  stretchScale?: number;
}

export function SegmentedControl<T extends string>({
  label,
  value,
  options,
  onChange,
  className = "",
  variant = "pill",
  stretchScale = 1.1,
}: SegmentedControlProps<T>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const previousValueRef = useRef(value);
  const activeIndex = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    const fill = fillRef.current;
    if (!root || !fill) return;

    const valueChanged = previousValueRef.current !== value;
    previousValueRef.current = value;

    if (root.dataset.motion === "instant") {
      let secondFrame = 0;
      const firstFrame = window.requestAnimationFrame(() => {
        secondFrame = window.requestAnimationFrame(() => {
          delete root.dataset.motion;
        });
      });
      return () => {
        window.cancelAnimationFrame(firstFrame);
        window.cancelAnimationFrame(secondFrame);
      };
    }

    if (!valueChanged) return;

    fill.getAnimations().forEach((animation) => animation.cancel());
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const animation = fill.animate(
      [
        {
          transform: "scaleX(1)",
          easing: "cubic-bezier(0.32, 0.72, 0, 1)",
        },
        {
          transform: `scaleX(${stretchScale})`,
          offset: 0.45,
          easing: "cubic-bezier(0.32, 0.72, 0, 1)",
        },
        { transform: "scaleX(1)" },
      ],
      {
        duration: 250,
      },
    );

    return () => animation.cancel();
  }, [stretchScale, value]);

  function selectSegment(
    nextValue: T,
    event: MouseEvent<HTMLButtonElement>,
  ) {
    if (nextValue === value) return;

    if (
      event.detail === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      rootRef.current?.setAttribute("data-motion", "instant");
    }
    onChange(nextValue, event.detail === 0 ? "keyboard" : "pointer");
  }

  return (
    <div
      className={`segmented-control segmented-control-${variant} ${className}`.trim()}
      ref={rootRef}
      role="group"
      aria-label={label}
      style={{ "--segment-count": options.length } as CSSProperties}
    >
      <span
        className="segmented-control-indicator"
        ref={indicatorRef}
        style={{
          transform: `translate3d(${activeIndex * 100}%, 0, 0)`,
        }}
        aria-hidden="true"
      >
        <span
          className="segmented-control-indicator-fill"
          ref={fillRef}
        />
      </span>
      {options.map((option) => {
        const Icon = option.icon;
        const selected = option.value === value;

        return (
          <button
            aria-pressed={selected}
            className="segment-option"
            key={option.value}
            onClick={(event) => selectSegment(option.value, event)}
            type="button"
          >
            <Icon size={15} aria-hidden="true" />
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
