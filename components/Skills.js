import Reveal from "@/components/ui/Reveal";
import { SKILL_FLOW, SKILL_GROUPS } from "@/lib/constants";

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 border-t border-line">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="flex items-baseline justify-between gap-6 flex-wrap mb-14">
          <div>
            <p className="font-mono text-accent text-[11.5px] uppercase tracking-widest mb-2.5">
              04 / Capabilities
            </p>
            <h2 className="font-display text-3xl sm:text-[2.4rem] font-semibold tracking-[-0.025em] text-fg">
              Skills &amp; Architecture
            </h2>
          </div>
          <p className="font-mono text-subtle text-[12px]">Full Stack · AI-Native</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-px bg-line border border-line mb-12">
          {SKILL_FLOW.map((tier, i) => (
            <Reveal
              key={tier.tier}
              delay={i * 0.04}
              className="bg-bg hover:bg-bg2 p-5 transition-colors"
            >
              <div className="font-mono text-accent text-[11px] uppercase tracking-wider mb-2.5">
                {tier.tier}
              </div>
              <div className="text-muted text-[13px] leading-relaxed">{tier.items}</div>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-line border border-line">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal
              key={group.name}
              delay={idx * 0.03}
              className="bg-bg hover:bg-bg2 p-6 sm:p-7 transition-colors"
            >
              <h3 className="font-mono text-[12px] uppercase tracking-wider text-fg mb-4">
                {group.name}
              </h3>
              <ul className="space-y-1.5 text-[14px] text-muted">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className="w-1 h-1 rounded-full bg-accent/70 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 border-l-2 border-accent pl-5 sm:pl-6 py-1 max-w-[74ch]">
          <p className="text-muted text-[14.5px] leading-[1.7]">
            <strong className="text-fg font-medium">AI-Native Engineering:</strong> I pair deep
            React, Next.js, and Node.js fundamentals with Claude, ChatGPT, GitHub Copilot, Cursor,
            and Antigravity — using AI to accelerate architecture exploration, refactoring, testing,
            and intelligent feature delivery without compromising engineering rigor.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
