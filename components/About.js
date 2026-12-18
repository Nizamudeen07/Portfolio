import { GraduationCap, Layers, Cpu, Server } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { ABOUT_STATS, EDUCATION } from "@/lib/constants";

const PILLARS = [
  { icon: Layers, label: "Frontend Craft", detail: "React.js, Next.js & TypeScript" },
  { icon: Server, label: "Full Stack Delivery", detail: "Node.js, REST APIs & Databases" },
  { icon: Cpu, label: "AI-Native Workflow", detail: "LLM integrations & AI tooling" },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 border-t border-line/60">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="flex items-baseline justify-between gap-6 flex-wrap mb-12">
          <div>
            <p className="font-mono text-accent text-xs uppercase tracking-widest mb-2">About</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Product-minded engineering across the stack
            </h2>
          </div>
          <p className="font-mono text-muted text-[12.5px]">Dubai, UAE · Full Stack AI</p>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_0.95fr] gap-12 items-start">
          <Reveal>
            <div className="space-y-5 text-muted text-[16.5px] leading-relaxed max-w-[56ch]">
              <p>
                I&apos;m a <span className="text-fg font-medium">Full Stack AI Developer</span> with
                nearly 3 years of production experience across React.js, Next.js, Node.js, and
                TypeScript — taking products from Figma wireframes to scalable architectures,
                REST/API integrations, and fast SSR/SSG deployments.
              </p>
              <p>
                Based in Dubai, UAE, I build real-world business platforms — from internal HRMS
                software to corporate websites and high-volume analytics dashboards — using modern AI
                workflows (Claude, ChatGPT, Cursor, GitHub Copilot, and Antigravity) as a force
                multiplier for code quality and velocity.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 mt-8">
              {PILLARS.map(({ icon: Icon, label, detail }) => (
                <div
                  key={label}
                  className="rounded-xl border border-line bg-bg2/80 p-4 hover:border-accent/40 transition-colors"
                >
                  <Icon size={16} className="text-accent mb-2.5" />
                  <div className="text-sm font-medium text-fg">{label}</div>
                  <div className="text-xs text-muted mt-1">{detail}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-5">
            <div className="grid grid-cols-2 gap-3">
              {ABOUT_STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-line bg-gradient-to-b from-surface/70 to-bg2 p-5 sm:p-6 hover:border-accent/40 transition-colors"
                >
                  <div className="text-[2rem] sm:text-[2.3rem] font-bold text-accent font-mono leading-none">
                    {s.num}
                  </div>
                  <div className="text-muted text-[13px] mt-2.5 leading-snug">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-line bg-bg2/80 p-5">
              <div className="flex items-center gap-2 font-mono text-xs text-accent uppercase tracking-wider mb-3.5">
                <GraduationCap size={14} />
                Education &amp; Training
              </div>
              <div className="space-y-3">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.program}
                    className="flex flex-wrap items-baseline justify-between gap-2 pb-3 last:pb-0 border-b last:border-b-0 border-line/70"
                  >
                    <div>
                      <div className="text-sm font-medium text-fg">{edu.program}</div>
                      <div className="text-xs text-muted mt-0.5">{edu.school}</div>
                    </div>
                    <span className="font-mono text-[11.5px] text-muted">{edu.meta}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
