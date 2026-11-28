import { useDeferredValue, useMemo, useState } from "react";
import {
  ArrowUpRight,
  BookMarked,
  BookOpen,
  Globe2,
  Layers3,
  Scale,
  Search,
  SlidersHorizontal,
  Tags,
} from "lucide-react";
import { FilterChipGroup } from "./FilterChipGroup";
import { MobileFilterSheet } from "./MobileFilterSheet";
import {
  SegmentedControl,
  type SegmentOption,
} from "./SegmentedControl";
import type {
  CaseRecord,
  Jurisdiction,
  LawLevel,
  LawRecord,
  LawTheme,
  LawThemeId,
  Topic,
} from "../types";

type ViewMode = "theme" | "document";
type ThemeFilter = "all" | LawThemeId;
const jurisdictionOptions = [
  "中国大陆",
  "域外",
] as const satisfies readonly Jurisdiction[];
const viewModeOptions: readonly SegmentOption<ViewMode>[] = [
  { value: "theme", label: "按问题主题", icon: Layers3 },
  { value: "document", label: "按法律文件", icon: BookOpen },
];

interface LawLibraryViewProps {
  laws: LawRecord[];
  themes: LawTheme[];
  records: CaseRecord[];
  initialQuery: string;
  onOpenLaw: (id: string) => void;
}

export function LawLibraryView({
  laws,
  themes,
  records,
  initialQuery,
  onOpenLaw,
}: LawLibraryViewProps) {
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query.trim().toLocaleLowerCase("zh-CN"));
  const [jurisdictions, setJurisdictions] = useState<Jurisdiction[]>([]);
  const [levels, setLevels] = useState<LawLevel[]>([]);
  const [selectedTopics, setSelectedTopics] = useState<Topic[]>([]);
  const [viewMode, setViewMode] = useState<ViewMode>("theme");
  const [activeTheme, setActiveTheme] = useState<ThemeFilter>("all");

  const levelOptions = useMemo(
    () => Array.from(new Set(laws.map((law) => law.level))),
    [laws],
  );
  const topicOptions = useMemo(
    () => Array.from(new Set(laws.flatMap((law) => law.topics))),
    [laws],
  );
  const themeCounts = useMemo(() => {
    const counts: Partial<Record<LawThemeId, number>> = {};
    themes.forEach((theme) => {
      counts[theme.id] = laws.filter((law) => law.themeId === theme.id).length;
    });
    return counts;
  }, [laws, themes]);
  const activeFilterCount =
    jurisdictions.length +
    levels.length +
    selectedTopics.length +
    (activeTheme === "all" ? 0 : 1) +
    (query.trim() ? 1 : 0);

  const relatedCases = useMemo(() => {
    const map = new Map<string, CaseRecord[]>();
    records.forEach((record) => {
      record.legalNorms.forEach((application) => {
        const current = map.get(application.lawId) ?? [];
        current.push(record);
        map.set(application.lawId, current);
      });
    });
    return map;
  }, [records]);

  const 中国法Count = laws.filter(
    (law) => law.jurisdiction === "中国大陆",
  ).length;
  const 域外法Count = laws.length - 中国法Count;

  const filteredLaws = useMemo(() => {
    return laws
      .filter((law) => {
        const related = relatedCases.get(law.id) ?? [];
        const searchText = [
          law.id,
          law.title,
          law.shortTitle,
          law.articleNumber,
          law.provisionText,
          law.summary,
          law.sourceLabel,
          law.themeName,
          ...law.topics,
          ...related.flatMap((record) => [record.id, record.title]),
        ]
          .join(" ")
          .toLocaleLowerCase("zh-CN");
        return (
          (!deferredQuery || searchText.includes(deferredQuery)) &&
          (jurisdictions.length === 0 ||
            jurisdictions.includes(law.jurisdiction)) &&
          (levels.length === 0 || levels.includes(law.level)) &&
          (selectedTopics.length === 0 ||
            law.topics.some((topic) => selectedTopics.includes(topic)))
        );
      })
      .sort(
        (left, right) =>
          (left.themeOrder ?? 99) - (right.themeOrder ?? 99) ||
          left.title.localeCompare(right.title, "zh-CN") ||
          left.articleNumber.localeCompare(right.articleNumber, "zh-CN"),
      );
  }, [
    deferredQuery,
    jurisdictions,
    laws,
    levels,
    relatedCases,
    selectedTopics,
  ]);

  const groups = useMemo(() => {
    return themes
      .map((theme) => ({
        ...theme,
        laws: filteredLaws.filter((law) => law.themeId === theme.id),
      }))
      .filter((theme) => theme.laws.length > 0);
  }, [filteredLaws, themes]);

  const visibleGroups =
    activeTheme === "all"
      ? groups
      : groups.filter((theme) => theme.id === activeTheme);
  const displayedLawCount =
    viewMode === "theme"
      ? visibleGroups.reduce((count, group) => count + group.laws.length, 0)
      : filteredLaws.length;

  function clearFilters() {
    setQuery("");
    setJurisdictions([]);
    setLevels([]);
    setSelectedTopics([]);
    setActiveTheme("all");
  }

  function renderFilters(includeHeading: boolean) {
    return (
      <>
        {includeHeading ? (
          <div className="law-filter-heading">
            <span>
              <SlidersHorizontal size={16} aria-hidden="true" />
              筛选
            </span>
            <button
              type="button"
              onClick={clearFilters}
              aria-label={
                activeFilterCount
                  ? `清除 ${activeFilterCount} 个筛选条件`
                  : "清除筛选条件"
              }
            >
              清除{activeFilterCount ? ` ${activeFilterCount}` : ""}
            </button>
          </div>
        ) : null}
        <FilterChipGroup
          accent="topic"
          allLabel="全部主题"
          className="law-theme-filter"
          counts={themeCounts}
          getOptionLabel={(themeId) =>
            themes.find((theme) => theme.id === themeId)?.name ?? themeId
          }
          icon={Layers3}
          label="问题主题"
          onChange={(values) => {
            setActiveTheme(values[0] ?? "all");
            setViewMode("theme");
          }}
          options={themes.map((theme) => theme.id)}
          selected={activeTheme === "all" ? [] : [activeTheme]}
        />
        <FilterChipGroup
          accent="jurisdiction"
          icon={Globe2}
          label="法域"
          onChange={setJurisdictions}
          options={jurisdictionOptions}
          selected={jurisdictions}
        />
        <FilterChipGroup
          accent="level"
          icon={Scale}
          label="规范层级"
          onChange={setLevels}
          options={levelOptions}
          selected={levels}
        />
        <FilterChipGroup
          accent="topic"
          icon={Tags}
          label="研究主题"
          multiple
          onChange={setSelectedTopics}
          options={topicOptions}
          selected={selectedTopics}
        />
      </>
    );
  }

  return (
    <main className="law-library-view">
      <section className="law-hero" aria-labelledby="law-library-title">
        <div>
          <h1 id="law-library-title">规范库</h1>
          <p>
            按问题主题、法域与规范层级检索条文，核对裁判时版本、当前效力和逐案适用记录。
          </p>
        </div>
        <div className="law-hero-stats" aria-label="法律规范库概况">
          <strong>{laws.length}</strong>
          <span>条独立规范</span>
          <small>
            {themes.length} 个问题主题 · {中国法Count} 条中国法 · {域外法Count} 条域外法
          </small>
        </div>
      </section>

      <section className="law-workspace" aria-label="法律规范检索">
        <aside className="law-filter-panel">
          {renderFilters(true)}
        </aside>

        <section className="law-results" aria-labelledby="law-results-title">
          <MobileFilterSheet
            activeCount={activeFilterCount}
            onClear={clearFilters}
          >
            {renderFilters(false)}
          </MobileFilterSheet>
          <div className="law-search-row">
            <label className="law-search-field">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">检索法律规范</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索主题、法规名称、条款号、条文或案例编号"
                autoComplete="off"
              />
            </label>
            <SegmentedControl
              className="law-view-toggle"
              label="规范浏览方式"
              onChange={setViewMode}
              options={viewModeOptions}
              value={viewMode}
            />
          </div>
          <div className="law-results-meta">
            <h2 id="law-results-title">
              {viewMode === "theme"
                ? activeTheme === "all"
                  ? "同类规范主题"
                  : themes.find((theme) => theme.id === activeTheme)?.name
                : "法律文件检索结果"}
            </h2>
            <span aria-live="polite" aria-atomic="true">
              {displayedLawCount} 条规范
              {viewMode === "theme" ? ` · ${visibleGroups.length} 个主题` : ""}
            </span>
          </div>

          {filteredLaws.length === 0 ? (
            <div className="law-empty-state">
              <Scale size={24} aria-hidden="true" />
              <h3>没有找到符合条件的规范</h3>
              <p>尝试缩短关键词，或清除一个筛选条件。</p>
              <button type="button" onClick={clearFilters}>
                清除全部条件
              </button>
            </div>
          ) : viewMode === "theme" ? (
            <div className="law-theme-groups">
              {visibleGroups.map((theme) => (
                <section className="law-theme-group" key={theme.id}>
                  <header>
                    <div>
                      <span>{String(theme.order).padStart(2, "0")}</span>
                      <h3>{theme.name}</h3>
                    </div>
                    <strong>{theme.laws.length} 条规范</strong>
                    <p>{theme.description}</p>
                  </header>
                  <div className="law-result-list">
                    {theme.laws.map((law) =>
                      renderLawRow(
                        law,
                        relatedCases.get(law.id) ?? [],
                        onOpenLaw,
                      ),
                    )}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="law-result-list">
              {filteredLaws.map((law) =>
                renderLawRow(
                  law,
                  relatedCases.get(law.id) ?? [],
                  onOpenLaw,
                ),
              )}
            </div>
          )}

          <p className="law-data-note">
            <BookMarked size={15} aria-hidden="true" />
            主题组合并的是查找入口，不是法律结论。组内每一条规范分别保留条号、
            版本、效力、来源和法院适用记录。
          </p>
        </section>
      </section>
    </main>
  );
}

function renderLawRow(
  law: LawRecord,
  related: CaseRecord[],
  onOpenLaw: (id: string) => void,
) {
  return (
    <button
      className="law-result-row"
      key={law.id}
      type="button"
      onClick={() => onOpenLaw(law.id)}
    >
      <span className="law-result-code">{law.id}</span>
      <span className="law-result-copy">
        <span className="law-result-kicker">
          {law.jurisdictionDetail} / {law.level} / {law.themeName}
        </span>
        <strong>
          {law.shortTitle} · {law.articleNumber}
        </strong>
        <span className="law-provision-preview">{law.summary}</span>
        <span className="law-result-tags">
          {law.topics.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </span>
      </span>
      <span className="law-result-end">
        <span className={statusClass(law.currentStatus)}>
          {law.currentStatus}
        </span>
        <span>
          {related.length
            ? `${related.length} 个关联案例`
            : "暂无关联案例"}
        </span>
        <ArrowUpRight size={18} aria-hidden="true" />
      </span>
    </button>
  );
}

export function statusClass(status: string) {
  if (status.includes("现行")) return "law-status current";
  if (status.includes("废止")) return "law-status repealed";
  return "law-status amended";
}
