import {
  ArrowUpRight,
  ExternalLink,
  FileCheck2,
  Scale,
} from "lucide-react";
import type { CaseRecord, LawRecord } from "../types";
import { statusClass } from "./LawLibraryView";

interface CaseProvisionsViewProps {
  record: CaseRecord;
  laws: LawRecord[];
  onOpenLaw: (id: string) => void;
}

export function CaseProvisionsView({
  record,
  laws,
  onOpenLaw,
}: CaseProvisionsViewProps) {
  const lawMap = new Map(laws.map((law) => [law.id, law]));
  const applications = record.legalNorms
    .map((application) => ({
      application,
      law: lawMap.get(application.lawId),
    }))
    .filter(
      (item): item is { application: typeof item.application; law: LawRecord } =>
        Boolean(item.law),
    );

  if (!applications.length) {
    return (
      <div className="graph-empty">
        <Scale size={22} aria-hidden="true" />
        <h2>规范关联待核</h2>
        <p>现有材料未完成可核验的规范编号与适用分析；不据此推定法律依据。</p>
      </div>
    );
  }

  return (
    <div className="case-provisions-view">
      <header className="case-provisions-heading">
        <div>
          <span className="section-label">法律规范适用</span>
          <h2>从条文，到法院解释，再到研究评价</h2>
          <p>
            法院意见与研究者分析分开呈现。原文定位指向裁判文书中的对应说理。
          </p>
        </div>
        <span>{applications.length} 条核心规范</span>
      </header>

      <div className="case-provision-list">
        {applications.map(({ application, law }, index) => (
          <article className="case-provision-card" key={law.id}>
            <header>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <div className="case-provision-meta">
                  <span>{law.jurisdictionDetail}</span>
                  <span>{law.level}</span>
                  <span className={statusClass(law.currentStatus)}>
                    {law.currentStatus}
                  </span>
                </div>
                <h3>
                  {law.shortTitle} · {law.articleNumber}
                </h3>
                <p>{application.applicationType}</p>
              </div>
              <button type="button" onClick={() => onOpenLaw(law.id)}>
                查看规范页
                <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </header>

            <blockquote>{law.provisionText}</blockquote>
            <div className="case-provision-versions">
              <span>裁判时版本：{law.decisionVersion}</span>
              <span>来源：{law.sourceLabel}</span>
            </div>

            <div className="law-judge-grid">
              <section>
                <span>
                  <FileCheck2 size={15} aria-hidden="true" />
                  法官适用
                </span>
                <p>{application.judgeApplication}</p>
              </section>
              <section>
                <span>法官解释</span>
                <p>{application.judgeInterpretation}</p>
              </section>
            </div>
            <p className="law-locator">原文定位：{application.locator}</p>

            <section className="case-law-analysis" aria-label="研究者法条分析">
              <div className="case-law-analysis-title">
                <span>研究者分析</span>
                <small>下列内容不是法院裁判意见</small>
              </div>
              <dl>
                <div>
                  <dt>规范目的与法理</dt>
                  <dd>{application.analysis.doctrine}</dd>
                </div>
                <div>
                  <dt>评价框架</dt>
                  <dd>{application.analysis.framework}</dd>
                </div>
                <div>
                  <dt>事实映射</dt>
                  <dd>{application.analysis.caseMapping}</dd>
                </div>
                <div>
                  <dt>解释评价</dt>
                  <dd>{application.analysis.evaluation}</dd>
                </div>
                <div>
                  <dt>适用边界</dt>
                  <dd>{application.analysis.boundary}</dd>
                </div>
              </dl>
            </section>

            <a
              className="case-provision-source"
              href={law.sourceUrl}
              target="_blank"
              rel="noreferrer"
            >
              <ExternalLink size={14} aria-hidden="true" />
              核对规范原文
            </a>
          </article>
        ))}
      </div>
    </div>
  );
}
