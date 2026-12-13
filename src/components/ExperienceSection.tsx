import React from "react";
import { ExperienceInfo, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface ExperienceSectionProps {
  experience: ExperienceInfo;
  theme: ThemeConfig;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({
  experience,
}) => {
  return (
    <section
      id="experience"
      className="py-20 px-6 relative overflow-hidden bg-[#fafafa] dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left mb-12">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            {experience.title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {experience.subtitle}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        <div className="space-y-8">
          {experience.items.map((exp) => (
            <div
              key={exp.id}
              className="p-6 sm:p-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 shadow-2xs text-left"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-violet-700 dark:text-violet-400 shrink-0">
                    <LucideIcon name="Building2" size={22} />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50">
                        {exp.position}
                      </h3>
                      {exp.current && (
                        <span className="px-2.5 py-0.5 rounded-full bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 font-mono text-[10px] font-semibold uppercase">
                          Current
                        </span>
                      )}
                    </div>
                    <div className="text-sm font-semibold text-violet-700 dark:text-violet-400 mt-1">
                      {exp.company} · {exp.employmentType} ({exp.workMode})
                    </div>
                  </div>
                </div>

                <div className="font-mono text-xs text-zinc-600 dark:text-zinc-400 md:text-right space-y-1">
                  <div className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {exp.duration} ({exp.experience})
                  </div>
                  <div>{exp.location}</div>
                </div>
              </div>

              <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed my-6">
                {exp.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-7">
                  <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-semibold mb-3">
                    Key Responsibilities
                  </div>
                  <ul className="space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                    {exp.responsibilities.map((resp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="text-violet-700 dark:text-violet-400 font-bold shrink-0">
                          ✓
                        </span>
                        <span className="leading-relaxed">{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-5 space-y-6">
                  <div>
                    <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-semibold mb-2.5">
                      Internal Systems &amp; Modules Built
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {exp.projects.map((proj) => (
                        <span
                          key={proj}
                          className="px-2.5 py-1 rounded-md bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 font-mono text-xs"
                        >
                          {proj}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[11px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider font-semibold mb-2.5">
                      Technologies Used
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded bg-zinc-100 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-mono text-xs"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
