import React from "react";
import { AboutInfo, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface AboutSectionProps {
  about: AboutInfo;
  theme: ThemeConfig;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ about }) => {
  return (
    <section
      id="about"
      className="py-20 px-6 relative overflow-hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left mb-12">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            {about.title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {about.subtitle}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Narrative Column */}
          <div className="md:col-span-7 flex flex-col space-y-5 text-left">
            <h3 className="text-lg sm:text-xl font-semibold text-zinc-900 dark:text-zinc-100 leading-relaxed font-sans">
              {about.introduction}
            </h3>

            {about.description.map((para, index) => (
              <p
                key={index}
                className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed"
              >
                {para}
              </p>
            ))}

            <div className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-xs sm:text-sm font-mono text-zinc-800 dark:text-zinc-200 leading-relaxed max-w-xl mt-2">
              &ldquo;Understand the problem deeply, simplify complexity, and build something reliable.&rdquo;
            </div>
          </div>

          {/* Right Highlights Column */}
          <div className="md:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {about.highlights.map((ach, index) => (
              <div
                key={index}
                className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-zinc-900/50 flex flex-col justify-between text-left hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="p-2.5 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-violet-700 dark:text-violet-400">
                    <LucideIcon name={ach.icon} size={17} />
                  </div>
                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold uppercase">
                    Focus
                  </span>
                </div>

                <div>
                  <div className="font-sans text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
                    {ach.title}
                  </div>
                  {ach.description && (
                    <div className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-sans mt-2 leading-relaxed">
                      {ach.description}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
