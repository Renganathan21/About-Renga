import React from "react";
import { TimelineInfo, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface TimelineSectionProps {
  timeline: TimelineInfo;
  theme: ThemeConfig;
}

export const TimelineSection: React.FC<TimelineSectionProps> = ({
  timeline,
}) => {
  return (
    <section
      id="timeline"
      className="py-20 px-6 relative overflow-hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left mb-12">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            {timeline.title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {timeline.subtitle}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {timeline.items.map((item) => (
            <div
              key={`${item.year}-${item.title}`}
              className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-zinc-900/60 text-left flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="px-3 py-1 rounded-md bg-zinc-900 text-white dark:bg-zinc-50 dark:text-zinc-950 font-mono text-xs font-bold">
                    {item.year}
                  </span>
                  <div className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-semibold">
                    <LucideIcon
                      name={item.icon}
                      size={14}
                      className="text-violet-700 dark:text-violet-400"
                    />
                    <span>{item.category}</span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-2">
                  {item.title}
                </h3>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
