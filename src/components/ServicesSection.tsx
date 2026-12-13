import React from "react";
import { ServicesInfo, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface ServicesSectionProps {
  services: ServicesInfo;
  theme: ThemeConfig;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  services,
}) => {
  return (
    <section
      id="services"
      className="py-20 px-6 relative overflow-hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left mb-12">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            {services.title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {services.subtitle}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {services.items.map((srv) => (
            <div
              key={srv.id}
              className="p-7 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-zinc-900/60 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200 flex flex-col justify-between text-left h-full"
            >
              <div>
                <div className="mb-5">
                  <div className="p-3 w-fit rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-violet-700 dark:text-violet-400">
                    <LucideIcon name={srv.icon} size={20} />
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h3 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight font-sans">
                    {srv.title}
                  </h3>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed">
                    {srv.description}
                  </p>
                </div>

                {srv.features && srv.features.length > 0 && (
                  <div className="mt-5 pt-5 border-t border-zinc-200 dark:border-zinc-800 space-y-2.5">
                    <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold tracking-wider uppercase">
                      Scope &amp; Deliverables
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-[13px]">
                      {srv.features.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300 leading-relaxed"
                        >
                          <span className="text-violet-700 dark:text-violet-400 font-bold shrink-0">
                            ✓
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex justify-end">
                <a
                  href="#contact"
                  className="font-mono text-[11px] tracking-wider text-violet-700 hover:text-violet-900 dark:text-violet-400 dark:hover:text-violet-300 flex items-center gap-1.5 transition-colors uppercase font-semibold"
                >
                  <span>Discuss Scope</span>
                  <LucideIcon name="ArrowRight" size={12} />
                </a>
              </div>
            </div>
          ))}
        </div>

        {services.closingNote && (
          <p className="mt-8 text-sm sm:text-base font-medium text-zinc-700 dark:text-zinc-300">
            {services.closingNote}
          </p>
        )}
      </div>
    </section>
  );
};
