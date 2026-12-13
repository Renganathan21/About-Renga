import React from "react";
import { WorkProcess, ThemeConfig } from "../types";

interface ProcessSectionProps {
  process: WorkProcess;
  theme: ThemeConfig;
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ process }) => {
  return (
    <section
      id="process"
      className="py-20 px-6 relative overflow-hidden bg-[#fafafa] dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left mb-12">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            Workflow
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {process.title}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {process.steps.map((step) => (
            <div
              key={step.step}
              className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-left"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-violet-50 dark:bg-zinc-950 border border-violet-200 dark:border-zinc-800 text-violet-700 dark:text-violet-400">
                  STEP 0{step.step}
                </span>
              </div>
              <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
