import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { contactItems, revealTransition } from "../data/portfolio";
import type { ThemeMode } from "../types/portfolio";
import SectionLabel from "./SectionLabel";

interface ContactSectionProps {
  theme: ThemeMode;
}

function ContactSection({ theme }: ContactSectionProps) {
  const isDark = theme === "dark";

  return (
    <section
      id="contact"
      className={`mx-auto w-[min(1360px,calc(100%-1.5rem))] border-t py-24 ${
        isDark ? "border-white/10" : "border-slate-300/70"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={revealTransition}
        className={`grid gap-8 rounded-[2rem] border p-8 lg:grid-cols-[1.1fr_0.9fr] ${
          isDark ? "border-white/10 bg-white/[0.03]" : "border-slate-300/70 bg-white/70"
        }`}
      >
        <div>
          <SectionLabel theme={theme}>Contact</SectionLabel>
          <h2 className={`font-display text-4xl uppercase tracking-[-0.04em] md:text-6xl ${isDark ? "text-white" : "text-slate-950"}`}>
            Let&apos;s build something
            <span className={`block ${isDark ? "text-white/45" : "text-slate-400"}`}>clear, useful,</span>
            <span className="block">and well engineered</span>
          </h2>
          <p className={`mt-6 max-w-xl text-sm leading-8 ${isDark ? "text-slate-300" : "text-slate-600"}`}>
            I&apos;m open to software roles and collaborative
            opportunities where I can contribute to full-stack products and continue
            growing as a developer.
          </p>
        </div>

        <div className="grid gap-4">
          {contactItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith("http") ? "_blank" : undefined}
              rel={item.href.startsWith("http") ? "noreferrer" : undefined}
              className={`group flex items-center justify-between rounded-[1.5rem] border px-5 py-4 transition ${
                isDark
                  ? "border-white/10 hover:border-cyan-300/40 hover:bg-white/[0.04]"
                  : "border-slate-300/70 hover:border-sky-400/50 hover:bg-white"
              }`}
            >
              <div>
                <p className={`text-[11px] uppercase tracking-[0.35em] ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  {item.label}
                </p>
                <p className={`mt-2 text-sm ${isDark ? "text-white" : "text-slate-900"}`}>{item.value}</p>
              </div>
              <ArrowUpRight className="text-slate-500 transition group-hover:text-cyan-300" size={18} />
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

export default ContactSection;
