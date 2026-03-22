import type { SocialLink, ThemeMode } from "../types/portfolio";

interface SocialSidebarProps {
  theme: ThemeMode;
  socialLinks: SocialLink[];
}

function SocialSidebar({ theme, socialLinks }: SocialSidebarProps) {
  const isDark = theme === "dark";

  return (
    <aside className="fixed bottom-8 left-6 z-30 hidden flex-col gap-4 xl:flex">
      {socialLinks.map((item) => {
        const Icon = item.icon;

        return (
          <a
            key={item.label}
            href={item.href}
            target={item.href.startsWith("http") ? "_blank" : undefined}
            rel={item.href.startsWith("http") ? "noreferrer" : undefined}
            className={`group flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur transition hover:-translate-y-1 hover:border-cyan-300/50 hover:text-cyan-300 ${
              isDark
                ? "border-white/10 bg-white/5 text-slate-300"
                : "border-slate-300/70 bg-white/80 text-slate-700"
            }`}
            aria-label={item.label}
          >
            <Icon size={18} />
          </a>
        );
      })}
    </aside>
  );
}

export default SocialSidebar;
