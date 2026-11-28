import { useRef, useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  FileClock,
  FileUp,
  LoaderCircle,
} from "lucide-react";
import {
  importCaseDocx,
  type ImportedSnapshot,
  type ImportResult,
} from "../lib/docxImport";

interface WordImportPanelProps {
  snapshot: ImportedSnapshot | null;
  onImported: (snapshot: ImportedSnapshot) => void;
}

export function WordImportPanel({
  snapshot,
  onImported,
}: WordImportPanelProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<ImportResult | null>(null);

  async function handleFile(file: File | undefined) {
    if (!file) return;
    setBusy(true);
    setResult(null);
    try {
      const imported = await importCaseDocx(file);
      setResult(imported);
      if (!imported.errors.length) onImported(imported);
    } catch (error) {
      setResult({
        fileName: file.name,
        importedAt: new Date().toISOString(),
        hash: "",
        records: [],
        laws: [],
        warnings: [],
        errors: [
          {
            severity: "error",
            message:
              error instanceof Error
                ? error.message
                : "导入过程中出现未知错误。",
          },
        ],
      });
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  const activeSnapshot = result?.errors.length ? null : result ?? snapshot;
  const issues = result
    ? [...result.errors, ...result.warnings]
    : activeSnapshot?.warnings ?? [];

  return (
    <section className="word-import" aria-labelledby="word-import-title">
      <div className="word-import-copy">
        <span className="word-import-kicker">本地导入</span>
        <h2 id="word-import-title">从 Word 主稿生成本次案例快照</h2>
        <p>
          文件只在当前浏览器中解析，不会上传。导入会校验唯一编码与固定四段正文，成功后保存为本机快照。
        </p>
      </div>

      <div className="word-import-actions">
        <input
          ref={inputRef}
          className="sr-only"
          type="file"
          accept=".docx,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={(event) => void handleFile(event.target.files?.[0])}
        />
        <button
          className="primary-button"
          type="button"
          disabled={busy}
          onClick={() => inputRef.current?.click()}
        >
          {busy ? (
            <LoaderCircle className="spin" size={17} aria-hidden="true" />
          ) : (
            <FileUp size={17} aria-hidden="true" />
          )}
          {busy ? "正在校验…" : "选择 Word 文件"}
        </button>
        <span className="import-privacy">
          <FileClock size={14} aria-hidden="true" />
          .docx · 本机快照 · 不发送文件
        </span>
      </div>

      <div className="import-status" aria-live="polite">
        {activeSnapshot ? (
          <div className={result?.errors.length ? "import-summary failed" : "import-summary succeeded"}>
            {result?.errors.length ? (
              <AlertTriangle size={18} aria-hidden="true" />
            ) : (
              <CheckCircle2 size={18} aria-hidden="true" />
            )}
            <div>
              <strong>
                {result?.errors.length ? "导入未完成" : "已生成案例快照"}
              </strong>
              <p>
                {activeSnapshot.fileName} · {activeSnapshot.records.length} 条记录
                {" · "}{activeSnapshot.laws.length} 条规范{" · "}
                {formatImportedAt(activeSnapshot.importedAt)}
              </p>
            </div>
          </div>
        ) : (
          <p className="import-placeholder">
            当前显示内置案例与独立规范。选择新版案例集后，
            标题、四段正文、规范适用、分类与结构化视图将一起更新。
          </p>
        )}

        {issues.length > 0 && (
          <ul className="import-issues">
            {issues.slice(0, 12).map((issue, index) => (
              <li className={issue.severity} key={`${issue.message}-${index}`}>
                {issue.severity === "error" ? "阻止导入" : "提示"}
                {issue.caseId ? ` · ${issue.caseId}` : ""}：{issue.message}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

function formatImportedAt(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "时间未知";
  return new Intl.DateTimeFormat("zh-CN", {
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}
