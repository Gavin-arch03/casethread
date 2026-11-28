import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, FileText, GitBranch, ScanSearch } from "lucide-react";
import type { ImportedSnapshot } from "../lib/docxImport";
import { WordImportPanel } from "./WordImportPanel";

const caseFields = [
  ["开源关系", "核心开源案或开放基础设施案、开源触点、开放对象、争议行为与法律后果"],
  ["程序栏目", "司法、行政、仲裁并列归档；文书标题分别为判决、处理决定、裁决"],
  ["案例身份", "唯一编码、标题、法域、语言、民事／行政／刑事类型、法院、案号、日期、来源"],
  ["基本案情", "当事人、事实背景、谁与谁争、争议由来及与开源对象的连接"],
  ["案件时间线", "同一争议的司法、行政及仲裁节点合并显示，日期、阶段、机构与来源可追溯"],
  ["请求与上诉理由", "一审请求、二审上诉理由、再审理由及相应事实与法律依据"],
  ["争点与法院认定", "每一程序的争议焦点、关键理由、事实认定与法律适用"],
  ["裁判结果", "各审级处理方式、责任范围与终局结论"],
  ["案件启发", "分析结论、可迁移方法、仍未解决的问题"],
  ["法律规范", "裁判时版本、条文原文、法官适用、法官解释、研究分析与适用边界"],
  ["可视结构", "证据节点、证明对象、法院态度、主体关系、权利义务"],
];

interface MethodViewProps {
  snapshot: ImportedSnapshot | null;
  onImported: (snapshot: ImportedSnapshot) => void;
}

export function MethodView({ snapshot, onImported }: MethodViewProps) {
  const processRef = useRef<HTMLDivElement>(null);
  const [processVisible, setProcessVisible] = useState(false);

  useEffect(() => {
    const target = processRef.current;
    if (!target || !("IntersectionObserver" in window)) {
      setProcessVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setProcessVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="method-view">
      <header className="method-heading">
        <h1>研究方法</h1>
        <p>
          先判断案件是否真实触及开源对象，再将同一争议的司法、行政和仲裁材料合并为整案阅读。
        </p>
      </header>

      <WordImportPanel snapshot={snapshot} onImported={onImported} />

      <section className="method-next">
        <div>
          <h2>下载案例写作模板</h2>
          <p>
            空白模板包含常用法律规范索引、逐案规范适用表和法条研究分析表，
            独立于正式案例集，不计入案例数量，也不出现在公开案例索引中。
          </p>
        </div>
        <a className="primary-button" href="./案线-案例模板.docx" download>
          下载 Word 模板
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </section>

      <section className="method-process" aria-labelledby="process-title">
        <h2 id="process-title">从案例集到研究视图</h2>
        <div
          className={processVisible ? "process-grid is-visible" : "process-grid"}
          ref={processRef}
        >
          <span className="process-flow-trace" aria-hidden="true" />
          <article>
            <FileText size={20} aria-hidden="true" />
            <span>01 / 主稿</span>
            <strong>在 Word 中完成案件研究</strong>
            <p>四段正文是必备内容，元数据表负责身份、分类与来源。</p>
          </article>
          <ArrowRight className="process-arrow" size={18} aria-hidden="true" />
          <article>
            <ScanSearch size={20} aria-hidden="true" />
            <span>02 / 校验</span>
            <strong>按案例编码拆分并检查缺项</strong>
            <p>导入生成新版本快照，正文缺失时阻止发布，不做静默降级。</p>
          </article>
          <ArrowRight className="process-arrow" size={18} aria-hidden="true" />
          <article>
            <GitBranch size={20} aria-hidden="true" />
            <span>03 / 研究</span>
            <strong>开源证据链与关系图联动</strong>
            <p>先标注开源对象与触点，再进入规范、材料来源与法律关系，保留分析边界。</p>
          </article>
        </div>
      </section>

      <section className="field-contract" aria-labelledby="contract-title">
        <div className="field-contract-intro">
          <h2 id="contract-title">案例集字段契约</h2>
          <p>
            同一争议按整案聚合；司法、行政和仲裁作为并列栏目，共用字段结构。
          </p>
          <div className="contract-checks">
            <span><Check size={14} aria-hidden="true" />开源对象可核验</span>
            <span><Check size={14} aria-hidden="true" />同一争议按整案聚合</span>
            <span><Check size={14} aria-hidden="true" />三类程序共用字段</span>
            <span><Check size={14} aria-hidden="true" />规范版本可追溯</span>
            <span><Check size={14} aria-hidden="true" />多维主题并集</span>
            <span><Check size={14} aria-hidden="true" />“公开”与“开源”分层</span>
            <span><Check size={14} aria-hidden="true" />来源与版本可追溯</span>
          </div>
        </div>
        <dl>
          {caseFields.map(([term, description]) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="method-next">
        <div>
          <h2>导入与发布边界</h2>
          <p>
            导入会在浏览器内解析 DOCX、校验正文与唯一编码，并把案例快照保存在当前设备。正式公开前仍需核验来源、授权和全文引用。
          </p>
        </div>
        <a className="primary-button" href="#/library">
          查看案例索引
          <ArrowRight size={16} aria-hidden="true" />
        </a>
      </section>
    </main>
  );
}
