import { ArrowUpRight, Briefcase } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { EXPERIENCE } from "@/lib/constants";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 border-t border-line/60">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="flex items-baseline justify-between gap-6 flex-wrap mb-4">
          <div>
            <p className="font-mono text-accent text-xs uppercase tracking-widest mb-2">Career</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Experience</h2>
          </div>
          <p className="font-mono text-accent text-[12.5px]">Nov 2023 — Aug 2026</p>
        </div>

        <Reveal className="mb-12">
          <span className="inline-flex items-center gap-2 font-mono text-[12.5px] text-muted bg-surface/60 border border-line px-4 py-2 rounded-full">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulseDot" />
            Based in Dubai, UAE · Available immediately for full-time opportunities
          </span>
        </Reveal>

        <div className="relative pl-6 sm:pl-8 border-l border-line space-y-8">
          {EXPERIENCE.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.1} className="relative">
              <span className="absolute -left-[31px] sm:-left-[39px] top-7 w-3 h-3 rounded-full bg-bg border-2 border-accent shadow-[0_0_0_4px_rgba(240,180,41,0.12)]" />

              <div className="rounded-2xl border border-line bg-gradient-to-b from-surface/70 to-bg2 p-6 sm:p-8 hover:border-accent/35 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[11.5px] text-accent mb-2">
                      <Briefcase size={13} />
                      {job.meta}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-semibold text-fg">{job.role}</h3>
                    <div className="mt-1 flex items-center gap-2">
                      {job.companyUrl ? (
                        <a
                          href={job.companyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-sm font-medium text-fg/85 hover:text-accent transition-colors"
                        >
                          {job.company}
                          <ArrowUpRight size={14} />
                        </a>
                      ) : (
                        <span className="text-sm font-medium text-fg/85">{job.company}</span>
                      )}
                    </div>
                  </div>

                  {job.stack && (
                    <div className="flex flex-wrap gap-1.5 max-w-[340px] sm:justify-end">
                      {job.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[11px] text-muted bg-bg/80 border border-line px-2.5 py-1 rounded-full"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <ul className="mt-5 pt-5 border-t border-line/70 text-muted text-[15px] space-y-2.5 max-w-[68ch]">
                  {job.bullets.map((b) => (
                    <li key={b} className="pl-5 relative leading-relaxed">
                      <span className="absolute left-0 top-2 w-1.5 h-1.5 rounded-full bg-accent/80" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
