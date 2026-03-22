import { motion } from "framer-motion";
import { revealTransition } from "../data/portfolio";
import type { ThemeMode } from "../types/portfolio";
import SectionLabel from "./SectionLabel";

interface AboutSectionProps {
  theme: ThemeMode;
}

function AboutSection({ theme }: AboutSectionProps) {
  const isDark = theme === "dark";

  return (
    <section
      id="about"
      className={`mx-auto grid w-[min(1360px,calc(100%-1.5rem))] gap-8 border-t py-24 lg:grid-cols-[0.8fr_1.2fr] ${
        isDark ? "border-white/10" : "border-slate-300/70"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={revealTransition}
      >
        <SectionLabel theme={theme}>About</SectionLabel>
        <h2 className={`font-display text-4xl uppercase tracking-[-0.04em] md:text-6xl ${isDark ? "text-white" : "text-slate-950"}`}>
          I like software
          <span className={`block ${isDark ? "text-white/45" : "text-slate-400"}`}>that feels</span>
          <span className="block">well considered</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ ...revealTransition, delay: 0.08 }}
        className="grid gap-6 md:grid-cols-2"
      >
        <div className={`rounded-[2rem] border p-7 ${isDark ? "border-white/10 bg-white/[0.03]" : "border-slate-300/70 bg-white/70"}`}>
          <p className={`text-sm leading-8 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            I completed my Bachelor of Computer Science at College of Applied Science
            Vazhakkad and have been shaping my career through internships, project
            builds, and steady backend-focused learning.
          </p>
        </div>
        <div className={`rounded-[2rem] border p-7 ${isDark ? "border-white/10 bg-white/[0.03]" : "border-slate-300/70 bg-white/70"}`}>
          <p className={`text-sm leading-8 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            My interests are in digital transformation, automation, REST-driven
            product systems, and building apps that stay readable, reusable, and
            maintainable under real-world requirements.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

export default AboutSection;
