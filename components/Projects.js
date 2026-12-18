"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  Globe,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
} from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { FEATURED_PROJECT, PROJECTS } from "@/lib/constants";

const FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "live", label: "Live Websites & Apps" },
  { id: "studies", label: "Engineering Case Studies" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const showFeatured = filter === "all" || filter === "live";
  const filteredProjects = PROJECTS.filter((project) => {
    if (filter === "all") return true;
    if (filter === "live") return Boolean(project.url);
    return !project.url;
  });

  return (
    <section id="projects" className="py-24 sm:py-32 border-t border-line/60">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-10">
          <div>
            <p className="font-mono text-accent text-xs uppercase tracking-widest mb-2">
              Selected Work
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Live Products &amp; Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="inline-flex flex-wrap gap-1.5 bg-surface/80 border border-line p-1.5 rounded-2xl"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`font-mono text-xs px-3.5 py-2 rounded-xl transition-colors ${
                    active
                      ? "bg-accent text-[#151208] font-medium"
                      : "text-muted hover:text-fg"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {showFeatured && (
          <Reveal className="mb-8">
            <motion.article
              whileHover={{ y: -3 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="rounded-3xl border border-accent/35 bg-gradient-to-br from-surface via-bg2 to-bg overflow-hidden shadow-[0_24px_70px_-28px_rgba(240,180,41,0.22)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 sm:px-8 py-4 border-b border-line bg-bg/60">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                  </div>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-muted bg-surface border border-line px-3 py-1 rounded-full">
                    <Globe size={12} className="text-accent" />
                    {FEATURED_PROJECT.domain}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-green-400 bg-green-400/10 border border-green-400/25 px-2.5 py-1 rounded-full">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulseDot" />
                    LIVE DEMO
                  </span>
                  <span className="font-mono text-[11px] text-accent bg-accent/10 border border-accent/30 px-2.5 py-1 rounded-full">
                    Featured Build
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-9 grid lg:grid-cols-[1.25fr_0.95fr] gap-8 items-start">
                <div>
                  <p className="font-mono text-accent text-xs uppercase tracking-wider">
                    {FEATURED_PROJECT.category}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-semibold text-fg mt-2">
                    {FEATURED_PROJECT.title}
                  </h3>
                  <p className="font-mono text-accent/90 text-[12.5px] mt-2.5">
                    Challenge: {FEATURED_PROJECT.challenge}
                  </p>
                  <p className="text-muted text-[15.5px] leading-relaxed mt-3.5 max-w-[58ch]">
                    {FEATURED_PROJECT.description}
                  </p>

                  <ul className="grid sm:grid-cols-2 gap-2.5 mt-6">
                    {FEATURED_PROJECT.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-[13.5px] text-fg/85 bg-bg/60 border border-line/80 rounded-xl px-3.5 py-2.5"
                      >
                        <ShieldCheck size={15} className="text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-6">
                    {FEATURED_PROJECT.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[12px] border border-line bg-bg/70 text-muted px-3 py-1 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-accent/30 bg-bg/90 p-5 sm:p-6 space-y-5">
                  <div>
                    <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-wider">
                      <KeyRound size={14} />
                      {FEATURED_PROJECT.credentials.label}
                    </div>
                    <p className="text-xs text-muted mt-1.5 leading-relaxed">
                      Use these credentials on the live HRMS login screen to test employee check-in,
                      attendance, and admin dashboard modules.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="rounded-xl border border-line bg-surface/75 px-3.5 py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                          <Mail size={11} className="text-accent" />
                          Check-in Email
                        </div>
                        <div className="font-mono text-sm text-fg truncate mt-0.5">
                          {FEATURED_PROJECT.credentials.email}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(FEATURED_PROJECT.credentials.email, "hrms-email")
                        }
                        className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11.5px] px-3 py-1.5 rounded-lg border border-line hover:border-accent/50 bg-bg text-fg transition-colors"
                      >
                        {copiedField === "hrms-email" ? (
                          <>
                            <Check size={12} className="text-green-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>

                    <div className="rounded-xl border border-line bg-surface/75 px-3.5 py-3 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] text-muted">
                          <Lock size={11} className="text-accent" />
                          Password
                        </div>
                        <div className="font-mono text-sm text-fg truncate mt-0.5">
                          {FEATURED_PROJECT.credentials.password}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(FEATURED_PROJECT.credentials.password, "hrms-pass")
                        }
                        className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11.5px] px-3 py-1.5 rounded-lg border border-line hover:border-accent/50 bg-bg text-fg transition-colors"
                      >
                        {copiedField === "hrms-pass" ? (
                          <>
                            <Check size={12} className="text-green-400" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy size={12} />
                            Copy
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <a
                    href={FEATURED_PROJECT.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 font-mono text-sm font-medium px-5 py-3 rounded-xl bg-accent text-[#151208] hover:bg-accent-soft transition-colors"
                  >
                    Open Live HRMS Demo
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </div>
            </motion.article>
          </Reveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08} className="h-full">
              <motion.article
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="h-full flex flex-col justify-between group border border-line hover:border-accent/45 rounded-2xl overflow-hidden bg-gradient-to-b from-surface/75 to-bg transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 px-6 py-3.5 border-b border-line/80 bg-bg/50">
                    <span className="font-mono text-[11.5px] text-accent">{p.category}</span>
                    {p.domain ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-muted">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                        {p.domain}
                      </span>
                    ) : (
                      <span className="font-mono text-[11.5px] text-muted">Architecture</span>
                    )}
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl sm:text-2xl font-semibold text-fg group-hover:text-accent transition-colors">
                      {p.title}
                    </h3>
                    <p className="font-mono text-accent/90 text-[12px] mt-2">
                      Challenge: {p.challenge}
                    </p>
                    <p className="text-muted text-[14.5px] leading-relaxed mt-3">{p.description}</p>

                    <div className="flex flex-wrap gap-2 mt-5">
                      {p.tech.map((t) => (
                        <span
                          key={t}
                          className="font-mono text-[11.5px] border border-line group-hover:border-accent/30 bg-bg/70 text-muted group-hover:text-fg/90 px-3 py-1 rounded-full transition-colors"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-5 border-t border-line/70 flex items-center justify-between gap-4 flex-wrap bg-bg/35">
                  <div className="flex gap-6 flex-wrap">
                    {p.stats.map((s) => (
                      <div key={s.label} className="font-mono text-[13px] text-accent">
                        {s.value}
                        <span className="block text-muted text-[11.5px] mt-0.5">{s.label}</span>
                      </div>
                    ))}
                  </div>

                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-medium px-4 py-2 rounded-full border border-accent/45 text-accent bg-accent/10 hover:bg-accent hover:text-[#151208] transition-colors"
                    >
                      Visit Live Site
                      <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
