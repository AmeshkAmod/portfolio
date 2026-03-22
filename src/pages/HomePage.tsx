import { useEffect, useState } from "react";
import { navItems, socialLinks } from "../data/portfolio";
import type { ThemeMode } from "../types/portfolio";
import AboutSection from "../components/AboutSection";
import CareerSection from "../components/CareerSection";
import ContactSection from "../components/ContactSection";
import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import SocialSidebar from "../components/SocialSidebar";
import StackSection from "../components/StackSection";
import WorkSection from "../components/WorkSection";

function HomePage() {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const isDark = theme === "dark";

  useEffect(() => {
    const storedTheme = window.localStorage.getItem("theme");

    if (storedTheme === "light" || storedTheme === "dark") {
      setTheme(storedTheme);
      return;
    }

    setTheme("dark");
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-500 ${
        isDark ? "bg-[#050816] text-white" : "bg-[#f2f5fb] text-slate-950"
      }`}
    >
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(34,211,238,0.16),transparent_24%),radial-gradient(circle_at_82%_18%,rgba(139,92,246,0.2),transparent_22%),radial-gradient(circle_at_55%_78%,rgba(14,165,233,0.12),transparent_25%)]" />
        <div
          className={`absolute inset-0 bg-grid bg-[size:72px_72px] ${
            isDark ? "opacity-[0.08]" : "opacity-[0.06]"
          }`}
        />
      </div>

      <Header theme={theme} setTheme={setTheme} navItems={navItems} />
      <SocialSidebar theme={theme} socialLinks={socialLinks} />

      <main id="top" className="relative z-10">
        <HeroSection theme={theme} />
        <WorkSection theme={theme} />
        <AboutSection theme={theme} />
        <StackSection theme={theme} />
        <CareerSection theme={theme} />
        <ContactSection theme={theme} />
      </main>
    </div>
  );
}

export default HomePage;
