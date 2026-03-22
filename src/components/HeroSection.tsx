import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import type { ThemeMode } from "../types/portfolio";
import { revealTransition } from "../data/portfolio";
import SectionLabel from "./SectionLabel";

interface HeroSectionProps {
  theme: ThemeMode;
}

function HeroSection({ theme }: HeroSectionProps) {
  const isDark = theme === "dark";

  return (
    <section className="mx-auto flex min-h-screen w-[min(1360px,calc(100%-1.5rem))] flex-col justify-center pt-24">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={revealTransition}
        className="grid gap-12 lg:grid-cols-[1.35fr_0.65fr]"
      >
        <div>
          <SectionLabel theme={theme}>Software Developer / Kerala, India</SectionLabel>
          <h1
            className={`max-w-5xl font-display text-[clamp(3.8rem,12vw,10rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em] ${
              isDark ? "text-white" : "text-slate-950"
            }`}
          >
            Building
            <span className={`block ${isDark ? "text-white/45" : "text-slate-400"}`}>practical</span>
            <span className="block">digital systems</span>
          </h1>
        </div>

        <div className="flex flex-col justify-between gap-8 pt-3 lg:pt-8">
          <p className={`max-w-md text-sm leading-8 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            Full Stack developer focused on MERN applications, REST APIs, backend
            logic, and scalable product thinking. I like clear structure, thoughtful
            interfaces, and systems that stay maintainable as they grow.
          </p>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <div
              className={`rounded-[2rem] border p-5 backdrop-blur ${
                isDark ? "border-white/10 bg-white/5" : "border-slate-300/70 bg-white/75"
              }`}
            >
              <p className={`text-[11px] uppercase tracking-[0.35em] ${isDark ? "text-cyan-300" : "text-sky-700"}`}>
                Focus
              </p>
              <p className={`mt-3 text-lg leading-7 ${isDark ? "text-white" : "text-slate-900"}`}>
                Scalable web apps and AI-powered systems with clean architecture.
              </p>
            </div>

            <div
              className={`rounded-[2rem] border p-5 backdrop-blur ${
                isDark ? "border-white/10 bg-white/5" : "border-slate-300/70 bg-white/75"
              }`}
            >
              <p className={`text-[11px] uppercase tracking-[0.35em] ${isDark ? "text-cyan-300" : "text-sky-700"}`}>
                Resume
              </p>
              <a
                href="/AMESH_K_FlowCV_Resume_2026-03-11.pdf"
                target="_blank"
                rel="noreferrer"
                className={`mt-3 inline-flex items-center gap-2 text-lg transition hover:text-cyan-300 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                Open CV
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...revealTransition, delay: 0.2 }}
        className="mt-16 flex items-center gap-3 pb-10 text-[11px] uppercase tracking-[0.35em] text-slate-400"
      >
        <ChevronDown size={14} />
        Scroll to explore
      </motion.div>
    </section>
  );
}

export default HeroSection;
