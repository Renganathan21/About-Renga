import { useState, useEffect } from "react";
import { MotionConfig } from "motion/react";
import { defaultPortfolio } from "./data/defaultPortfolio";
import { PortfolioData } from "./types";

import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { ServicesSection } from "./components/ServicesSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { AboutSection } from "./components/AboutSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { BooksSection } from "./components/BooksSection";
import { SkillsSection } from "./components/SkillsSection";
import { TimelineSection } from "./components/TimelineSection";
import { ProcessSection } from "./components/ProcessSection";
import { FAQSection } from "./components/FAQSection";
import { ContactSection } from "./components/ContactSection";

export default function App() {
  const [portfolioData] = useState<PortfolioData>(defaultPortfolio);
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  useEffect(() => {
    document.title = portfolioData.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", portfolioData.seo.description);
    }
  }, [portfolioData.seo]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#fafafa] text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50 selection:bg-violet-700 selection:text-white dark:selection:bg-violet-400 dark:selection:text-zinc-950 overflow-x-hidden transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-violet-700 focus:text-white focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>

        <Navbar
          site={portfolioData.site}
          items={portfolioData.navigation}
          isDarkMode={isDarkMode}
          onToggleTheme={() => setIsDarkMode((prev) => !prev)}
        />

        <main id="main-content" className="relative z-10">
          <HeroSection
            hero={portfolioData.hero}
            site={portfolioData.site}
            theme={portfolioData.theme}
          />

          <ServicesSection
            services={portfolioData.services}
            theme={portfolioData.theme}
          />

          <ProjectsSection
            projects={portfolioData.projects}
            theme={portfolioData.theme}
          />

          <AboutSection
            about={portfolioData.about}
            theme={portfolioData.theme}
          />

          <ExperienceSection
            experience={portfolioData.experience}
            theme={portfolioData.theme}
          />

          <BooksSection
            books={portfolioData.books}
            theme={portfolioData.theme}
          />

          <SkillsSection
            skills={portfolioData.skills}
            theme={portfolioData.theme}
          />

          <TimelineSection
            timeline={portfolioData.timeline}
            theme={portfolioData.theme}
          />

          <ProcessSection
            process={portfolioData.workProcess}
            theme={portfolioData.theme}
          />

          {portfolioData.faq && (
            <FAQSection
              faq={portfolioData.faq}
              theme={portfolioData.theme}
            />
          )}

          <ContactSection
            contact={portfolioData.contact}
            socials={portfolioData.socials}
            theme={portfolioData.theme}
          />
        </main>

        <footer className="py-14 px-6 bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 text-left relative z-10 font-mono text-xs text-zinc-600 dark:text-zinc-400 transition-colors duration-200">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-zinc-900 dark:text-zinc-50 font-bold tracking-widest uppercase">
                <span className="w-2 h-2 rounded-full bg-violet-700 dark:bg-violet-400" />
                <span>{portfolioData.footer.brand}</span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 max-w-md font-sans leading-relaxed">
                {portfolioData.footer.description}
              </p>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400 italic">
                &ldquo;{portfolioData.footer.quote}&rdquo;
              </p>
            </div>

            <div className="flex flex-col md:items-end gap-3 text-[11px]">
              <div className="flex flex-wrap gap-4">
                {portfolioData.footer.quickLinks.map((link) => (
                  <a
                    key={link.title}
                    href={link.href}
                    className="hover:text-violet-700 dark:hover:text-violet-400 transition-colors uppercase font-semibold"
                  >
                    {link.title}
                  </a>
                ))}
              </div>
              <div>{portfolioData.footer.copyright.text}</div>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  );
}
