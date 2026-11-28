import { useEffect, useRef } from "react";

interface ReadingProgressProps {
  label: string;
}

export function ReadingProgress({ label }: ReadingProgressProps) {
  const progressRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    function updateProgress() {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = window.requestAnimationFrame(() => {
        const scrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        const nextProgress =
          scrollable > 0
            ? Math.min(1, Math.max(0, window.scrollY / scrollable))
            : 0;
        if (fillRef.current) {
          fillRef.current.style.transform =
            window.innerWidth <= 820
              ? `scaleX(${nextProgress})`
              : `scaleY(${nextProgress})`;
        }
        progressRef.current?.setAttribute(
          "aria-valuenow",
          String(Math.round(nextProgress * 100)),
        );
        frameRef.current = null;
      });
    }

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  return (
    <div
      className="reading-progress"
      ref={progressRef}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={0}
    >
      <span
        className="reading-progress-fill"
        ref={fillRef}
        aria-hidden="true"
      />
    </div>
  );
}
