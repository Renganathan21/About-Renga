import React, { useState, useEffect } from "react";
import { NavItem, SiteInfo } from "../types";
import { LucideIcon } from "./LucideIcon";

interface NavbarProps {
  site: SiteInfo;
  items: NavItem[];
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  site,
  items,
  isDarkMode,
  onToggleTheme,
}) => {
  const [activeAnchor, setActiveAnchor] = useState("#home");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 32);

      const sections = items.map((item) => item.href.replace("#", ""));
      let active = "#home";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 130) {
          active = `#${id}`;
        }
      }
      setActiveAnchor(active);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [items]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (href === "#home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveAnchor("#home");
      return;
    }
    const targetId = href.replace("#", "");
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 76,
        behavior: "smooth",
      });
      setActiveAnchor(href);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? "py-3 bg-[#fafafa]/95 dark:bg-zinc-950/95 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800 shadow-2xs"
          : "py-3.5 bg-[#fafafa]/80 dark:bg-zinc-950/80 backdrop-blur-sm border-b border-zinc-200/60 dark:border-zinc-900"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 flex justify-between items-center gap-4">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, "#home")}
          className="font-mono text-xs font-bold tracking-widest text-zinc-900 dark:text-zinc-50 hover:text-violet-700 dark:hover:text-violet-400 transition-colors flex items-center gap-2 whitespace-nowrap shrink-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-400"
        >
          <span className="w-2 h-2 rounded-full bg-violet-700 dark:bg-violet-400" />
          <span>{site.logoText}</span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 p-1 rounded-full border border-zinc-200 dark:border-zinc-800"
        >
          {items.map((item) => {
            const isCurrent = activeAnchor === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                aria-current={isCurrent ? "page" : undefined}
                className={`px-3.5 py-1.5 rounded-full font-mono text-[11px] tracking-wider uppercase transition-colors duration-200 flex items-center gap-1.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-400 ${
                  isCurrent
                    ? "text-white font-semibold bg-zinc-900 dark:bg-zinc-50 dark:text-zinc-950"
                    : "text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                }`}
              >
                <LucideIcon name={item.icon} size={12} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="min-h-[40px] min-w-[40px] p-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer text-zinc-800 dark:text-zinc-200 flex items-center justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-400"
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-pressed={isDarkMode}
          >
            <LucideIcon name={isDarkMode ? "Sun" : "Moon"} size={15} />
          </button>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="hidden lg:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-violet-700 hover:bg-violet-800 text-white dark:bg-violet-500 dark:hover:bg-violet-400 dark:text-zinc-950 font-mono text-[11px] font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-400"
          >
            <span>Discuss a project</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden min-h-[40px] min-w-[40px] p-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 flex items-center justify-center cursor-pointer"
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
          >
            <LucideIcon name={mobileMenuOpen ? "X" : "Menu"} size={16} />
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden mt-3 mx-5 p-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-md flex flex-col gap-1"
        >
          {items.map((item) => {
            const isCurrent = activeAnchor === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`px-3 py-2.5 rounded-lg font-mono text-xs uppercase tracking-wider flex items-center gap-2 ${
                  isCurrent
                    ? "bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950 font-bold"
                    : "text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                }`}
              >
                <LucideIcon name={item.icon} size={13} />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
