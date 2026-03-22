import type { PropsWithChildren } from "react";
import type { ThemeMode } from "../types/portfolio";

interface SectionLabelProps extends PropsWithChildren {
  theme: ThemeMode;
}

function SectionLabel({ children, theme }: SectionLabelProps) {
  return (
    <p
      className={`mb-5 text-[11px] uppercase tracking-[0.4em] ${
        theme === "dark" ? "text-cyan-300/80" : "text-sky-700"
      }`}
    >
      {children}
    </p>
  );
}

export default SectionLabel;
