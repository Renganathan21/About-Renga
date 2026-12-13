import React from "react";
import { SkillsInfo, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface SkillsSectionProps {
  skills: SkillsInfo;
  theme: ThemeConfig;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ skills }) => {
  return (
    <section
      id="skills"
      className="py-20 px-6 relative overflow-hidden bg-[#fafafa] dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left mb-12">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            {skills.title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {skills.subtitle}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.categories.map((cat) => (
            <div
              key={cat.title}
              className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-left"
            >
              <div className="flex items-center gap-3 mb-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                <div className="p-2.5 rounded-lg bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-violet-700 dark:text-violet-400">
                  <LucideIcon name={cat.icon} size={18} />
                </div>
                <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-50 font-sans">
                  {cat.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-md bg-[#fafafa] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono text-xs font-medium"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
