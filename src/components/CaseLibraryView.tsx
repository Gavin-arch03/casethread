import {
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import {
  ArrowUpRight,
  Check,
  Database,
  ExternalLink,
  Gavel,
  GitBranch,
  Globe2,
  Languages as LanguageIcon,
  Search,
  SlidersHorizontal,
  Tags,
} from "lucide-react";
import { FilterChipGroup } from "./FilterChipGroup";
import { MobileFilterSheet } from "./MobileFilterSheet";
import {
  OpenSourceScopeBadge,
  OpenSourceTouchpoints,
} from "./OpenSourceBadge";
import {
  openSourceScopeLabels,
} from "../data/openSource";
import {
  caseChannelDocumentLabels,
  caseChannelOptions,
  getCaseChannels,
  type CaseChannelFilter,
} from "../lib/caseChannels";
import type {
  CaseRecord,
  CaseType,
  Jurisdiction,
  Language,
  OpenSourceScope,
  OpenSourceTouchpoint,
  Topic,
} from "../types";

interface CaseLibraryViewProps {
  records: CaseRecord[];
  initialQuery: string;
  sourceMode: "curated" | "imported";
  onOpenCase: (id: string) => void;
}

const jurisdictionOptions = ["中国大陆", "域外"] as const satisfies readonly Jurisdiction[];
const languageOptions = ["中文", "英文"] as const satisfies readonly Language[];
const caseTypeOptions = [
  "民事",
  "行政",
  "刑事",
  "事件",
] as const satisfies readonly CaseType[];
const scopeOptions = [
  "core",
  "infrastructure",
] as const satisfies readonly OpenSourceScope[];
const touchpointOptions = [
  "代码",
  "许可",
  "数据",
  "模型",
  "社区",
  "接口",
  "标准",
] as const satisfies readonly OpenSourceTouchpoint[];
const topicOptions = [
  "隐私",
  "个人信息",
  "数据",
  "平台责任",
  "算法与人工智能",
  "知识产权",
  "开源与软件",
  "消费者保护",
  "数字行政",
  "数据犯罪",
  "人格权",
] as const satisfies readonly Topic[];

export function CaseLibraryView({
  records,
  initialQuery,
  sourceMode,
  onOpenCase,
}: CaseLibraryViewProps) {
  const [query, setQuery] = useState(initialQuery);
  const deferredQuery = useDeferredValue(query);
  const [activeChannel, setActiveChannel] =
    useState<CaseChannelFilter>("全部");
  const channelTabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const shouldFocusChannelRef = useRef(false);
  const [jurisdictions, setJurisdictions] = useState<Jurisdiction[]>([]);
  const [languages, setLanguages] = useState<Language[]>([]);
  const [caseTypes, setCaseTypes] = useState<CaseType[]>([]);
  const [scopes, setScopes] = useState<OpenSourceScope[]>([]);
  const [touchpoints, setTouchpoints] = useState<OpenSourceTouchpoint[]>([]);
  const [topics, setTopics] = useState<Topic[]>([]);

  useEffect(() => {
    if (!shouldFocusChannelRef.current) return;
    shouldFocusChannelRef.current = false;
    const nextIndex = caseChannelOptions.findIndex(
      (option) => option.value === activeChannel,
    );
    channelTabRefs.current[nextIndex]?.focus();
  }, [activeChannel]);
  const [sortOrder, setSortOrder] = useState<
    "recent" | "title" | "jurisdiction" | "scope"
  >("recent");
  const filterTransitionKey = [
    ...jurisdictions,
    ...languages,
    ...caseTypes,
    ...scopes,
    ...touchpoints,
    ...topics,
    activeChannel,
    sortOrder,
  ].join("|");
  const activeFilterCount =
    jurisdictions.length +
    languages.length +
    caseTypes.length +
    scopes.length +
    touchpoints.length +
    topics.length +
    (query.trim() ? 1 : 0);
  const scopeCounts: Record<OpenSourceScope, number> = {
    core: records.filter((record) => record.openSourceScope === "core").length,
    infrastructure: records.filter(
      (record) => record.openSourceScope === "infrastructure",
    ).length,
  };
  const touchpointCounts = Object.fromEntries(
    touchpointOptions.map((touchpoint) => [
      touchpoint,
      records.filter((record) =>
        record.openSourceTouchpoints.includes(touchpoint),
      ).length,
    ]),
  ) as Record<OpenSourceTouchpoint, number>;
  const channelCounts = useMemo(() => {
    const counts: Record<CaseChannelFilter, number> = {
      全部: records.length,
      司法: 0,
      行政: 0,
      仲裁: 0,
      热点事件观察: 0,
    };
    for (const record of records) {
      for (const channel of getCaseChannels(record)) {
        counts[channel] += 1;
      }
    }
    return counts;
  }, [records]);

  const filteredRecords = useMemo(() => {
    const normalized = deferredQuery.trim().toLocaleLowerCase("zh-CN");
    const matches = records.filter((record) => {
      const searchText = [
        record.id,
        record.title,
        record.shortTitle,
        record.court,
        record.summary,
        record.basicFacts,
        record.openSourceBrief,
        record.holding,
        ...getCaseChannels(record),
        ...getCaseChannels(record).map(
          (channel) => caseChannelDocumentLabels[channel],
        ),
        record.openSourceScope
          ? openSourceScopeLabels[record.openSourceScope]
          : "",
        ...record.openSourceTouchpoints,
        ...Object.values(record.openSourceChain),
        ...record.topics,
        ...(record.sources?.flatMap((source) => [
          source.label,
          source.publisher,
          source.publishedAt,
          source.kind,
          source.note,
        ]) ?? []),
        ...(record.hotspotObservation
          ? Object.values(record.hotspotObservation)
          : []),
        ...(record.missingFields ?? []),
        record.labelBasis,
        record.statusLabel,
      ]
        .join(" ")
        .toLocaleLowerCase("zh-CN");

      return (
        (!normalized || searchText.includes(normalized)) &&
        (activeChannel === "全部" ||
          getCaseChannels(record).includes(activeChannel)) &&
        (jurisdictions.length === 0 ||
          jurisdictions.includes(record.jurisdiction)) &&
        (languages.length === 0 || languages.includes(record.language)) &&
        (caseTypes.length === 0 || caseTypes.includes(record.caseType)) &&
        (scopes.length === 0 ||
          (record.openSourceScope && scopes.includes(record.openSourceScope))) &&
        (touchpoints.length === 0 ||
          record.openSourceTouchpoints.some((touchpoint) =>
            touchpoints.includes(touchpoint),
          )) &&
        (topics.length === 0 ||
          record.topics.some((topic) => topics.includes(topic)))
      );
    });

    return [...matches].sort((a, b) => {
      if (sortOrder === "title") {
        return a.title.localeCompare(b.title, "zh-CN");
      }
      if (sortOrder === "jurisdiction") {
        return a.jurisdiction.localeCompare(b.jurisdiction, "zh-CN");
      }
      if (sortOrder === "scope") {
        const order: Record<OpenSourceScope, number> = {
          core: 0,
          infrastructure: 1,
        };
        const scopeA = a.openSourceScope ?? "infrastructure";
        const scopeB = b.openSourceScope ?? "infrastructure";
        return (
          order[scopeA] - order[scopeB] ||
          b.decisionDate.localeCompare(a.decisionDate)
        );
      }
      return b.decisionDate.localeCompare(a.decisionDate);
    });
  }, [
    activeChannel,
    caseTypes,
    deferredQuery,
    jurisdictions,
    languages,
    records,
    scopes,
    sortOrder,
    touchpoints,
    topics,
  ]);

  function clearFilters() {
    setQuery("");
    setJurisdictions([]);
    setLanguages([]);
    setCaseTypes([]);
    setScopes([]);
    setTouchpoints([]);
    setTopics([]);
  }

  function changeChannelFromKeyboard(
    event: KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) {
    const lastIndex = caseChannelOptions.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") {
      nextIndex = currentIndex === lastIndex ? 0 : currentIndex + 1;
    } else if (event.key === "ArrowLeft") {
      nextIndex = currentIndex === 0 ? lastIndex : currentIndex - 1;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = lastIndex;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    shouldFocusChannelRef.current = true;
    setActiveChannel(caseChannelOptions[nextIndex].value);
  }

  function renderFilters(includeHeading: boolean) {
    return (
      <>
        {includeHeading ? (
          <div className="filter-panel-title">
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
          accent="jurisdiction"
          icon={Globe2}
          label="法域"
          onChange={setJurisdictions}
          options={jurisdictionOptions}
          selected={jurisdictions}
        />
        <FilterChipGroup
          accent="language"
          icon={LanguageIcon}
          label="语言"
          onChange={setLanguages}
          options={languageOptions}
          selected={languages}
        />
        <FilterChipGroup
          accent="procedure"
          icon={Gavel}
          label="程序类型"
          onChange={setCaseTypes}
          options={caseTypeOptions}
          selected={caseTypes}
        />
        <FilterChipGroup
          accent="scope"
          counts={scopeCounts}
          getOptionLabel={(scope) => openSourceScopeLabels[scope]}
          icon={GitBranch}
          label="开源层级"
          onChange={setScopes}
          options={scopeOptions}
          selected={scopes}
        />
        <FilterChipGroup
          accent="touchpoint"
          counts={touchpointCounts}
          icon={Database}
          label="开源触点"
          multiple
          onChange={setTouchpoints}
          options={touchpointOptions}
          selected={touchpoints}
        />
        <FilterChipGroup
          accent="topic"
          icon={Tags}
          label="研究主题"
          multiple
          onChange={setTopics}
          options={topicOptions}
          selected={topics}
        />
        <div className="taxonomy-note">
          <Check size={15} aria-hidden="true" />
          <p>层级仅用于区分案件重心；开源触点均为研究标注。“公开”不当然等于“开源”。</p>
        </div>
      </>
    );
  }

  return (
    <main className="library-view">
      <header className="library-heading">
        <div>
          <h1>案例库</h1>
          <p>
            按主题、法域、程序类型与开源关系检索案例，再进入事实、证据、规范与裁判连接。
          </p>
          <div className="library-relation-summary" aria-label="开源层级统计">
            {scopeOptions.map((scope) => (
              <span className={`os-scope os-scope-${scope}`} key={scope}>
                <span>{openSourceScopeLabels[scope]}</span>
                <strong>{scopeCounts[scope]}</strong>
              </span>
            ))}
          </div>
        </div>
        <div className="library-heading-meta">
          <span className="library-count">
            <strong>{records.length}</strong>
            条记录
          </span>
          <a href="#/method">
            字段与方法
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </header>

      <nav className="case-channel-bar" aria-label="案例程序栏目">
        <div
          className="case-channel-tabs"
          role="tablist"
          aria-label="按程序栏目查看案例"
        >
          {caseChannelOptions.map((option, index) => {
            const selected = activeChannel === option.value;
            return (
              <button
                aria-controls="case-results-panel"
                aria-selected={selected}
                className="case-channel-tab"
                id={`case-channel-tab-${option.value}`}
                key={option.value}
                onClick={() => setActiveChannel(option.value)}
                onKeyDown={(event) =>
                  changeChannelFromKeyboard(event, index)
                }
                ref={(node) => {
                  channelTabRefs.current[index] = node;
                }}
                role="tab"
                tabIndex={selected ? 0 : -1}
                type="button"
              >
                <span>{option.label}</span>
                <strong>{channelCounts[option.value]}</strong>
              </button>
            );
          })}
        </div>
        <p>同一争议跨多个程序时，在“全部”中仅显示一次；类型页签保留其全部程序身份。</p>
      </nav>

      <section className="library-workspace" aria-label="案例筛选与结果">
        <aside className="filter-panel">
          {renderFilters(true)}
        </aside>

        <section
          aria-labelledby={`case-channel-tab-${activeChannel}`}
          className="results-panel"
          id="case-results-panel"
          role="tabpanel"
        >
          <MobileFilterSheet
            activeCount={activeFilterCount}
            onClear={clearFilters}
          >
            {renderFilters(false)}
          </MobileFilterSheet>
          <div className="search-row">
            <label className="search-field">
              <Search size={17} aria-hidden="true" />
              <span className="sr-only">搜索案例</span>
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="搜索标题、编号、法院、来源、事件或研究主题"
              />
            </label>
            <label className="sort-control">
              <span className="sr-only">案例排序方式</span>
              <select
                aria-label="案例排序方式"
                value={sortOrder}
                onChange={(event) =>
                  setSortOrder(event.target.value as typeof sortOrder)
                }
              >
                <option value="recent">最近更新</option>
                <option value="scope">开源层级优先</option>
                <option value="title">标题排序</option>
                <option value="jurisdiction">法域排序</option>
              </select>
            </label>
          </div>
          <div className="results-meta">
            <h2 id="results-title">检索结果</h2>
            <span aria-live="polite" aria-atomic="true">
              {filteredRecords.length} 条记录
            </span>
          </div>

          {filteredRecords.length > 0 ? (
            <div className="case-list" key={filterTransitionKey}>
              {filteredRecords.map((record) => (
                <article
                  className={`case-row is-${record.openSourceScope ?? "infrastructure"}`}
                  key={record.id}
                >
                  <button
                    className="case-row-main"
                    type="button"
                    onClick={() => onOpenCase(record.id)}
                  >
                    <span className="case-code">{record.id}</span>
                    <span className="case-row-copy">
                      <span className="case-kicker">
                        {record.openSourceScope ? (
                          <OpenSourceScopeBadge scope={record.openSourceScope} />
                        ) : null}
                        <span className="case-channel-badges">
                          {getCaseChannels(record).map((channel) => (
                            <span
                              className="case-channel-badge"
                              data-channel={channel}
                              key={channel}
                            >
                              {caseChannelDocumentLabels[channel]}
                            </span>
                          ))}
                        </span>
                        <span>
                          {record.jurisdictionDetail &&
                          record.jurisdictionDetail !== record.jurisdiction
                            ? `${record.jurisdiction} · ${record.jurisdictionDetail}`
                            : record.jurisdiction}
                          {" / "}
                          {record.caseType} / {record.language}
                        </span>
                      </span>
                      <strong>{record.title}</strong>
                      {record.officialLabel || record.statusLabel ? (
                        <span className="case-state-badges">
                          {record.officialLabel ? (
                            <span className="official-badge">
                              {record.officialLabel}
                            </span>
                          ) : null}
                          {record.statusLabel ? (
                            <span className="status-badge">
                              {record.statusLabel}
                            </span>
                          ) : null}
                        </span>
                      ) : null}
                      <span className="case-summary">
                        {record.openSourceBrief ?? record.summary}
                      </span>
                      <span className="case-open-source-line">
                        <span>开源触点</span>
                        <OpenSourceTouchpoints
                          touchpoints={record.openSourceTouchpoints}
                        />
                      </span>
                      <span className="tag-list">
                        {record.topics.map((item) => (
                          <span key={item}>{item}</span>
                        ))}
                      </span>
                    </span>
                    <span className="case-row-end">
                      <span className="case-row-end-label">阅读</span>
                      <ArrowUpRight size={18} aria-hidden="true" />
                    </span>
                  </button>
                  {record.sources?.[0]?.url || record.sourceUrl ? (
                    <a
                      aria-label={`打开原始来源：${record.title}`}
                      className="case-row-source-link"
                      href={record.sources?.[0]?.url ?? record.sourceUrl}
                      rel="noreferrer"
                      target="_blank"
                      title={`打开${
                        record.sources?.[0]?.publisher ??
                        record.sources?.[0]?.label ??
                        record.sourceLabel ??
                        "原始来源"
                      }`}
                    >
                      {record.recordKind === "hotspot" ? "来源" : "原文"}
                      <ExternalLink size={12} aria-hidden="true" />
                    </a>
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <Search size={23} aria-hidden="true" />
              <h3>没有找到符合条件的案例或事件</h3>
              <p>尝试缩短关键词，或清除一个筛选条件。</p>
              <button type="button" onClick={clearFilters}>
                清除全部条件
              </button>
            </div>
          )}

          <p className="demo-notice">
            {sourceMode === "imported"
              ? "当前内容来自本机 Word 导入快照；热点事件与正式案例分栏显示，发布前请核对来源授权与原文引用。"
              : `当前展示 ${records.length} 条记录：核心开源案 ${scopeCounts.core} 个，开放基础设施案 ${scopeCounts.infrastructure} 个。热点观察不冒充正式裁判，缺失结论统一标为待核。`}
          </p>
        </section>
      </section>
    </main>
  );
}
