import { LibraryBig, Scale, TextSearch } from "lucide-react";
import { Brand } from "./Brand";

interface TopBarProps {
  active: "home" | "library" | "laws" | "method";
  caseCount: number;
}

export function TopBar({ active, caseCount }: TopBarProps) {
  return (
    <header className="topbar liquid-glass">
      <Brand />
      <nav className="primary-nav" aria-label="主导航">
        <a
          className={active === "library" ? "nav-link active" : "nav-link"}
          href="#/library"
        >
          <LibraryBig size={16} aria-hidden="true" />
          案例
        </a>
        <a
          className={active === "laws" ? "nav-link active" : "nav-link"}
          href="#/laws"
        >
          <Scale size={16} aria-hidden="true" />
          规范
        </a>
        <a
          className={active === "method" ? "nav-link active" : "nav-link"}
          href="#/method"
        >
          <TextSearch size={16} aria-hidden="true" />
          方法
        </a>
      </nav>
      <span className="topbar-meta">
        <strong>{caseCount}</strong>
        条记录
      </span>
    </header>
  );
}
