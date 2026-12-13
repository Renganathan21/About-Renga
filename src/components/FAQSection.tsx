import React, { useState } from "react";
import { FAQInfo, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface FAQSectionProps {
  faq: FAQInfo;
  theme: ThemeConfig;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ faq }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="py-20 px-6 relative overflow-hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left mb-10">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            {faq.title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {faq.subtitle}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        <div className="space-y-3">
          {faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-zinc-900/60 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer hover:bg-zinc-100/80 dark:hover:bg-zinc-900 transition-colors"
                >
                  <span className="font-sans text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-50">
                    {item.question}
                  </span>
                  <span className="p-1.5 rounded-md bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-violet-700 dark:text-violet-400 shrink-0">
                    <LucideIcon name={isOpen ? "Minus" : "Plus"} size={15} />
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-2 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed border-t border-zinc-200 dark:border-zinc-800">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
