import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent as ReactKeyboardEvent } from "react";
import { animate, splitText, stagger } from "animejs";
import { ArrowUpRight, ExternalLink, RefreshCw } from "lucide-react";
import type { CaseRecord } from "../types";
import {
  OpenSourceScopeBadge,
  OpenSourceTouchpoints,
} from "./OpenSourceBadge";

interface HomeViewProps {
  showcaseRecords: CaseRecord[];
  selectedShowcaseId: string;
  onRefreshShowcase: () => void;
  onSelectShowcaseCase: (id: string) => void;
  onOpenCase: (id: string) => void;
}

interface ShowcaseDisplayState {
  current: CaseRecord;
  outgoing: CaseRecord | null;
  transition: number;
}

type ShowcaseSelectionSource = "pointer" | "keyboard";

export function HomeView({
  showcaseRecords,
  selectedShowcaseId,
  onRefreshShowcase,
  onSelectShowcaseCase,
  onOpenCase,
}: HomeViewProps) {
  const englishRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const instantSelectionRef = useRef(false);
  const selectedCase =
    showcaseRecords.find((record) => record.id === selectedShowcaseId) ??
    showcaseRecords[0];
  const selectedIndex = Math.max(
    0,
    showcaseRecords.findIndex((record) => record.id === selectedCase?.id),
  );
  const [displayState, setDisplayState] = useState<ShowcaseDisplayState | null>(
    () =>
      selectedCase
        ? { current: selectedCase, outgoing: null, transition: 0 }
        : null,
  );
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    const target = englishRef.current;
    if (!target) return;

    let played = false;
    try {
      played = window.sessionStorage.getItem("casethread-opening-played") === "1";
    } catch {
      played = false;
    }

    if (
      played ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const splitter = splitText(target, {
      chars: true,
      words: false,
      accessible: false,
    });
    const animation = animate(splitter.chars, {
      opacity: [0, 1],
      y: ["0.62em", 0],
      rotate: [5, 0],
      duration: 720,
      delay: stagger(36),
      ease: "out(3)",
      onComplete: () => {
        try {
          window.sessionStorage.setItem("casethread-opening-played", "1");
        } catch {
          // A blocked storage API only means the short entrance may replay.
        }
      },
    });

    return () => {
      animation.cancel();
      splitter.revert();
    };
  }, []);

  useEffect(() => {
    if (!selectedCase) {
      setDisplayState(null);
      return;
    }

    const instant =
      instantSelectionRef.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    instantSelectionRef.current = false;

    setDisplayState((current) => {
      if (!current) {
        return { current: selectedCase, outgoing: null, transition: 0 };
      }
      if (current.current.id === selectedCase.id) return current;
      return {
        current: selectedCase,
        outgoing: instant ? null : current.current,
        transition: current.transition + 1,
      };
    });
  }, [selectedCase]);

  useEffect(() => {
    const outgoingId = displayState?.outgoing?.id;
    if (!outgoingId) return;
    const timer = window.setTimeout(() => {
      setDisplayState((current) =>
        current?.outgoing?.id === outgoingId
          ? { ...current, outgoing: null }
          : current,
      );
    }, 260);
    return () => window.clearTimeout(timer);
  }, [displayState?.outgoing?.id, displayState?.transition]);

  function selectCase(id: string, source: ShowcaseSelectionSource) {
    if (id === selectedShowcaseId) return;
    instantSelectionRef.current = source === "keyboard";
    onSelectShowcaseCase(id);
  }

  function moveCaseTab(
    event: ReactKeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % showcaseRecords.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex =
        (index - 1 + showcaseRecords.length) % showcaseRecords.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = showcaseRecords.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextCase = showcaseRecords[nextIndex];
    if (!nextCase) return;
    instantSelectionRef.current = true;
    selectCase(nextCase.id, "keyboard");
    window.requestAnimationFrame(() => tabRefs.current[nextIndex]?.focus());
  }

  function refreshShowcaseCases() {
    instantSelectionRef.current = false;
    onRefreshShowcase();
    setRefreshCount((count) => count + 1);
  }

  const scopeClass = selectedCase
    ? `scope-${selectedCase.openSourceScope ?? "infrastructure"}`
    : "";

  return (
    <main className="home-view">
      <section className="home-hero" aria-labelledby="home-title">
        <div className="home-identity">
          <h1 id="home-title">
            <span className="home-name">案线</span>
            <span className="home-en" ref={englishRef} aria-hidden="true">
              CaseThread
            </span>
          </h1>
          <span className="home-thread" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
        </div>

        {selectedCase && displayState ? (
          <article className={`home-featured-card ${scopeClass}`}>
            <header className="home-featured-top">
              <span className="home-featured-code">{selectedCase.id}</span>
              <span className="home-featured-position">
                {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                {String(showcaseRecords.length).padStart(2, "0")}
              </span>
            </header>

            <div className="home-featured-panel">
              {displayState.outgoing ? (
                <FeaturedCaseContent
                  ariaHidden
                  className="is-outgoing"
                  record={displayState.outgoing}
                />
              ) : null}
              <FeaturedCaseContent
                className={displayState.outgoing ? "is-incoming" : "is-current"}
                headingId="home-featured-case-title"
                key={displayState.transition}
                panelLabelledBy={`home-case-tab-${selectedIndex}`}
                record={displayState.current}
              />
            </div>

            <footer className="home-featured-switcher">
              <div className="home-case-navigation liquid-glass">
                <div
                  aria-label="随机案例展示"
                  className="home-case-tablist"
                  role="tablist"
                >
                  {showcaseRecords.map((record, index) => {
                    const isSelected = record.id === selectedCase.id;
                    return (
                      <button
                        aria-controls="home-featured-case-panel"
                        aria-label={`查看案例 ${record.id}：${record.shortTitle}`}
                        aria-selected={isSelected}
                        className="home-case-tab"
                        id={`home-case-tab-${index}`}
                        key={record.id}
                        onClick={() => selectCase(record.id, "pointer")}
                        onKeyDown={(event) => moveCaseTab(event, index)}
                        ref={(node) => {
                          tabRefs.current[index] = node;
                        }}
                        role="tab"
                        tabIndex={isSelected ? 0 : -1}
                        title={record.shortTitle}
                        type="button"
                      >
                        {formatShowcaseCode(record.id)}
                      </button>
                    );
                  })}
                </div>
                <button
                  className="home-case-refresh"
                  onClick={refreshShowcaseCases}
                  type="button"
                >
                  <RefreshCw size={14} aria-hidden="true" />
                  换一组
                </button>
              </div>

              <div className="home-featured-actions">
                {selectedCase.sourceUrl ? (
                  <a
                    className="home-featured-source"
                    href={selectedCase.sourceUrl}
                    rel="noreferrer"
                    target="_blank"
                  >
                    原文案例
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                ) : null}
                <button
                  className="home-featured-open"
                  onClick={() => onOpenCase(selectedCase.id)}
                  type="button"
                >
                  阅读案例
                  <ArrowUpRight size={18} aria-hidden="true" />
                </button>
              </div>
            </footer>

            <span aria-live="polite" className="sr-only">
              {refreshCount
                ? `已换一组案例，当前展示 ${showcaseRecords.length} 个候选案例。`
                : ""}
            </span>
          </article>
        ) : null}
      </section>
    </main>
  );
}

function formatShowcaseCode(id: string): string {
  return id.replace(/^CAND-/, "") || id;
}

function FeaturedCaseContent({
  ariaHidden = false,
  className,
  headingId,
  panelLabelledBy,
  record,
}: {
  ariaHidden?: boolean;
  className: string;
  headingId?: string;
  panelLabelledBy?: string;
  record: CaseRecord;
}) {
  return (
    <div
      aria-hidden={ariaHidden || undefined}
      aria-labelledby={panelLabelledBy}
      className={`home-featured-content ${className}`}
      id={panelLabelledBy ? "home-featured-case-panel" : undefined}
      role={panelLabelledBy ? "tabpanel" : undefined}
      tabIndex={panelLabelledBy ? 0 : undefined}
    >
      <div className="home-featured-fields">
        {record.openSourceScope ? (
          <OpenSourceScopeBadge scope={record.openSourceScope} />
        ) : null}
        <OpenSourceTouchpoints touchpoints={record.openSourceTouchpoints} />
      </div>
      <h2 className="home-featured-title" id={headingId}>
        {record.shortTitle}
      </h2>
      <p className="home-featured-summary">
        {record.openSourceBrief ?? record.summary}
      </p>
      <div className="home-featured-meta">
        <span>{record.jurisdiction}</span>
        <span>{record.caseType}</span>
        <span>{record.decisionDate}</span>
      </div>
      <div className="home-featured-tags">
        {record.topics.slice(0, 3).map((topic) => (
          <span key={topic}>{topic}</span>
        ))}
      </div>
    </div>
  );
}
