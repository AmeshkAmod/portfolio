import type { Dispatch, SetStateAction } from "react";
import type { NavItem, ThemeMode } from "../types/portfolio";
import ThemeToggle from "./ThemeToggle";

interface HeaderProps {
  theme: ThemeMode;
  setTheme: Dispatch<SetStateAction<ThemeMode>>;
  navItems: NavItem[];
}

function Header({ theme, setTheme, navItems }: HeaderProps) {
  const isDark = theme === "dark";

  return (
    <header className="fixed left-0 top-0 z-40 w-full">
      <div className="mx-auto flex w-[min(1360px,calc(100%-1.5rem))] items-center justify-between py-6 md:py-8">
        <a
          href="#top"
          className={`text-sm uppercase tracking-[0.55em] transition hover:text-cyan-300 ${
            isDark ? "text-white/90" : "text-slate-900"
          }`}
        >
          Amesh K
        </a>

        <div className="flex items-center gap-3">
          <nav
            className={`hidden items-center gap-6 rounded-full border px-5 py-3 text-[11px] uppercase tracking-[0.32em] backdrop-blur md:flex ${
              isDark
                ? "border-white/10 bg-black/25 text-slate-300"
                : "border-slate-300/70 bg-white/75 text-slate-600"
            }`}
          >
            {navItems.map((item) => (
              <a key={item.href} href={item.href} className="transition hover:text-cyan-300">
                {item.label}
              </a>
            ))}
          </nav>

          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>
      </div>
    </header>
  );
}

export default Header;
