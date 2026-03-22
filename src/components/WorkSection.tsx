import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects, revealTransition } from "../data/portfolio";
import type { ThemeMode } from "../types/portfolio";
import SectionLabel from "./SectionLabel";

interface WorkSectionProps {
  theme: ThemeMode;
}

function WorkSection({ theme }: WorkSectionProps) {
  const isDark = theme === "dark";

  return (
    <section
      id="work"
      className={`mx-auto w-[min(1360px,calc(100%-1.5rem))] border-t py-24 ${
        isDark ? "border-white/10" : "border-slate-300/70"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={revealTransition}
        className="mb-14 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]"
      >
        <div>
          <SectionLabel theme={theme}>Selected Work</SectionLabel>
          <h2 className={`font-display text-4xl uppercase tracking-[-0.04em] md:text-6xl ${isDark ? "text-white" : "text-slate-950"}`}>
            Work that blends
            <span className={`block ${isDark ? "text-white/45" : "text-slate-400"}`}>backend depth</span>
            <span className="block">with product clarity</span>
          </h2>
        </div>
        <p className={`max-w-2xl text-sm leading-8 lg:pt-16 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
        
        </p>
      </motion.div>

      <div className="space-y-8">
        {featuredProjects.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ ...revealTransition, delay: index * 0.08 }}
            className={`group grid gap-6 rounded-[2rem] border p-6 backdrop-blur transition md:grid-cols-[0.2fr_0.45fr_0.35fr] md:p-8 ${
              isDark
                ? "border-white/10 bg-white/[0.03] hover:border-cyan-300/30 hover:bg-white/[0.05]"
                : "border-slate-300/70 bg-white/70 hover:border-sky-400/50"
            }`}
          >
            <div className="flex items-start justify-between md:block">
              <span className={`font-mono text-xs tracking-[0.4em] ${isDark ? "text-cyan-300/80" : "text-sky-700"}`}>
                {project.index}
              </span>
              <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{project.year}</span>
            </div>

            <div>
              <h3 className={`font-display text-3xl uppercase tracking-[-0.04em] md:text-5xl ${isDark ? "text-white" : "text-slate-950"}`}>
                {project.title}
              </h3>
              <p className={`mt-4 max-w-xl text-sm leading-8 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
                {project.description}
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full border px-3 py-2 text-[11px] uppercase tracking-[0.18em] ${
                      isDark ? "border-white/10 text-slate-300" : "border-slate-300/70 text-slate-700"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href={project.linkHref}
                target={project.linkHref.startsWith("http") ? "_blank" : undefined}
                rel={project.linkHref.startsWith("http") ? "noreferrer" : undefined}
                className={`inline-flex items-center gap-2 text-sm uppercase tracking-[0.25em] transition hover:text-cyan-300 ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {project.linkLabel}
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export default WorkSection;
