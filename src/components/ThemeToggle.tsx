import type { Dispatch, SetStateAction } from "react";
import { MoonStar, SunMedium } from "lucide-react";
import type { ThemeMode } from "../types/portfolio";

interface ThemeToggleProps {
  theme: ThemeMode;
  setTheme: Dispatch<SetStateAction<ThemeMode>>;
}

function ThemeToggle({ theme, setTheme }: ThemeToggleProps) {
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme((current) => (current === "dark" ? "light" : "dark"))}
      className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs uppercase tracking-[0.25em] transition ${
        isDark
          ? "border-white/12 bg-white/8 text-slate-200 hover:border-cyan-300/40 hover:text-white"
          : "border-slate-300 bg-white/80 text-slate-700 hover:border-sky-400/50 hover:text-slate-950"
      }`}
      aria-label="Toggle theme"
    >
      {isDark ? <SunMedium size={14} /> : <MoonStar size={14} />}
      {isDark ? "Light" : "Dark"}
    </button>
  );
}

export default ThemeToggle;
