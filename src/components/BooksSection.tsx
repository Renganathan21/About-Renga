import React from "react";
import { BooksInfo, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface BooksSectionProps {
  books: BooksInfo;
  theme: ThemeConfig;
}

export const BooksSection: React.FC<BooksSectionProps> = ({ books }) => {
  return (
    <section
      id="books"
      className="py-20 px-6 relative overflow-hidden bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left mb-12">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            {books.title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {books.subtitle}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {books.items.map((book) => (
            <article
              key={book.id}
              className="rounded-xl border border-zinc-200 dark:border-zinc-800 bg-[#fafafa] dark:bg-zinc-900/60 p-6 flex flex-col justify-between text-left hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-zinc-200 dark:border-zinc-800">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-lg bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-violet-700 dark:text-violet-400">
                      <LucideIcon name="BookOpen" size={16} />
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-600 dark:text-zinc-400 font-semibold">
                      {book.type}
                    </span>
                  </div>

                  <span
                    className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] font-semibold uppercase ${
                      book.published
                        ? "bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800"
                        : "bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700"
                    }`}
                  >
                    {book.status}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight mb-2">
                  {book.title}
                </h3>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {book.genre.map((g) => (
                    <span
                      key={g}
                      className="px-2 py-0.5 rounded bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-[10px] text-zinc-700 dark:text-zinc-300"
                    >
                      {g}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-4">
                  {book.description}
                </p>

                {book.published && (
                  <div className="text-xs font-mono text-zinc-600 dark:text-zinc-400 space-y-1">
                    {book.publishYear && <div>Published: {book.publishYear}</div>}
                    {book.pages && <div>Length: {book.pages} pages</div>}
                    {book.language && <div>Language: {book.language}</div>}
                  </div>
                )}

                {typeof book.progress === "number" && !book.published && (
                  <div className="mt-4">
                    <div className="flex justify-between font-mono text-[11px] text-zinc-600 dark:text-zinc-400 mb-1.5">
                      <span>Draft Progress</span>
                      <span className="font-bold text-zinc-900 dark:text-zinc-100">
                        {book.progress}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full bg-violet-700 dark:bg-violet-400 rounded-full"
                        style={{ width: `${book.progress}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {book.purchaseLinks?.amazon && (
                <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-3">
                  <a
                    href={book.purchaseLinks.amazon}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-50 dark:hover:bg-zinc-200 dark:text-zinc-950 font-mono text-xs font-semibold uppercase transition-colors"
                  >
                    <span>Amazon / Kindle</span>
                    <LucideIcon name="ExternalLink" size={13} />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
