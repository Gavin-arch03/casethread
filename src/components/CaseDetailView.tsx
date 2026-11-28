import { useRef, useState } from "react";
import type { CSSProperties } from "react";
import { flushSync } from "react-dom";
import {
  ArrowLeft,
  BookOpenText,
  Check,
  Copy,
  ExternalLink,
  Link2,
  Network,
  Quote,
  Scale,
} from "lucide-react";
import { scopeLabel } from "../data/openSource";
import {
  caseChannelDocumentLabels,
  getCaseChannels,
} from "../lib/caseChannels";
import type {
  CaseRecord,
  CaseSource,
  LawRecord,
  ProceduralStep,
} from "../types";
import { CaseProvisionsView } from "./CaseProvisionsView";
import { EvidenceCanvas } from "./EvidenceCanvas";
import {
  OpenSourceScopeBadge,
  OpenSourceTouchpoints,
} from "./OpenSourceBadge";
import { ReadingProgress } from "./ReadingProgress";
import {
  ReadingMap,
  type ReadingSection,
} from "./ReadingMap";
import { RelationCanvas } from "./RelationCanvas";
import {
  SegmentedControl,
  type SegmentOption,
} from "./SegmentedControl";
import { statusClass } from "./LawLibraryView";

interface CaseDetailViewProps {
  record: CaseRecord;
  laws: LawRecord[];
  onBack: () => void;
  initialMode?: DetailMode;
}

export type DetailMode = "reading" | "evidence" | "relations" | "provisions";
interface ViewTransitionLike {
  finished: Promise<void>;
  skipTransition?: () => void;
}
const caseModeOptions: readonly SegmentOption<DetailMode>[] = [
  { value: "reading", label: "案例阅读", icon: BookOpenText },
  { value: "evidence", label: "证据链", icon: Quote },
  { value: "relations", label: "法律关系", icon: Network },
  { value: "provisions", label: "规范适用", icon: Scale },
];
const readingSections: readonly ReadingSection[] = [
  { id: "case-intro", index: "01", label: "开源与案情" },
  { id: "case-procedure", index: "02", label: "程序与裁判" },
  { id: "case-laws", index: "03", label: "法律规范" },
  { id: "case-insight", index: "04", label: "案件启发" },
];
const hotspotReadingSections: readonly ReadingSection[] = [
  { id: "hotspot-background", index: "01", label: "背景" },
  { id: "hotspot-dispute", index: "02", label: "主要争议" },
  { id: "hotspot-development", index: "03", label: "事件结果或进展" },
  { id: "hotspot-law", index: "04", label: "法律分析及法规" },
  { id: "hotspot-open-source", index: "05", label: "开源关系" },
  { id: "hotspot-topic", index: "06", label: "数据与人格权益" },
  { id: "hotspot-impact", index: "07", label: "社会影响" },
  { id: "hotspot-sources", index: "08", label: "来源" },
];
const procedureCopyByChannel = {
  司法: {
    channel: "司法",
    mapLabel: "程序与裁判",
    sectionLabel: "程序与裁判",
    title: "程序推进与裁判理由",
    intro:
      "先看时间与审级，再读每一程序的请求、争点、法院认定和判决结果。",
    authorityLabel: "审理法院",
    requestLabel: "请求 / 上诉理由",
    findingLabel: "法院认定",
    resultLabel: "裁判结果",
    timelineLabel: "案件程序时间轴",
  },
  行政: {
    channel: "行政",
    mapLabel: "处理程序与决定",
    sectionLabel: "处理程序与决定",
    title: "处理流程与决定理由",
    intro:
      "先看处理时序，再读监管事项、争议焦点、行政认定和最终处理结果。",
    authorityLabel: "处理机关",
    requestLabel: "处理事项 / 陈述申辩",
    findingLabel: "处理认定",
    resultLabel: "处理结果",
    timelineLabel: "行政处理时间轴",
  },
  仲裁: {
    channel: "仲裁",
    mapLabel: "仲裁程序与裁决",
    sectionLabel: "仲裁程序与裁决",
    title: "仲裁推进与裁决理由",
    intro:
      "先看程序与仲裁机构，再读仲裁请求、争点、仲裁庭认定和裁决结果。",
    authorityLabel: "仲裁机构",
    requestLabel: "仲裁请求",
    findingLabel: "仲裁庭认定",
    resultLabel: "裁决结果",
    timelineLabel: "仲裁程序时间轴",
  },
} as const;

export function CaseDetailView({
  record,
  laws,
  onBack,
  initialMode = "reading",
}: CaseDetailViewProps) {
  const [mode, setMode] = useState<DetailMode>(initialMode);
  const [instantModeTransition, setInstantModeTransition] = useState(false);
  const [copied, setCopied] = useState<"link" | "citation" | null>(null);
  const activeModeTransition = useRef<ViewTransitionLike | null>(null);
  const caseChannels = getCaseChannels(record);
  const isHotspot =
    record.recordKind === "hotspot" ||
    caseChannels.includes("热点事件观察");
  const primarySource = record.sources?.[0];

  async function copyValue(type: "link" | "citation") {
    const value =
      type === "link"
        ? window.location.href
        : isHotspot
          ? `${record.title}，热点事件观察，${record.statusLabel ?? "状态待核"}，来源：${primarySource?.publisher ?? "来源待核"}${primarySource?.publishedAt ? `，${primarySource.publishedAt}` : ""}`
          : `${record.title}，${record.court}，${record.decisionDate}（${record.sourceStatus}）`;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(type);
      window.setTimeout(() => setCopied(null), 1600);
    } catch {
      setCopied(null);
    }
  }

  function changeMode(nextMode: DetailMode, source: "pointer" | "keyboard") {
    setInstantModeTransition(source === "keyboard");

    const commitMode = () =>
      flushSync(() => {
        setMode(nextMode);
      });
    const transitionDocument = document as Document & {
      startViewTransition?: (callback: () => void) => ViewTransitionLike;
    };
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (source === "pointer" && transitionDocument.startViewTransition && !reducedMotion) {
      activeModeTransition.current?.skipTransition?.();
      const transition = transitionDocument.startViewTransition(commitMode);
      activeModeTransition.current = transition;
      void transition.finished.finally(() => {
        if (activeModeTransition.current === transition) {
          activeModeTransition.current = null;
        }
      });
      return;
    }

    commitMode();
  }

  return (
    <main className="detail-view">
      <ReadingProgress label={isHotspot ? "事件阅读进度" : "案例阅读进度"} />
      <button className="back-button" type="button" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" />
        返回案例索引
      </button>

      <header className="case-header">
        <div className="case-header-copy">
          <span className="case-header-code">{record.id}</span>
          {record.officialLabel ? (
            <span className="official-badge official-badge-large">
              {record.officialLabel}
            </span>
          ) : null}
          {record.statusLabel ? (
            <span className="status-badge status-badge-large">
              {record.statusLabel}
            </span>
          ) : null}
          <div className="case-header-channel-row" aria-label="程序栏目">
            {caseChannels.map((channel) => (
              <span
                className="case-channel-badge is-large"
                data-channel={channel}
                key={channel}
              >
                {caseChannelDocumentLabels[channel]}
              </span>
            ))}
          </div>
          <div className="case-header-os">
            {record.openSourceScope ? (
              <OpenSourceScopeBadge
                scope={record.openSourceScope}
                size="large"
              />
            ) : null}
            <OpenSourceTouchpoints
              touchpoints={record.openSourceTouchpoints}
            />
          </div>
          <h1>{record.title}</h1>
          <div className="case-header-meta">
            <span>
              {record.jurisdictionDetail &&
              record.jurisdictionDetail !== record.jurisdiction
                ? `${record.jurisdiction} · ${record.jurisdictionDetail}`
                : record.jurisdiction}
            </span>
            <span>{record.caseType}</span>
            <span>{record.language}</span>
            <span>{record.proceduralStage}</span>
            <span>{record.decisionDate}</span>
            {record.officialPublishedAt ? (
              <span>发布：{record.officialPublishedAt}</span>
            ) : null}
          </div>
        </div>
        <div className="case-header-actions">
          <span className="word-state">
            <Check size={14} aria-hidden="true" />
            {record.wordVersion}
          </span>
          {primarySource?.url || record.sourceUrl ? (
            <a
              className="case-source-action"
              href={primarySource?.url ?? record.sourceUrl}
              rel="noreferrer"
              target="_blank"
            >
              <ExternalLink size={15} aria-hidden="true" />
              {isHotspot ? "打开首要来源" : "打开原文案例"}
            </a>
          ) : null}
          <button
            className={copied === "link" ? "is-copied" : undefined}
            type="button"
            onClick={() => copyValue("link")}
          >
            {copied === "link" ? (
              <Check size={15} aria-hidden="true" />
            ) : (
              <Link2 size={15} aria-hidden="true" />
            )}
            {copied === "link" ? "链接已复制" : "复制案例链接"}
          </button>
          <button
            className={copied === "citation" ? "is-copied" : undefined}
            type="button"
            onClick={() => copyValue("citation")}
          >
            {copied === "citation" ? (
              <Check size={15} aria-hidden="true" />
            ) : (
              <Copy size={15} aria-hidden="true" />
            )}
            {copied === "citation" ? "引注已复制" : "复制引注"}
          </button>
        </div>
      </header>

      {isHotspot ? (
        <HotspotReadingView record={record} />
      ) : (
        <>
          <nav className="mode-tab-bar" aria-label="案例查看模式">
            <SegmentedControl
              className="mode-tabs"
              label="案例查看模式"
              onChange={changeMode}
              options={caseModeOptions}
              stretchScale={1.04}
              value={mode}
              variant="underline"
            />
            <span className="mode-source">{record.sourceStatus}</span>
          </nav>

          <div
            className="mode-content"
            data-motion={instantModeTransition ? "instant" : undefined}
            key={mode}
          >
            {mode === "reading" && (
              <ReadingView
                record={record}
                laws={laws}
                onOpenProvisions={() => changeMode("provisions", "pointer")}
              />
            )}
            {mode === "evidence" && (
              <EvidenceCanvas
                record={record}
                animateConnectors={!instantModeTransition}
              />
            )}
            {mode === "relations" && (
              <RelationCanvas
                record={record}
                animateConnectors={!instantModeTransition}
              />
            )}
            {mode === "provisions" && (
              <CaseProvisionsView
                record={record}
                laws={laws}
                onOpenLaw={(id) => {
                  window.location.hash = `/law/${encodeURIComponent(id)}`;
                }}
              />
            )}
          </div>
        </>
      )}
    </main>
  );
}

function HotspotReadingView({ record }: { record: CaseRecord }) {
  const observation = record.hotspotObservation ?? {
    background: record.basicFacts ?? record.summary,
    dispute: record.issues.join("；"),
    development: record.holding,
    legalAnalysis: record.judgeReasoning.join("；"),
    openSource:
      record.openSourceBrief ?? record.openSourceChain.courseMeaning,
    topicAnalysis: record.topics.join("、"),
    socialImpact: record.impactEvidence ?? record.sourceStatus,
  };
  const sources: CaseSource[] =
    record.sources?.length
      ? record.sources
      : record.sourceUrl
        ? [
            {
              label: record.sourceLabel ?? record.title,
              url: record.sourceUrl,
              publisher: record.sourceLabel,
              publishedAt: record.officialPublishedAt,
            },
          ]
        : [];
  const sections = [
    {
      id: "hotspot-background",
      index: "01",
      title: "背景",
      body: observation.background,
    },
    {
      id: "hotspot-dispute",
      index: "02",
      title: "主要争议",
      body: observation.dispute,
    },
    {
      id: "hotspot-development",
      index: "03",
      title: "事件结果或进展",
      body: observation.development,
    },
    {
      id: "hotspot-law",
      index: "04",
      title: "法律分析及法规",
      body: observation.legalAnalysis,
    },
    {
      id: "hotspot-open-source",
      index: "05",
      title: "开源关系",
      body: observation.openSource,
    },
    {
      id: "hotspot-topic",
      index: "06",
      title: "数据、隐私与个人信息分析",
      body: observation.topicAnalysis,
    },
    {
      id: "hotspot-impact",
      index: "07",
      title: "社会影响",
      body: observation.socialImpact,
    },
  ] as const;

  return (
    <div className="reading-layout hotspot-reading-layout">
      <article className="case-article hotspot-article">
        <header className="hotspot-intro">
          <span className="section-label">新闻／事件观察</span>
          <h2>{record.shortTitle}</h2>
          <p>
            本条目记录公开报道、监管信息或技术事件。它不等同于正式裁判，
            未获终局确认的事实与责任统一标为待核。
          </p>
          <div className="hotspot-state-row">
            <span>{record.officialLabel ?? "【热点事件】"}</span>
            <span>{record.statusLabel ?? "尚未终局"}</span>
            <span>{record.sourceStatus}</span>
          </div>
        </header>

        {sections.map((section) => (
          <section
            className="hotspot-section"
            data-index={section.index}
            id={section.id}
            key={section.id}
          >
            <span className="section-label">{section.index}</span>
            <h2>{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}

        <section
          className="hotspot-section hotspot-sources"
          data-index="08"
          id="hotspot-sources"
        >
          <span className="section-label">08</span>
          <h2>来源</h2>
          {sources.length ? (
            <ol>
              {sources.map((source, index) => (
                <li key={`${source.url}-${index}`}>
                  <span className="source-kind">
                    {source.kind ?? "来源待核"}
                  </span>
                  <a href={source.url} rel="noreferrer" target="_blank">
                    {source.label}
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <small>
                    {[source.publisher, source.publishedAt, source.note]
                      .filter(Boolean)
                      .join(" · ") || "出版信息待核"}
                  </small>
                </li>
              ))}
            </ol>
          ) : (
            <p>来源链接待核。</p>
          )}
        </section>
      </article>

      <aside className="case-aside">
        <ReadingMap sections={hotspotReadingSections} />
        <div className="case-aside-support">
          <div className="aside-block">
            <span>事件身份</span>
            <dl>
              <div>
                <dt>栏目</dt>
                <dd>热点事件观察</dd>
              </div>
              <div>
                <dt>状态</dt>
                <dd>{record.statusLabel ?? "尚未终局"}</dd>
              </div>
              <div>
                <dt>日期</dt>
                <dd>{record.decisionDate}</dd>
              </div>
              <div>
                <dt>主题</dt>
                <dd>{record.topics.join("、")}</dd>
              </div>
            </dl>
          </div>
          <div className="aside-block case-missing-fields">
            <span>待核项</span>
            <ul>
              {(record.missingFields?.length
                ? record.missingFields
                : ["正式终局结论与责任认定"]
              ).map((field) => (
                <li key={field}>{field}</li>
              ))}
            </ul>
          </div>
          <div className="aside-note">
            <span>资料状态</span>
            <p>{record.sourceStatus}</p>
            {sources[0] ? (
              <a
                className="aside-link"
                href={sources[0].url}
                rel="noreferrer"
                target="_blank"
              >
                <ExternalLink size={14} aria-hidden="true" />
                查看{sources[0].publisher ?? "首要来源"}
              </a>
            ) : null}
            <a className="aside-link" href="./案线——源文件.docx" download>
              <ExternalLink size={14} aria-hidden="true" />
              打开 Word 主稿
            </a>
          </div>
        </div>
      </aside>
    </div>
  );
}

function ReadingView({
  record,
  laws,
  onOpenProvisions,
}: {
  record: CaseRecord;
  laws: LawRecord[];
  onOpenProvisions: () => void;
}) {
  const procedureCopy = getProcedureCopy(record);
  const sectionList = readingSections.map((section) =>
    section.id === "case-procedure"
      ? { ...section, label: procedureCopy.mapLabel }
      : section,
  );
  const lawMap = new Map(laws.map((law) => [law.id, law]));
  const appliedLaws = record.legalNorms
    .map((application) => ({
      application,
      law: lawMap.get(application.lawId),
    }))
    .filter(
      (item): item is { application: (typeof record.legalNorms)[number]; law: LawRecord } =>
        Boolean(item.law),
    );
  const proceduralSteps = orderedProceduralSteps(record);
  const coreIssues = uniqueText([
    ...record.issues,
    ...proceduralSteps.flatMap((step) => step.issues),
  ]);
  const sources: CaseSource[] =
    record.sources?.length
      ? record.sources
      : record.sourceUrl
        ? [
            {
              label: record.sourceLabel ?? record.title,
              url: record.sourceUrl,
              publisher: record.sourceLabel,
              publishedAt: record.officialPublishedAt,
            },
          ]
        : [];

  return (
    <div className="reading-layout">
      <article className="case-article">
        <section id="case-intro" data-index="01" data-kind="overview">
          <div className="case-open-source-banner">
            <div className="case-open-source-heading">
              <span>本案与开源的关联</span>
              {record.openSourceScope ? (
                <OpenSourceScopeBadge scope={record.openSourceScope} />
              ) : null}
            </div>
            <p className="case-open-source-brief">
              {record.openSourceBrief ?? record.openSourceChain.object}
            </p>
            <div className="case-open-source-chain">
              <div>
                <span>开放对象</span>
                <strong>{record.openSourceChain.object}</strong>
              </div>
              <div>
                <span>争议行为</span>
                <p>{record.openSourceChain.behavior}</p>
              </div>
              <div>
                <span>法律后果</span>
                <p>{record.openSourceChain.holding}</p>
              </div>
            </div>
          </div>

          <div className="case-opening-copy">
            <span className="section-label">基本案情</span>
            <h2>{record.shortTitle}</h2>
            <p className="case-lead case-basic-facts">
              {record.basicFacts ?? record.summary}
            </p>
          </div>

          <dl className="case-facts">
            <div>
              <dt>当事人与争点</dt>
              <dd>{coreIssues[0] ?? "以裁判正文载明的争议为限"}</dd>
            </div>
            <div>
              <dt>案件类型</dt>
              <dd>
                {record.caseType} ·{" "}
                {record.openSourceScope
                  ? scopeLabel(record.openSourceScope)
                  : "开源案件"}
              </dd>
            </div>
            <div>
              <dt>{procedureCopy.authorityLabel}</dt>
              <dd>{record.court}</dd>
            </div>
            <div>
              <dt>研究主题</dt>
              <dd>{record.topics.join("、")}</dd>
            </div>
            {record.topicBasis ? (
              <div>
                <dt>主题判断依据</dt>
                <dd>{record.topicBasis}</dd>
              </div>
            ) : null}
            {record.officialLabel ? (
              <div>
                <dt>官方案例状态</dt>
                <dd>
                  {record.officialLabel}
                  {record.officialPublishedAt
                    ? ` · ${record.officialPublishedAt}`
                    : ""}
                </dd>
              </div>
            ) : null}
            {record.statusLabel ? (
              <div>
                <dt>程序状态</dt>
                <dd>{record.statusLabel}</dd>
              </div>
            ) : null}
          </dl>
          {record.missingFields?.length ? (
            <div className="case-missing-fields formal-missing-fields">
              <span>待核字段</span>
              <ul>
                {record.missingFields.map((field) => (
                  <li key={field}>{field}</li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        <section
          id="case-procedure"
          data-index="02"
          data-kind="procedure"
        >
          <span className="section-label">{procedureCopy.sectionLabel}</span>
          <h2>{procedureCopy.title}</h2>
          <p className="section-intro">{procedureCopy.intro}</p>
          <ProceduralTimeline
            channel={procedureCopy.channel}
            steps={proceduralSteps}
          />
        </section>

        <section id="case-laws" data-index="03" data-kind="laws">
          <span className="section-label">法律规范</span>
          <h2>本案适用的法律规范</h2>
          <div className="case-law-chip-list">
            {appliedLaws.map(({ law, application }) => (
              <a key={law.id} href={`#/law/${encodeURIComponent(law.id)}`}>
                <span>{application.applicationType}</span>
                <strong>
                  {law.shortTitle} · {law.articleNumber}
                </strong>
                <small className={statusClass(law.currentStatus)}>
                  {law.currentStatus}
                </small>
              </a>
            ))}
          </div>
          <button
            className="case-law-detail-button"
            type="button"
            onClick={onOpenProvisions}
          >
            阅读法官适用与研究分析
            <Scale size={16} aria-hidden="true" />
          </button>
        </section>

        <section id="case-insight" data-index="04" data-kind="insight">
          <span className="section-label">案件启发</span>
          <h2>案件启发与研究边界</h2>
          <div className="insight-grid">
            <div>
              <span>分析结论</span>
              <p>{record.insight.conclusion}</p>
            </div>
            <div>
              <span>可迁移方法</span>
              <p>{record.insight.transferableMethod}</p>
            </div>
            <div>
              <span>尚未解决的问题</span>
              <p>{record.insight.openQuestion}</p>
            </div>
          </div>
        </section>
      </article>

      <aside className="case-aside">
        <ReadingMap sections={sectionList} />
        <div className="case-aside-support">
          <div className="aside-block">
            <span>关键争议</span>
            <ol>
              {coreIssues.slice(0, 4).map((issue) => (
                <li key={issue}>{issue}</li>
              ))}
            </ol>
          </div>
          <details className="case-meta-details">
            <summary>来源与开源标注</summary>
            <div className="aside-block">
              <dl>
                <div>
                  <dt>唯一编码</dt>
                  <dd>{record.id}</dd>
                </div>
                <div>
                  <dt>案号或引证</dt>
                  <dd>{record.citation ?? "未填写"}</dd>
                </div>
                <div>
                  <dt>正文结构</dt>
                  <dd>开源关系 / 基本案情 / 程序 / 启发</dd>
                </div>
                <div>
                  <dt>开源层级</dt>
                  <dd>
                    {record.openSourceScope
                      ? scopeLabel(record.openSourceScope)
                      : "未标注"}
                  </dd>
                </div>
                <div>
                  <dt>开源触点</dt>
                  <dd>{record.openSourceTouchpoints.join("、")}</dd>
                </div>
                <div>
                  <dt>版本</dt>
                  <dd>{record.wordVersion}</dd>
                </div>
              </dl>
            </div>
            <div className="aside-note">
              <span>资料状态</span>
              <p>{record.sourceStatus}</p>
              {sources.map((source, index) => (
                <a
                  className="aside-link"
                  href={source.url}
                  key={`${source.url}-${index}`}
                  rel="noreferrer"
                  target="_blank"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  查看{source.publisher ?? source.label}
                </a>
              ))}
              <a className="aside-link" href="./案线——源文件.docx" download>
                <ExternalLink size={14} aria-hidden="true" />
                打开 Word 主稿
              </a>
            </div>
          </details>
        </div>
      </aside>
    </div>
  );
}

function ProceduralTimeline({
  channel,
  steps,
}: {
  channel: "司法" | "行政" | "仲裁";
  steps: ProceduralStep[];
}) {
  const copy = procedureCopyByChannel[channel];
  return (
    <div className="procedural-history">
      <ol
        className="procedural-track"
        aria-label={copy.timelineLabel}
        style={
          {
            "--procedural-count": Math.max(steps.length, 1),
          } as CSSProperties
        }
      >
        {steps.map((step, index) => (
          <li key={step.id}>
            <span className="procedural-dot" aria-hidden="true" />
            <span className="procedural-order">
              {String(index + 1).padStart(2, "0")}
            </span>
            <time dateTime={step.date}>{formatDate(step.date)}</time>
            <strong>{step.stage}</strong>
            <small>{step.court}</small>
          </li>
        ))}
      </ol>

      <div className="procedural-stage-list">
        {steps.map((step, index) => (
          <article className="procedural-card" key={step.id}>
            <header className="procedural-card-heading">
              <div>
                <span>程序 {String(index + 1).padStart(2, "0")}</span>
                <h3>{step.stage}</h3>
              </div>
              <dl>
                <div>
                  <dt>日期</dt>
                  <dd>{formatDate(step.date)}</dd>
                </div>
                <div>
                  <dt>{copy.authorityLabel}</dt>
                  <dd>{step.court}</dd>
                </div>
                {step.citation ? (
                  <div>
                    <dt>案号 / 引证</dt>
                    <dd>{step.citation}</dd>
                  </div>
                ) : null}
              </dl>
            </header>
            <div className="procedural-claims">
              <span>{copy.requestLabel}</span>
              <p>{step.claims}</p>
            </div>
            <div className="procedural-emphasis">
              <section>
                <span>争议焦点</span>
                <ol>
                  {step.issues.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ol>
              </section>
              <section>
                <span>{copy.findingLabel}</span>
                <ol>
                  {step.reasoning.map((reason) => (
                    <li key={reason}>{reason}</li>
                  ))}
                </ol>
              </section>
              <section className="procedural-decision">
                <span>{copy.resultLabel}</span>
                <p>{step.decision}</p>
              </section>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

function getProcedureCopy(record: CaseRecord) {
  const channels = getCaseChannels(record);
  const channel: "司法" | "行政" | "仲裁" = channels.includes("仲裁")
    ? "仲裁"
    : channels.includes("行政")
      ? "行政"
      : "司法";
  return procedureCopyByChannel[channel];
}

function orderedProceduralSteps(record: CaseRecord): ProceduralStep[] {
  const steps = record.proceduralHistory?.length
    ? record.proceduralHistory
    : [
        {
          id: `${record.id}-verified-stage`,
          date: record.decisionDate,
          stage: record.proceduralStage,
          court: record.court,
          citation: record.citation,
          claims: "以已核验裁判正文所载诉讼请求和处理事项为限。",
          issues: record.issues,
          reasoning: record.judgeReasoning,
          decision: record.holding,
        },
      ];

  return [...steps].sort((left, right) =>
    left.date.localeCompare(right.date),
  );
}

function formatDate(value: string): string {
  return value.replaceAll("-", ".");
}

function uniqueText(values: string[]): string[] {
  return [...new Set(values.map((value) => value.trim()).filter(Boolean))];
}
