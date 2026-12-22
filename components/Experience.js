import { ArrowUpRight } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { EXPERIENCE } from "@/lib/constants";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 border-t border-line">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <p className="font-mono text-accent text-[11.5px] uppercase tracking-widest mb-2.5">
              02 / Career
            </p>
            <h2 className="font-display text-3xl sm:text-[2.4rem] font-semibold tracking-[-0.025em] text-fg">
              Experience
            </h2>
            <p className="font-mono text-[12.5px] text-muted mt-3">Nov 2023 — Aug 2026</p>
            <p className="text-sm text-muted leading-relaxed mt-5 max-w-[32ch]">
              Based in Dubai, UAE and available immediately for full-time Full Stack &amp;
              Frontend Engineering roles.
            </p>
          </div>

          <div className="lg:col-span-8 border-t border-b border-line divide-y divide-line group/list">
            {EXPERIENCE.map((job, i) => (
              <Reveal
                key={job.company}
                delay={i * 0.08}
                className="py-8 sm:py-10 px-2 sm:px-4 transition-opacity duration-200 lg:group-hover/list:opacity-55 lg:hover:!opacity-100 hover:bg-white/[0.015]"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                  <span className="font-mono text-[12px] text-accent">{job.meta}</span>
                  {job.companyUrl ? (
                    <a
                      href={job.companyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-[12px] text-muted hover:text-fg transition-colors"
                    >
                      {job.company}
                      <ArrowUpRight size={13} />
                    </a>
                  ) : (
                    <span className="font-mono text-[12px] text-muted">{job.company}</span>
                  )}
                </div>

                <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-fg">
                  {job.role}
                  <span className="text-muted font-normal"> · {job.company}</span>
                </h3>

                <ul className="mt-5 space-y-2.5 text-muted text-[15px] leading-[1.7] max-w-[64ch]">
                  {job.bullets.map((b) => (
                    <li key={b} className="pl-5 relative">
                      <span
                        className="absolute left-0 top-0 font-mono text-subtle select-none"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      {b}
                    </li>
                  ))}
                </ul>

                {job.stack && (
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 mt-6 pt-4 border-t border-line/60 font-mono text-[11.5px] text-subtle">
                    {job.stack.map((tech) => (
                      <span key={tech}>{tech}</span>
                    ))}
                  </div>
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
