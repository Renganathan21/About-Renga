import React, { useState, useEffect } from "react";
import { ContactInfo, SocialLink, ThemeConfig } from "../types";
import { LucideIcon } from "./LucideIcon";

interface ContactSectionProps {
  contact: ContactInfo;
  socials: SocialLink[];
  theme: ThemeConfig;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  contact,
  socials,
}) => {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    siteUrl: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString("en-US", {
          hour12: false,
          timeZone: "Asia/Kolkata",
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleOpenEmailDraft = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = formState.name
      ? `Project inquiry from ${formState.name}`
      : "Project inquiry";
    const lines = [
      formState.name ? `Name: ${formState.name}` : "",
      formState.email ? `Reply Email: ${formState.email}` : "",
      formState.siteUrl ? `Existing site / design link: ${formState.siteUrl}` : "",
      "",
      formState.message || "Hi Renga Nathan,",
    ]
      .filter((line, idx, arr) => line !== "" || (idx > 0 && arr[idx - 1] !== ""))
      .join("\n");

    const mailtoUrl = `mailto:${contact.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(lines)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <section
      id="contact"
      className="py-20 px-6 relative overflow-hidden bg-[#fafafa] dark:bg-zinc-950 transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-start text-left mb-12">
          <div className="font-mono text-xs tracking-widest text-violet-700 dark:text-violet-400 uppercase mb-2 font-semibold">
            Contact
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 font-sans [text-wrap:balance]">
            {contact.title}
          </h2>
          <div className="h-[2px] w-16 bg-violet-700 dark:bg-violet-400 mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Metadata & Direct Email Column */}
          <div className="md:col-span-5 flex flex-col space-y-6 text-left">
            <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed max-w-md">
              {contact.subtitle}
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${contact.email}?subject=${encodeURIComponent(
                  "Project inquiry"
                )}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-violet-700 hover:bg-violet-800 text-white dark:bg-violet-500 dark:hover:bg-violet-400 dark:text-zinc-950 font-mono text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                <LucideIcon name="Mail" size={14} />
                <span>Email Me Directly</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-mono text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                <LucideIcon name={copied ? "Check" : "Copy"} size={14} />
                <span>{copied ? "Copied" : "Copy Email"}</span>
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs max-w-sm pt-2">
              <div className="p-4 bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-lg flex justify-between items-center">
                <span className="text-zinc-500 dark:text-zinc-400 font-semibold">
                  LOCAL TIME:
                </span>
                <span className="text-violet-700 dark:text-violet-400 font-bold">
                  {currentTime} IST
                </span>
              </div>
              <div className="p-4 bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-lg flex justify-between items-center gap-3">
                <span className="text-zinc-500 dark:text-zinc-400 font-semibold">
                  LOCATION:
                </span>
                <span className="text-zinc-900 dark:text-zinc-100 font-semibold text-right">
                  {contact.location}
                </span>
              </div>
              <div className="p-4 bg-white dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 rounded-lg flex justify-between items-center gap-3">
                <span className="text-zinc-500 dark:text-zinc-400 font-semibold">
                  EMAIL:
                </span>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-zinc-900 dark:text-zinc-100 hover:text-violet-700 dark:hover:text-violet-400 font-semibold truncate"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            {socials && socials.length > 0 && (
              <div className="pt-2">
                <div className="text-zinc-500 dark:text-zinc-400 uppercase tracking-wider text-[10px] mb-3 font-mono font-semibold">
                  Profiles
                </div>
                <div className="flex flex-wrap gap-3">
                  {socials.map((soc) => (
                    <a
                      key={soc.platform}
                      href={soc.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 hover:text-violet-700 dark:hover:text-violet-400 font-mono text-xs font-semibold transition-colors"
                    >
                      <LucideIcon
                        name={soc.icon || soc.platform}
                        size={15}
                      />
                      <span>{soc.platform}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Brief Composer */}
          <div className="md:col-span-7 p-6 sm:p-8 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 text-left">
            <form onSubmit={handleOpenEmailDraft} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2 text-left">
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider font-semibold"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) =>
                      setFormState({ ...formState, name: e.target.value })
                    }
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-[#fafafa] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:border-violet-700 dark:focus:border-violet-400 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none transition-colors placeholder-zinc-400 dark:placeholder-zinc-600"
                  />
                </div>

                <div className="space-y-2 text-left">
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider font-semibold"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formState.email}
                    onChange={(e) =>
                      setFormState({ ...formState, email: e.target.value })
                    }
                    placeholder="you@company.com"
                    className="w-full px-4 py-3 bg-[#fafafa] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:border-violet-700 dark:focus:border-violet-400 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none transition-colors placeholder-zinc-400 dark:placeholder-zinc-600"
                  />
                </div>
              </div>

              <div className="space-y-2 text-left">
                <label
                  htmlFor="contact-site"
                  className="block font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider font-semibold"
                >
                  Existing Site or Design Link (Optional)
                </label>
                <input
                  id="contact-site"
                  type="text"
                  value={formState.siteUrl}
                  onChange={(e) =>
                    setFormState({ ...formState, siteUrl: e.target.value })
                  }
                  placeholder="https://..."
                  className="w-full px-4 py-3 bg-[#fafafa] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:border-violet-700 dark:focus:border-violet-400 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none transition-colors placeholder-zinc-400 dark:placeholder-zinc-600"
                />
              </div>

              <div className="space-y-2 text-left">
                <label
                  htmlFor="contact-brief"
                  className="block font-mono text-[10px] text-zinc-600 dark:text-zinc-400 uppercase tracking-wider font-semibold"
                >
                  What You Need &amp; Rough Timing *
                </label>
                <textarea
                  id="contact-brief"
                  required
                  rows={4}
                  value={formState.message}
                  onChange={(e) =>
                    setFormState({ ...formState, message: e.target.value })
                  }
                  placeholder="Share what you need, your rough timing, and any helpful context..."
                  className="w-full px-4 py-3 bg-[#fafafa] dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg focus:border-violet-700 dark:focus:border-violet-400 text-zinc-900 dark:text-zinc-100 text-sm focus:outline-none transition-colors resize-none leading-relaxed placeholder-zinc-400 dark:placeholder-zinc-600"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-50 dark:hover:bg-zinc-200 dark:text-zinc-950 font-mono text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <LucideIcon name="Send" size={14} />
                <span>{contact.ctaText || "Open Email Draft"}</span>
              </button>

              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                Opens your default email client addressed to{" "}
                <span className="font-mono">{contact.email}</span>.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
