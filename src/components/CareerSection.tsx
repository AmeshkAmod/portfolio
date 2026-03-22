import { motion } from "framer-motion";
import { revealTransition, timeline } from "../data/portfolio";
import type { ThemeMode } from "../types/portfolio";
import SectionLabel from "./SectionLabel";

interface CareerSectionProps {
  theme: ThemeMode;
}

function CareerSection({ theme }: CareerSectionProps) {
  const isDark = theme === "dark";

  return (
    <section
      id="career"
      className={`mx-auto grid w-[min(1360px,calc(100%-1.5rem))] gap-10 border-t py-24 lg:grid-cols-[0.7fr_1.3fr] ${
        isDark ? "border-white/10" : "border-slate-300/70"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={revealTransition}
      >
        <SectionLabel theme={theme}>Career</SectionLabel>
        <h2 className={`font-display text-4xl uppercase tracking-[-0.04em] md:text-6xl ${isDark ? "text-white" : "text-slate-950"}`}>
          Experience
          <span className={`block ${isDark ? "text-white/45" : "text-slate-400"}`}>mapped as a</span>
          <span className="block">clean timeline</span>
        </h2>
      </motion.div>

      <div className="space-y-6">
        {timeline.map((item, index) => (
          <motion.article
            key={`${item.role}-${item.company}`}
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...revealTransition, delay: index * 0.08 }}
            className={`relative rounded-[2rem] border p-7 ${
              isDark ? "border-white/10 bg-white/[0.03]" : "border-slate-300/70 bg-white/70"
            }`}
          >
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className={`text-[11px] uppercase tracking-[0.35em] ${isDark ? "text-cyan-300/80" : "text-sky-700"}`}>
                {item.date}
              </span>
              <span className={`h-px flex-1 ${isDark ? "bg-white/10" : "bg-slate-300/70"}`} />
            </div>
            <h3 className={`font-display text-2xl uppercase tracking-[-0.03em] md:text-4xl ${isDark ? "text-white" : "text-slate-950"}`}>
              {item.role}
            </h3>
            <p className={`mt-2 text-sm uppercase tracking-[0.25em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
              {item.company}
            </p>
            <p className={`mt-5 max-w-2xl text-sm leading-8 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
              {item.summary}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default CareerSection;
