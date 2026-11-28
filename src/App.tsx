import { useEffect, useState } from "react";
import { flushSync } from "react-dom";
import { CaseDetailView } from "./components/CaseDetailView";
import type { DetailMode } from "./components/CaseDetailView";
import { CaseLibraryView } from "./components/CaseLibraryView";
import {
  applyRetainedCasePortfolio,
  curatedCases,
  curatedLaws,
  curatedLawThemes,
} from "./data/curatedCases";
import { HomeView } from "./components/HomeView";
import { LawDetailView } from "./components/LawDetailView";
import { LawLibraryView } from "./components/LawLibraryView";
import { MethodView } from "./components/MethodView";
import { TopBar } from "./components/TopBar";
import {
  createCaseShowcase,
  reconcileCaseShowcase,
} from "./lib/caseShowcase";
import {
  loadImportedSnapshot,
  saveImportedSnapshot,
  type ImportedSnapshot,
} from "./lib/docxImport";
import { normalizeOpenSourceCases } from "./data/openSource";

type Route =
  | { name: "home" }
  | { name: "library"; query: string }
  | { name: "case"; id: string; mode: DetailMode }
  | { name: "laws"; query: string }
  | { name: "law"; id: string }
  | { name: "method" };

function parseRouteHash(hashValue: string): Route {
  const hash = hashValue || "#/";
  const [path, queryString = ""] = hash.replace(/^#/, "").split("?");
  const segments = path.split("/").filter(Boolean);

  if (segments[0] === "library") {
    const params = new URLSearchParams(queryString);
    return { name: "library", query: params.get("q") ?? "" };
  }

  if (segments[0] === "case" && segments[1]) {
    const params = new URLSearchParams(queryString);
    const requestedMode = params.get("mode");
    const mode: DetailMode =
      requestedMode === "evidence" ||
      requestedMode === "relations" ||
      requestedMode === "provisions"
        ? requestedMode
        : "reading";
    return { name: "case", id: decodeURIComponent(segments[1]), mode };
  }

  if (segments[0] === "laws") {
    const params = new URLSearchParams(queryString);
    return { name: "laws", query: params.get("q") ?? "" };
  }

  if (segments[0] === "law" && segments[1]) {
    return { name: "law", id: decodeURIComponent(segments[1]) };
  }

  if (segments[0] === "method") {
    return { name: "method" };
  }

  return { name: "home" };
}

function parseRoute(): Route {
  return parseRouteHash(window.location.hash);
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => unknown;
};

export default function App() {
  const supportsViewTransitions =
    typeof (document as ViewTransitionDocument).startViewTransition ===
    "function";
  const [route, setRoute] = useState<Route>(parseRoute);
  const [snapshot, setSnapshot] = useState<ImportedSnapshot | null>(() =>
    loadImportedSnapshot(),
  );
  const snapshotRecords =
    snapshot && snapshot.records.length >= 100
      ? normalizeOpenSourceCases(snapshot.records)
      : [];
  const snapshotFormal =
    snapshotRecords.length >= 100
      ? applyRetainedCasePortfolio(snapshotRecords)
      : [];
  const snapshotHotspots = snapshotRecords.filter((record) =>
    record.caseChannels?.includes("热点事件观察"),
  );
  const curatedHotspots = curatedCases.filter((record) =>
    record.caseChannels?.includes("热点事件观察"),
  );
  const records =
    snapshotFormal.length >= 100
      ? [
          ...snapshotFormal,
          ...(snapshotHotspots.length ? snapshotHotspots : curatedHotspots),
        ]
      : curatedCases;
  const laws = snapshot?.laws.length ? snapshot.laws : curatedLaws;
  const [showcaseState, setShowcaseState] = useState(() =>
    createCaseShowcase(records),
  );
  const showcase = reconcileCaseShowcase(showcaseState, records);
  const showcaseById = new Map(records.map((record) => [record.id, record]));
  const showcaseRecords = showcase.caseIds.flatMap((id) => {
    const record = showcaseById.get(id);
    return record ? [record] : [];
  });
  function handleImported(nextSnapshot: ImportedSnapshot) {
    saveImportedSnapshot(nextSnapshot);
    setSnapshot(nextSnapshot);
    navigate("/library");
  }

  function selectShowcaseCase(id: string) {
    setShowcaseState((current) => {
      const next = reconcileCaseShowcase(current, records);
      return next.caseIds.includes(id) ? { ...next, selectedId: id } : next;
    });
  }

  function refreshShowcase() {
    setShowcaseState((current) => {
      const next = reconcileCaseShowcase(current, records);
      return createCaseShowcase(records, next.caseIds);
    });
  }

  function navigate(path: string) {
    const normalizedPath = path.startsWith("/") ? path : `/${path}`;
    const nextHash = `#${normalizedPath}`;
    if (window.location.hash === nextHash) return;

    const commitNavigation = () => {
      window.history.pushState(null, "", nextHash);
      flushSync(() => {
        setRoute(parseRouteHash(nextHash));
      });
      window.scrollTo({ top: 0, behavior: "auto" });
    };

    const transitionDocument = document as ViewTransitionDocument;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (transitionDocument.startViewTransition && !reducedMotion) {
      transitionDocument.startViewTransition(commitNavigation);
      return;
    }

    commitNavigation();
  }

  useEffect(() => {
    document.documentElement.dataset.pageTransition = supportsViewTransitions
      ? "view"
      : "fallback";
  }, [supportsViewTransitions]);

  useEffect(() => {
    function syncRoute() {
      setRoute(parseRoute());
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    function interceptRouteLinks(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>('a[href^="#/"]')
          : null;
      const path = target?.getAttribute("href")?.slice(1);

      if (
        !target ||
        !path ||
        target.target === "_blank" ||
        target.hasAttribute("download")
      ) {
        return;
      }

      event.preventDefault();
      navigate(path);
    }

    window.addEventListener("hashchange", syncRoute);
    window.addEventListener("popstate", syncRoute);
    document.addEventListener("click", interceptRouteLinks, true);
    return () => {
      window.removeEventListener("hashchange", syncRoute);
      window.removeEventListener("popstate", syncRoute);
      document.removeEventListener("click", interceptRouteLinks, true);
    };
  }, []);

  const active =
    route.name === "home"
      ? "home"
      : route.name === "method"
        ? "method"
        : route.name === "laws" || route.name === "law"
          ? "laws"
          : "library";

  return (
    <div className="app-shell">
      <TopBar
        active={active}
        caseCount={records.length}
      />
      <div
        className="page-enter app-page"
        key={route.name === "case" ? `${route.id}-${route.mode}` : route.name}
      >
        {route.name === "home" && (
          <HomeView
            onRefreshShowcase={refreshShowcase}
            onSelectShowcaseCase={selectShowcaseCase}
            onOpenCase={(id) => navigate(`/case/${id}`)}
            selectedShowcaseId={showcase.selectedId}
            showcaseRecords={showcaseRecords}
          />
        )}
        {route.name === "library" && (
          <CaseLibraryView
            records={records}
            initialQuery={route.query}
            sourceMode={snapshot ? "imported" : "curated"}
            onOpenCase={(id) => navigate(`/case/${id}`)}
          />
        )}
        {route.name === "laws" && (
          <LawLibraryView
            laws={laws}
            themes={curatedLawThemes}
            records={records}
            initialQuery={route.query}
            onOpenLaw={(id) => navigate(`/law/${encodeURIComponent(id)}`)}
          />
        )}
        {route.name === "law" &&
          (() => {
            const law = laws.find((item) => item.id === route.id);
            if (!law) {
              return (
                <main className="not-found">
                  <h1>没有找到这条法律规范</h1>
                  <p>规范编号可能已变更，或该条目尚未导入。</p>
                  <a className="primary-button" href="#/laws">
                    返回法律规范库
                  </a>
                </main>
              );
            }
            return (
              <LawDetailView
                law={law}
                themeLaws={laws.filter(
                  (item) => item.themeId === law.themeId,
                )}
                records={records}
                onBack={() => navigate("/laws")}
                onOpenLaw={(id) =>
                  navigate(`/law/${encodeURIComponent(id)}`)
                }
                onOpenCase={(id) =>
                  navigate(`/case/${encodeURIComponent(id)}?mode=provisions`)
                }
              />
            );
          })()}
        {route.name === "method" && (
          <MethodView snapshot={snapshot} onImported={handleImported} />
        )}
        {route.name === "case" &&
          (() => {
            const record = records.find((item) => item.id === route.id);
            if (!record) {
              return (
                <main className="not-found">
                  <h1>没有找到这个案例</h1>
                  <p>案例链接可能已变更，或该条目尚未导入。</p>
                  <a className="primary-button" href="#/library">
                    返回案例库
                  </a>
                </main>
              );
            }
            return (
              <CaseDetailView
                laws={laws}
                initialMode={route.mode}
                record={record}
                onBack={() => navigate("/library")}
              />
            );
          })()}
      </div>
      <footer className="site-footer">
        <span>案线 CaseThread</span>
        <span>
          {records.length} 条记录 · {laws.length} 条规范
        </span>
        <span>
          {snapshot
            ? `本机快照 · ${formatSnapshotTime(snapshot.importedAt)}`
            : "内置案例集"}
        </span>
      </footer>
    </div>
  );
}

function formatSnapshotTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "时间未知";
  return new Intl.DateTimeFormat("zh-CN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}
