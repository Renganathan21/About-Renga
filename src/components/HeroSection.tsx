import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { HeroInfo, SiteInfo, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface HeroSectionProps {
  hero: HeroInfo;
  site: SiteInfo;
  theme: ThemeConfig;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  hero,
  site,
}) => {
  const [typedText, setTypedText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    const currentWord = hero.typingWords[wordIndex] || "";
    let timer: ReturnType<typeof setTimeout>;

    const handleType = () => {
      if (isDeleting) {
        setTypedText((prev) => prev.slice(0, -1));
        if (typedText === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % hero.typingWords.length);
        }
      } else {
        setTypedText(currentWord.slice(0, typedText.length + 1));
        if (typedText === currentWord) {
          timer = setTimeout(() => setIsDeleting(true), 1500);
          return;
        }
      }
    };

    const speed = isDeleting ? 40 : 90;
    timer = setTimeout(handleType, speed);

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, wordIndex, hero.typingWords]);

  return (
    <section
      id="home"
      className="relative min-h-[85vh] flex flex-col justify-center items-center px-6 pt-28 pb-16 overflow-hidden border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Content Column */}
        <div className="md:col-span-7 flex flex-col items-start space-y-6 text-left">
          <p className="font-mono text-xs sm:text-[13px] tracking-wide text-violet-700 dark:text-violet-400 uppercase font-semibold">
            {hero.badgeText}
          </p>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="font-sans text-3xl sm:text-5xl xl:text-[54px] font-bold tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.1] [text-wrap:balance]"
            >
              {hero.headline}
            </motion.h1>

            <div className="font-mono text-sm sm:text-base text-zinc-600 dark:text-zinc-400 flex items-center min-h-[28px]">
              <span className="text-violet-700 dark:text-violet-400 font-bold mr-2">
                &gt;
              </span>
              <span>Focused on </span>
              <span className="text-zinc-900 dark:text-zinc-100 font-semibold ml-1.5 underline decoration-violet-700 dark:decoration-violet-400 decoration-2 underline-offset-4">
                {typedText || hero.typingWords[0]}
              </span>
            </div>
          </div>

          <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg leading-relaxed max-w-2xl">
            {hero.subheadline}
          </p>

          {/* Grounded Role & Location Metadata */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-4 border-t border-zinc-200 dark:border-zinc-800 w-full max-w-2xl text-left">
            <div>
              <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 tracking-wider uppercase font-semibold">
                ROLE
              </div>
              <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mt-1">
                {site.currentRole}
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 tracking-wider uppercase font-semibold">
                FOCUS
              </div>
              <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mt-1">
                Websites, Web Apps &amp; AI
              </div>
            </div>
            <div>
              <div className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400 tracking-wider uppercase font-semibold">
                LOCATION
              </div>
              <div className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 mt-1">
                {site.location}
              </div>
            </div>
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3.5 pt-2 w-full">
            {hero.ctas.map((cta) => {
              const isPrimary = cta.type === "primary";
              const isAccent = cta.type === "accent";

              return (
                <a
                  key={cta.label}
                  href={cta.href}
                  className={`px-5 py-3 rounded-full font-mono text-xs tracking-wider uppercase transition-colors duration-200 flex items-center gap-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-700 dark:focus-visible:outline-violet-400 ${
                    isPrimary
                      ? "bg-violet-700 text-white font-semibold hover:bg-violet-800 dark:bg-violet-500 dark:text-zinc-950 dark:hover:bg-violet-400"
                      : isAccent
                      ? "bg-violet-50 text-violet-800 border border-violet-200 hover:bg-violet-100 font-semibold dark:bg-zinc-900 dark:text-violet-300 dark:border-zinc-700 dark:hover:border-violet-400"
                      : "bg-white text-zinc-900 border border-zinc-300 hover:bg-zinc-100 font-semibold dark:bg-zinc-900 dark:text-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-800"
                  }`}
                >
                  <LucideIcon name={cta.icon} size={14} />
                  <span>{cta.label}</span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Right Circular Portrait Frame */}
        <div className="md:col-span-5 flex justify-center md:justify-end items-center relative">
          <motion.div
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-88 lg:h-88 rounded-full overflow-hidden border border-zinc-200 dark:border-zinc-800 p-2 bg-white dark:bg-zinc-900 shadow-lg"
          >
            <div className="w-full h-full rounded-full overflow-hidden relative bg-zinc-100 dark:bg-zinc-950 flex items-center justify-center">
              {!hasImageError && hero.profileImage ? (
                <img
                  src={hero.profileImage}
                  alt={site.title}
                  referrerPolicy="no-referrer"
                  onError={() => setHasImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="flex flex-col items-center justify-center space-y-3 p-8 w-full h-full rounded-full bg-zinc-100 dark:bg-zinc-900 text-center">
                  <div className="w-20 h-20 rounded-full border border-violet-300 dark:border-violet-500/30 flex items-center justify-center bg-white dark:bg-zinc-950">
                    <span className="text-3xl font-bold text-violet-700 dark:text-violet-400 font-sans">
                      RN
                    </span>
                  </div>
                  <div className="font-mono text-[11px] tracking-widest text-violet-700 dark:text-violet-400 font-bold uppercase">
                    RENGA NATHAN
                  </div>
                </div>
              )}
            </div>

            <div className="absolute inset-0 rounded-full border border-dashed border-violet-700/20 dark:border-violet-400/20 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
