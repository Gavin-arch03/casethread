import { useEffect, useId, useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import { ListFilter, X } from "lucide-react";

interface MobileFilterSheetProps {
  activeCount: number;
  children: ReactNode;
  onClear: () => void;
}

export function MobileFilterSheet({
  activeCount,
  children,
  onClear,
}: MobileFilterSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const titleId = useId();

  useEffect(() => {
    function closeOnDesktop() {
      if (window.innerWidth > 820) {
        dialogRef.current?.close();
        dialogRef.current?.classList.remove("is-closing");
        document.body.classList.remove("filter-sheet-open");
      }
    }

    window.addEventListener("resize", closeOnDesktop);
    return () => {
      window.removeEventListener("resize", closeOnDesktop);
      document.body.classList.remove("filter-sheet-open");
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  function openSheet(event: MouseEvent<HTMLButtonElement>) {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.classList.remove("is-closing");
    const instant =
      event.detail === 0 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (instant) {
      dialog.dataset.motion = "instant";
    }
    dialog.showModal();
    document.body.classList.add("filter-sheet-open");
    if (instant) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          delete dialog.dataset.motion;
        });
      });
    }
  }

  function closeSheet(instant = false) {
    const dialog = dialogRef.current;
    if (!dialog?.open || dialog.classList.contains("is-closing")) return;

    if (
      instant ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      dialog.close();
      dialog.classList.remove("is-closing");
      document.body.classList.remove("filter-sheet-open");
      triggerRef.current?.focus();
      return;
    }

    dialog.classList.add("is-closing");
    closeTimerRef.current = window.setTimeout(() => {
      dialog.close();
      dialog.classList.remove("is-closing");
      document.body.classList.remove("filter-sheet-open");
      triggerRef.current?.focus();
      closeTimerRef.current = null;
    }, 220);
  }

  return (
    <>
      <button
        className="mobile-filter-trigger"
        onClick={openSheet}
        ref={triggerRef}
        type="button"
      >
        <ListFilter size={16} aria-hidden="true" />
        筛选{activeCount ? ` · ${activeCount}` : ""}
      </button>

      <dialog
        className="mobile-filter-sheet"
        ref={dialogRef}
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          closeSheet(true);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeSheet();
          }
        }}
        onClose={() => {
          document.body.classList.remove("filter-sheet-open");
        }}
      >
        <section className="mobile-filter-sheet-panel">
          <header>
            <div>
              <span>检索条件</span>
              <h2 id={titleId}>筛选内容</h2>
            </div>
            <button
              className="mobile-filter-close"
              onClick={(event) => closeSheet(event.detail === 0)}
              type="button"
              aria-label="关闭筛选"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </header>
          <div className="mobile-filter-sheet-content">{children}</div>
          <footer>
            <button
              className="mobile-filter-clear"
              onClick={onClear}
              type="button"
            >
              清除条件
            </button>
            <button
              className="mobile-filter-apply"
              onClick={(event) => closeSheet(event.detail === 0)}
              type="button"
            >
              应用筛选
            </button>
          </footer>
        </section>
      </dialog>
    </>
  );
}
