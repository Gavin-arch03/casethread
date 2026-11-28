import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { ChevronDown } from "lucide-react";

export interface ReadingSection {
  id: string;
  index: string;
  label: string;
}

interface ReadingMapProps {
  sections: readonly ReadingSection[];
}

export function ReadingMap({ sections }: ReadingMapProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? "");
  const mobileDetailsRef = useRef<HTMLDetailsElement>(null);
  const activeIndex = Math.max(
    0,
    sections.findIndex((section) => section.id === activeId),
  );
  const activeSection = sections[activeIndex] ?? sections[0];

  useEffect(() => {
    const targets = sections
      .map((section) => document.getElementById(section.id))
      .filter((target): target is HTMLElement => Boolean(target));
    if (!targets.length || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (left, right) =>
              Math.abs(left.boundingClientRect.top) -
              Math.abs(right.boundingClientRect.top),
          );
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-170px 0px -50% 0px",
        threshold: 0,
      },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [sections]);

  function navigateTo(id: string, event: MouseEvent<HTMLButtonElement>) {
    setActiveId(id);
    if (
      event.detail === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      const map = event.currentTarget.closest<HTMLElement>(".reading-map");
      if (map) {
        map.dataset.motion = "instant";
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            delete map.dataset.motion;
          });
        });
      }
    }
    const target = document.getElementById(id);
    if (!target) return;

    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    target.scrollIntoView({ block: "start", behavior: "auto" });
    root.style.scrollBehavior = previousBehavior;
    mobileDetailsRef.current?.removeAttribute("open");
  }

  function renderLinks(className: string) {
    return (
      <div className={className}>
        {sections.map((section) => {
          const active = section.id === activeId;
          return (
            <button
              className={active ? "active" : ""}
              key={section.id}
              onClick={(event) => navigateTo(section.id, event)}
              type="button"
              aria-current={active ? "location" : undefined}
            >
              <small>{section.index}</small>
              <span>{section.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  function markKeyboardToggle(event: MouseEvent<HTMLElement>) {
    if (event.detail !== 0 || !mobileDetailsRef.current) return;
    mobileDetailsRef.current.dataset.motion = "instant";
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        delete mobileDetailsRef.current?.dataset.motion;
      });
    });
  }

  return (
    <nav className="reading-map" aria-label="案例章节导航">
      <div className="reading-map-heading">
        <strong>阅读地图</strong>
        <span>
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(sections.length).padStart(2, "0")}
        </span>
      </div>

      {renderLinks("reading-map-list")}

      <details className="reading-map-mobile" ref={mobileDetailsRef}>
        <summary onClick={markKeyboardToggle}>
          <span>{activeSection?.label ?? "阅读目录"}</span>
          <small>
            {activeSection?.index ?? "01"} /{" "}
            {String(sections.length).padStart(2, "0")}
            <ChevronDown size={16} aria-hidden="true" />
          </small>
        </summary>
        {renderLinks("reading-map-mobile-list")}
      </details>
    </nav>
  );
}
