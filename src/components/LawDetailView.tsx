import { useId, useState } from "react";
import type { MouseEvent } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BookOpenText,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  GitCompareArrows,
  Scale,
} from "lucide-react";
import type { CaseLawApplication, CaseRecord, LawRecord } from "../types";
import { statusClass } from "./LawLibraryView";
import { ReadingProgress } from "./ReadingProgress";

interface LawDetailViewProps {
  law: LawRecord;
  themeLaws?: LawRecord[];
  records: CaseRecord[];
  onBack: () => void;
  onOpenLaw?: (id: string) => void;
  onOpenCase: (id: string) => void;
}

interface RelatedApplication {
  record: CaseRecord;
  application: CaseLawApplication;
}

export function LawDetailView({
  law,
  themeLaws = [],
  records,
  onBack,
  onOpenLaw,
  onOpenCase,
}: LawDetailViewProps) {
  const related: RelatedApplication[] = records.flatMap((record) => {
    const applications = record.legalNorms.filter(
      (application) => application.lawId === law.id,
    );
    return applications.map((application) => ({ record, application }));
  });

  return (
    <main className="law-detail-view">
      <ReadingProgress label="规范阅读进度" />
      <button className="back-button" type="button" onClick={onBack}>
        <ArrowLeft size={16} aria-hidden="true" />
        返回法律规范库
      </button>

      <header className="law-detail-header">
        <div>
          <span className="section-label">
            {law.themeName} / {law.jurisdictionDetail} / {law.level}
          </span>
          <span className="law-detail-code">{law.id}</span>
          <h1>
            {law.shortTitle}
            <span>{law.articleNumber}</span>
          </h1>
          <p>{law.summary}</p>
        </div>
        <div className="law-detail-actions">
          <span className={statusClass(law.currentStatus)}>
            {law.currentStatus}
          </span>
          <a href={law.sourceUrl} target="_blank" rel="noreferrer">
            <ExternalLink size={15} aria-hidden="true" />
            打开规范原文
          </a>
        </div>
      </header>

      <section className="law-text-panel" aria-labelledby="law-text-title">
        <div className="law-text-heading">
          <div>
            <span>规范原文</span>
            <h2 id="law-text-title">
              {law.title} · {law.articleNumber}
            </h2>
          </div>
          <Scale size={24} aria-hidden="true" />
        </div>
        <blockquote>{law.provisionText}</blockquote>
        <dl className="law-version-grid">
          <div>
            <dt>裁判时版本</dt>
            <dd>{law.decisionVersion}</dd>
          </div>
          <div>
            <dt>当前效力</dt>
            <dd>{law.currentStatus}</dd>
          </div>
          <div>
            <dt>来源</dt>
            <dd>{law.sourceLabel}</dd>
          </div>
          <div>
            <dt>核验日期</dt>
            <dd>{law.verifiedAt ?? "2026-10-24"}</dd>
          </div>
        </dl>
        {law.currentEquivalent ? (
          <p className="law-succession-note">
            <GitCompareArrows size={16} aria-hidden="true" />
            {law.currentEquivalent}
          </p>
        ) : null}
      </section>

      <section className="law-related" aria-labelledby="related-title">
        <div className="law-related-heading">
          <div>
            <span>逐案适用</span>
            <h2 id="related-title">法院如何使用这条规范</h2>
          </div>
          <span>{related.length} 个关联案例</span>
        </div>

        {related.length ? (
          <div className="law-application-list">
            {related.map(({ record, application }, index) => (
              <article className="law-application-card" key={record.id}>
                <header>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <span className="law-application-type">
                      {application.applicationType}
                    </span>
                    <h3>{record.title}</h3>
                    <p>{record.citation}</p>
                  </div>
                  <button type="button" onClick={() => onOpenCase(record.id)}>
                    打开规范适用视图
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </button>
                </header>

                <div className="law-judge-grid">
                  <section>
                    <span>
                      <FileCheck2 size={15} aria-hidden="true" />
                      法官适用
                    </span>
                    <p>{application.judgeApplication}</p>
                  </section>
                  <section>
                    <span>
                      <BookOpenText size={15} aria-hidden="true" />
                      法官解释
                    </span>
                    <p>{application.judgeInterpretation}</p>
                  </section>
                </div>
                <p className="law-locator">
                  原文定位：{application.locator}
                </p>

                <AnalysisDetails application={application} />
              </article>
            ))}
          </div>
        ) : (
          <div className="law-empty-state">
            <Scale size={24} aria-hidden="true" />
            <h3>暂无关联案例</h3>
            <p>这条规范已进入索引，但尚未建立案例适用记录。</p>
          </div>
        )}
      </section>

      {themeLaws.length > 1 && onOpenLaw ? (
        <section className="law-theme-siblings" aria-labelledby="theme-siblings-title">
          <div className="law-related-heading">
            <div>
              <span>同类规范</span>
              <h2 id="theme-siblings-title">{law.themeName}</h2>
            </div>
            <span>{themeLaws.length} 条独立规范</span>
          </div>
          <div className="law-theme-sibling-list">
            {themeLaws
              .filter((item) => item.id !== law.id)
              .map((item) => (
                <button
                  key={item.id}
                  onClick={() => onOpenLaw(item.id)}
                  type="button"
                >
                  <span>{item.shortTitle} · {item.articleNumber}</span>
                  <small>{item.currentStatus}</small>
                  <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              ))}
          </div>
        </section>
      ) : null}
    </main>
  );
}

function AnalysisItem({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <dt>{label}</dt>
      <dd>{text}</dd>
    </div>
  );
}

function AnalysisDetails({
  application,
}: {
  application: CaseLawApplication;
}) {
  const [open, setOpen] = useState(false);
  const contentId = useId();

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const root = event.currentTarget.closest<HTMLElement>(
      ".law-analysis-details",
    );
    if (
      root &&
      (event.detail === 0 ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      root.dataset.motion = "instant";
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          delete root.dataset.motion;
        });
      });
    }
    setOpen((current) => !current);
  }

  return (
    <div className={open ? "law-analysis-details is-open" : "law-analysis-details"}>
      <button
        className="law-analysis-toggle"
        type="button"
        aria-controls={contentId}
        aria-expanded={open}
        onClick={toggle}
      >
        <span>研究者分析及适用边界</span>
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <div
        className="law-analysis-content"
        id={contentId}
        aria-hidden={!open}
      >
        <div className="law-analysis-content-inner">
          <dl className="law-analysis-grid">
            <AnalysisItem
              label="规范目的与法理"
              text={application.analysis.doctrine}
            />
            <AnalysisItem
              label="评价框架"
              text={application.analysis.framework}
            />
            <AnalysisItem
              label="事实映射"
              text={application.analysis.caseMapping}
            />
            <AnalysisItem
              label="解释评价"
              text={application.analysis.evaluation}
            />
            <AnalysisItem
              label="适用边界"
              text={application.analysis.boundary}
            />
          </dl>
        </div>
      </div>
    </div>
  );
}
