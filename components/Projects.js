"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { FEATURED_PROJECT, PROJECTS } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

const FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "live", label: "Live Websites & Apps" },
  { id: "studies", label: "Engineering Case Studies" },
];

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(id);
  }, [filter]);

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
    <section id="projects" className="py-24 sm:py-32 border-t border-line">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="flex items-end justify-between gap-6 flex-wrap mb-12">
          <div>
            <p className="font-mono text-accent text-[11.5px] uppercase tracking-widest mb-2.5">
              03 / Selected Work
            </p>
            <h2 className="font-display text-3xl sm:text-[2.4rem] font-semibold tracking-[-0.025em] text-fg">
              Live Products &amp; Projects
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap gap-6 border-b border-line"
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
                  className={`relative pb-2.5 font-mono text-[12px] transition-colors ${
                    active ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute left-0 right-0 -bottom-px h-[1.5px] bg-accent" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {showFeatured && (
          <Reveal className="mb-10">
            <article className="border border-line bg-bg2 rounded-lg overflow-hidden">
              <div className="px-6 sm:px-8 py-3.5 border-b border-line flex flex-wrap items-center justify-between gap-3 bg-bg/60">
                <div className="flex items-center gap-3 font-mono text-[11.5px]">
                  <span className="text-accent">01 / FEATURED PLATFORM</span>
                  <span className="text-subtle">·</span>
                  <span className="text-muted">{FEATURED_PROJECT.category}</span>
                </div>
                <a
                  href={FEATURED_PROJECT.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-[11.5px] text-muted hover:text-fg transition-colors"
                >
                  {FEATURED_PROJECT.domain}
                  <ArrowUpRight size={13} className="text-accent" />
                </a>
              </div>

              <div className="p-6 sm:p-9 grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
                <div className="lg:col-span-7">
                  <h3 className="font-display text-2xl sm:text-[1.9rem] font-semibold tracking-tight text-fg">
                    {FEATURED_PROJECT.title}
                  </h3>
                  <p className="font-mono text-[12px] text-accent mt-2.5">
                    Challenge: {FEATURED_PROJECT.challenge}
                  </p>
                  <p className="text-muted text-[15.5px] leading-[1.7] mt-4 max-w-[58ch]">
                    {FEATURED_PROJECT.description}
                  </p>

                  <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 mt-6 pt-5 border-t border-line">
                    {FEATURED_PROJECT.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-fg/85 leading-snug"
                      >
                        <span className="font-mono text-accent text-xs mt-0.5">+</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center justify-between gap-4 mt-7 pt-5 border-t border-line">
                    <div className="flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[11.5px] text-subtle">
                      {FEATURED_PROJECT.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>

                    <a
                      href={FEATURED_PROJECT.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[13px] font-medium px-4 py-2 rounded-md bg-fg text-bg hover:bg-accent hover:text-[#111] transition-colors shrink-0"
                    >
                      Open Live HRMS Demo
                      <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>

                <div className="lg:col-span-5 border border-line bg-bg rounded-md overflow-hidden">
                  <div className="px-4 py-3 border-b border-line flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {FEATURED_PROJECT.credentials.label}
                    </span>
                    <span className="font-mono text-[10.5px] text-subtle">LIVE ACCESS</span>
                  </div>

                  <p className="px-4 pt-3.5 pb-3 text-[12.5px] text-muted leading-relaxed border-b border-line">
                    Use these credentials on the HRMS login screen to test employee check-in,
                    attendance tracking, and admin controls.
                  </p>

                  <div className="divide-y divide-line">
                    <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                          Check-in Email
                        </div>
                        <div className="font-mono text-[13.5px] text-fg truncate mt-0.5">
                          {FEATURED_PROJECT.credentials.email}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(FEATURED_PROJECT.credentials.email, "hrms-email")
                        }
                        className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1.5 rounded border border-line hover:border-line-strong text-muted hover:text-fg transition-colors"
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

                    <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="font-mono text-[10.5px] uppercase tracking-wider text-subtle">
                          Password
                        </div>
                        <div className="font-mono text-[13.5px] text-fg truncate mt-0.5">
                          {FEATURED_PROJECT.credentials.password}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(FEATURED_PROJECT.credentials.password, "hrms-pass")
                        }
                        className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1.5 rounded border border-line hover:border-line-strong text-muted hover:text-fg transition-colors"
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
                </div>
              </div>
            </article>
          </Reveal>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line border border-line">
          {filteredProjects.map((p, i) => {
            const displayIndex = String(showFeatured ? i + 2 : i + 1).padStart(2, "0");
            return (
              <Reveal key={p.title} delay={i * 0.05} className="bg-bg hover:bg-bg2 transition-colors">
                <article className="h-full flex flex-col justify-between p-6 sm:p-8 group">
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-4 border-b border-line/70">
                      <div className="flex items-center gap-2.5 font-mono text-[11.5px]">
                        <span className="text-accent">{displayIndex}</span>
                        <span className="text-subtle">/</span>
                        <span className="text-muted">{p.category}</span>
                      </div>
                      {p.domain ? (
                        <span className="font-mono text-[11px] text-subtle">{p.domain}</span>
                      ) : (
                        <span className="font-mono text-[11px] text-subtle">Case Study</span>
                      )}
                    </div>

                    <h3 className="font-display text-xl sm:text-[1.4rem] font-semibold tracking-tight text-fg mt-5 group-hover:text-accent transition-colors">
                      {p.title}
                    </h3>
                    <p className="font-mono text-[11.5px] text-accent/90 mt-2">
                      Challenge: {p.challenge}
                    </p>
                    <p className="text-muted text-[14.5px] leading-[1.7] mt-3.5">
                      {p.description}
                    </p>

                    <div className="flex flex-wrap gap-x-3.5 gap-y-1.5 mt-5 font-mono text-[11.5px] text-subtle">
                      {p.tech.map((t) => (
                        <span key={t}>{t}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-line/70 flex items-center justify-between gap-4 flex-wrap">
                    <div className="flex gap-7 flex-wrap">
                      {p.stats.map((s) => (
                        <div key={s.label}>
                          <div className="font-mono text-[13px] font-medium text-fg">
                            {s.value}
                          </div>
                          <div className="text-subtle text-[11.5px] mt-0.5">{s.label}</div>
                        </div>
                      ))}
                    </div>

                    {p.url && (
                      <a
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[12px] text-fg hover:text-accent transition-colors"
                      >
                        Visit Live Site
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
