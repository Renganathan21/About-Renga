import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ProjectsInfo, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface ProjectsSectionProps {
  projects: ProjectsInfo;
  theme: ThemeConfig;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects,
}) => {
  const [activeProjectIndex, setActiveProjectIndex] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeTab, setActiveTab] = useState<"overview" | "challenge-solution">(
    "overview"
  );

  const filteredProjects = projects.featured.filter(
    (proj) =>
      selectedCategory === "All" ||
      proj.category.toLowerCase() === selectedCategory.toLowerCase()
  );

  const currentProject =
    filteredProjects[activeProjectIndex] ||
    filteredProjects[0] ||
    projects.featured[0];

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setActiveProjectIndex(0);
    setActiveTab("overview");
  };

  return (
    <section
      id="projects"
      className="py-20 px-6 relative bg-[#fafafa] dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800/80 transition-colors duration-200"
    >
      <span id="work" className="sr-only" aria-hidden="true" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-10">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            {projects.title}
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {projects.subtitle}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-4 justify-start">
          {projects.categories.map((cat) => {
            const isActive =
              selectedCategory.toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`px-4 py-2 rounded-md text-xs font-mono tracking-wider transition-colors duration-200 uppercase cursor-pointer ${
                  isActive
                    ? "bg-zinc-900 text-white font-semibold dark:bg-zinc-50 dark:text-zinc-950"
                    : "bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white border border-zinc-200 dark:border-zinc-800"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 border border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-900/50 text-zinc-600 dark:text-zinc-400 font-mono text-xs">
            No projects found in this category.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* Left Directory Selector */}
            <div className="md:col-span-5 lg:col-span-4 flex flex-col space-y-2.5 text-left md:max-h-[680px] md:overflow-y-auto md:pr-1">
              <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 font-semibold tracking-wider uppercase mb-1">
                Project Directory
              </span>
              {filteredProjects.map((proj, idx) => {
                const isSelected =
                  currentProject && currentProject.id === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => {
                      const foundIdx = filteredProjects.findIndex(
                        (p) => p.id === proj.id
                      );
                      if (foundIdx !== -1) {
                        setActiveProjectIndex(foundIdx);
                        setActiveTab("overview");
                      }
                    }}
                    aria-pressed={isSelected}
                    className={`p-4 rounded-xl text-left border font-mono transition-colors duration-200 w-full cursor-pointer ${
                      isSelected
                        ? "border-violet-700 dark:border-violet-400 bg-white dark:bg-zinc-900 shadow-xs"
                        : "border-zinc-200 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/40 hover:border-zinc-300 dark:hover:border-zinc-700"
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1 gap-2">
                      <span
                        className={`text-[10px] font-semibold ${
                          isSelected
                            ? "text-violet-700 dark:text-violet-400"
                            : "text-zinc-500 dark:text-zinc-400"
                        }`}
                      >
                        {idx + 1 < 10 ? `0${idx + 1}` : idx + 1} ·{" "}
                        {proj.status.toUpperCase()}
                      </span>
                      {isSelected && (
                        <span className="w-2 h-2 rounded-full bg-violet-700 dark:bg-violet-400 shrink-0" />
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-zinc-50 tracking-wide font-sans">
                      {proj.title}
                    </div>
                    <div className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1 font-medium">
                      {proj.category} · {proj.year || "Active"}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Detail Showcase (sticky side-by-side on md+) */}
            <div className="md:col-span-7 lg:col-span-8 md:sticky md:top-24 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 overflow-hidden text-left flex flex-col shadow-xs">
              {/* Top Status Bar */}
              <div className="px-6 sm:px-8 py-4 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-3 justify-between items-center font-mono text-xs">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-2.5 py-1 rounded-md bg-violet-50 dark:bg-violet-950/60 border border-violet-200 dark:border-violet-800 text-violet-700 dark:text-violet-300 font-semibold uppercase text-[11px]">
                    {currentProject.status}
                  </span>
                  <span className="text-zinc-500 dark:text-zinc-400 uppercase text-[11px]">
                    {currentProject.category}
                  </span>
                </div>
                {currentProject.role && (
                  <div className="text-[11px] text-zinc-700 dark:text-zinc-300 font-medium">
                    Role: {currentProject.role}
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  {/* Sub Tab Switcher */}
                  <div
                    role="tablist"
                    aria-label="Project details"
                    className="flex border-b border-zinc-200 dark:border-zinc-800 mb-6 font-mono text-xs"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={activeTab === "overview"}
                      onClick={() => setActiveTab("overview")}
                      className={`pb-3 pr-5 transition-colors border-b-2 cursor-pointer ${
                        activeTab === "overview"
                          ? "border-violet-700 text-violet-700 dark:border-violet-400 dark:text-violet-400 font-bold"
                          : "border-transparent text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                      }`}
                    >
                      OVERVIEW
                    </button>
                    {(currentProject.challenge || currentProject.solution) && (
                      <button
                        type="button"
                        role="tab"
                        aria-selected={activeTab === "challenge-solution"}
                        onClick={() => setActiveTab("challenge-solution")}
                        className={`pb-3 px-5 transition-colors border-b-2 cursor-pointer ${
                          activeTab === "challenge-solution"
                            ? "border-violet-700 text-violet-700 dark:border-violet-400 dark:text-violet-400 font-bold"
                            : "border-transparent text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-200"
                        }`}
                      >
                        CHALLENGE &amp; SOLUTION
                      </button>
                    )}
                  </div>

                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentProject.id + "-" + activeTab}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.16 }}
                      className="space-y-6"
                    >
                      {activeTab === "overview" && (
                        <>
                          <div>
                            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight mb-2.5">
                              {currentProject.title}
                            </h3>
                            <p className="text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed">
                              {currentProject.description}
                            </p>
                          </div>

                          {currentProject.proof &&
                            currentProject.proof.length > 0 && (
                              <div className="p-4 rounded-lg bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800">
                                <div className="font-mono text-[10px] text-violet-700 dark:text-violet-400 uppercase tracking-wider mb-2.5 font-semibold">
                                  Verified Proof
                                </div>
                                <ul className="space-y-2 text-xs sm:text-sm text-zinc-800 dark:text-zinc-200">
                                  {currentProject.proof.map((item) => (
                                    <li
                                      key={item}
                                      className="flex items-start gap-2"
                                    >
                                      <span className="text-violet-700 dark:text-violet-400 font-bold shrink-0">
                                        ✓
                                      </span>
                                      <span className="leading-relaxed">
                                        {item}
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                          {currentProject.features &&
                            currentProject.features.length > 0 && (
                              <div>
                                <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2.5 font-semibold">
                                  Key Capabilities
                                </div>
                                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
                                  {currentProject.features.map((feat) => (
                                    <li
                                      key={feat}
                                      className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300"
                                    >
                                      <span className="text-violet-700 dark:text-violet-400 font-bold shrink-0">
                                        ✓
                                      </span>
                                      <span>{feat}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}

                          {currentProject.technologies &&
                            currentProject.technologies.length > 0 && (
                              <div>
                                <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2 font-semibold">
                                  Tech Stack
                                </div>
                                <div className="flex flex-wrap gap-2">
                                  {currentProject.technologies.map((t) => (
                                    <span
                                      key={t}
                                      className="px-2.5 py-1 rounded bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs font-mono"
                                    >
                                      {t}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )}
                        </>
                      )}

                      {activeTab === "challenge-solution" && (
                        <>
                          {currentProject.challenge && (
                            <div>
                              <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2 font-semibold">
                                Challenge
                              </div>
                              <p className="text-zinc-800 dark:text-zinc-200 text-sm sm:text-base leading-relaxed p-4 rounded-lg bg-zinc-50 dark:bg-zinc-950/70 border border-zinc-200 dark:border-zinc-800">
                                {currentProject.challenge}
                              </p>
                            </div>
                          )}

                          {currentProject.solution && (
                            <div>
                              <div className="font-mono text-[10px] text-violet-700 dark:text-violet-400 uppercase tracking-wider mb-2 font-semibold">
                                Solution
                              </div>
                              <p className="text-zinc-800 dark:text-zinc-200 text-sm sm:text-base leading-relaxed p-4 rounded-lg bg-violet-50/50 dark:bg-zinc-950/70 border border-violet-200 dark:border-violet-900/60">
                                {currentProject.solution}
                              </p>
                            </div>
                          )}

                          {currentProject.responsibilities &&
                            currentProject.responsibilities.length > 0 && (
                              <div>
                                <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-2.5 font-semibold">
                                  Contribution &amp; Responsibilities
                                </div>
                                <ul className="space-y-1.5 text-xs sm:text-sm">
                                  {currentProject.responsibilities.map((r) => (
                                    <li
                                      key={r}
                                      className="flex items-start gap-2 text-zinc-700 dark:text-zinc-300"
                                    >
                                      <span className="text-violet-700 dark:text-violet-400 font-bold font-mono shrink-0">
                                        &raquo;
                                      </span>
                                      <span>{r}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                        </>
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Bottom Links Row (renders links only when verified URLs exist) */}
                <div className="mt-8 pt-5 border-t border-zinc-200 dark:border-zinc-800 flex flex-wrap gap-4 items-center justify-between text-xs font-mono">
                  <div className="text-zinc-500 dark:text-zinc-400 text-[11px] font-medium">
                    STATUS: {currentProject.status.toUpperCase()}
                  </div>

                  {(currentProject.github || currentProject.demo) && (
                    <div className="flex flex-wrap gap-4">
                      {currentProject.github && (
                        <a
                          href={currentProject.github}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-zinc-800 hover:text-violet-700 dark:text-zinc-200 dark:hover:text-violet-400 transition-colors font-semibold"
                        >
                          <LucideIcon name="Github" size={14} />
                          <span>VIEW REPO</span>
                        </a>
                      )}
                      {currentProject.demo && (
                        <a
                          href={currentProject.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-1.5 text-violet-700 hover:text-violet-900 dark:text-violet-400 dark:hover:text-violet-300 transition-colors font-bold"
                        >
                          <LucideIcon name="ExternalLink" size={14} />
                          <span>OPEN LIVE DEMO</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Compact More Work Section */}
        {projects.secondary && projects.secondary.length > 0 && (
          <div className="mt-14 pt-12 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight mb-6 font-sans">
              {projects.moreWorkTitle || "More work"}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {projects.secondary.map((item) => (
                <article
                  key={item.id}
                  className="p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/50 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="font-mono text-[11px] text-violet-700 dark:text-violet-400 font-semibold uppercase mb-1.5">
                      {item.status}
                    </div>
                    <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-50 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                      {item.summary}
                    </p>

                    {item.architecture && (
                      <dl className="mt-4 pt-3 border-t border-zinc-200 dark:border-zinc-800 space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                        <div>
                          <dt className="font-mono font-semibold text-zinc-900 dark:text-zinc-200 inline">
                            UI:{" "}
                          </dt>
                          <dd className="inline">{item.architecture.ui}</dd>
                        </div>
                        <div>
                          <dt className="font-mono font-semibold text-zinc-900 dark:text-zinc-200 inline">
                            API:{" "}
                          </dt>
                          <dd className="inline">{item.architecture.api}</dd>
                        </div>
                        <div>
                          <dt className="font-mono font-semibold text-zinc-900 dark:text-zinc-200 inline">
                            DB:{" "}
                          </dt>
                          <dd className="inline">
                            {item.architecture.persistence}
                          </dd>
                        </div>
                      </dl>
                    )}
                  </div>

                  <div className="space-y-3 pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 font-mono text-[11px] text-zinc-700 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {(item.demo || item.github) && (
                      <div className="flex flex-wrap gap-4 pt-1 font-mono text-xs">
                        {item.demo && (
                          <a
                            href={item.demo}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-violet-700 hover:text-violet-900 dark:text-violet-400 dark:hover:text-violet-300"
                          >
                            <span>LIVE SITE</span>
                            <LucideIcon name="ArrowUpRight" size={13} />
                          </a>
                        )}
                        {item.github && (
                          <a
                            href={item.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-semibold text-zinc-700 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
                          >
                            <span>SOURCE CODE</span>
                            <LucideIcon name="ArrowUpRight" size={13} />
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
