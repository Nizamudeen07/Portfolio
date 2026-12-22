import Reveal from "@/components/ui/Reveal";
import { ABOUT_STATS, EDUCATION } from "@/lib/constants";

const PILLARS = [
  {
    index: "01",
    label: "Frontend Craft",
    detail: "React.js, Next.js App Router, TypeScript & accessible responsive interfaces",
  },
  {
    index: "02",
    label: "Full Stack Delivery",
    detail: "Node.js, Express, REST APIs, RBAC authentication & MongoDB / PostgreSQL",
  },
  {
    index: "03",
    label: "AI-Native Workflow",
    detail: "LLM API integrations paired with Claude, Cursor, Copilot & Antigravity",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 border-t border-line">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="flex items-baseline justify-between gap-6 flex-wrap mb-14">
          <div>
            <p className="font-mono text-accent text-[11.5px] uppercase tracking-widest mb-2.5">
              01 / About
            </p>
            <h2 className="font-display text-3xl sm:text-[2.4rem] font-semibold tracking-[-0.025em] text-fg">
              Product-minded engineering across the stack
            </h2>
          </div>
          <p className="font-mono text-subtle text-[12px]">Dubai, UAE · Full Stack</p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <Reveal className="lg:col-span-7">
            <div className="space-y-5 text-muted text-[16px] leading-[1.75] max-w-[58ch]">
              <p>
                I&apos;m a <span className="text-fg font-medium">Full Stack Developer</span> with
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

            <div className="mt-10 border-t border-b border-line divide-y divide-line">
              {PILLARS.map((item) => (
                <div
                  key={item.label}
                  className="py-4 grid sm:grid-cols-[180px_1fr] gap-2 sm:gap-6 items-baseline"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-[11px] text-accent">{item.index}</span>
                    <span className="text-sm font-medium text-fg">{item.label}</span>
                  </div>
                  <p className="text-sm text-muted leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-5 space-y-8">
            <div className="grid grid-cols-2 gap-px bg-line border border-line">
              {ABOUT_STATS.map((s) => (
                <div
                  key={s.label}
                  className="bg-bg hover:bg-bg2 p-6 transition-colors"
                >
                  <div className="font-display text-[2rem] sm:text-[2.25rem] font-semibold tracking-tight text-fg leading-none">
                    {s.num}
                  </div>
                  <div className="text-muted text-[13px] mt-2.5 leading-snug">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="border-t border-line pt-6">
              <div className="font-mono text-[11.5px] text-accent uppercase tracking-wider mb-4">
                Education &amp; Training
              </div>
              <div className="divide-y divide-line border-t border-b border-line">
                {EDUCATION.map((edu) => (
                  <div
                    key={edu.program}
                    className="py-3.5 flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <div>
                      <div className="text-sm font-medium text-fg">{edu.program}</div>
                      <div className="text-xs text-muted mt-0.5">{edu.school}</div>
                    </div>
                    <span className="font-mono text-[11.5px] text-subtle">{edu.meta}</span>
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
