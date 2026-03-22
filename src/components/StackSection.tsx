import { motion } from "framer-motion";
import { revealTransition, stackGroups } from "../data/portfolio";
import type { ThemeMode } from "../types/portfolio";
import SectionLabel from "./SectionLabel";

interface StackSectionProps {
  theme: ThemeMode;
}

function StackSection({ theme }: StackSectionProps) {
  const isDark = theme === "dark";

  return (
    <section
      id="stack"
      className={`mx-auto w-[min(1360px,calc(100%-1.5rem))] border-t py-24 ${
        isDark ? "border-white/10" : "border-slate-300/70"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={revealTransition}
        className="mb-12"
      >
        <SectionLabel theme={theme}>Stack</SectionLabel>
        <h2 className={`font-display text-4xl uppercase tracking-[-0.04em] md:text-6xl ${isDark ? "text-white" : "text-slate-950"}`}>
          Core tools I use
          <span className={`block ${isDark ? "text-white/45" : "text-slate-400"}`}>to ship modern</span>
          <span className="block">web products</span>
        </h2>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-3">
        {stackGroups.map((group, index) => (
          <motion.article
            key={group.title}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...revealTransition, delay: index * 0.08 }}
            className={`rounded-[2rem] border p-7 ${
              isDark ? "border-white/10 bg-white/[0.03]" : "border-slate-300/70 bg-white/70"
            }`}
          >
            <p className={`text-[11px] uppercase tracking-[0.35em] ${isDark ? "text-cyan-300/80" : "text-sky-700"}`}>
              {group.title}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {group.items.map((item) => (
                <motion.span
                  key={item}
                  whileHover={{ y: -5 }}
                  className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.18em] ${
                    isDark ? "border-white/10 text-slate-200" : "border-slate-300/70 text-slate-700"
                  }`}
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default StackSection;
