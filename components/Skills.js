import { Sparkles } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { SKILL_FLOW, SKILL_GROUPS } from "@/lib/constants";

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 border-t border-line/60">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="flex items-baseline justify-between gap-6 flex-wrap mb-12">
          <div>
            <p className="font-mono text-accent text-xs uppercase tracking-widest mb-2">
              Capabilities
            </p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">
              Skills &amp; Architecture
            </h2>
          </div>
          <p className="font-mono text-accent text-[12.5px]">Full Stack · AI-Native</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 mb-12">
          {SKILL_FLOW.map((tier, i) => (
            <Reveal
              key={tier.tier}
              delay={i * 0.05}
              className="rounded-2xl border border-line bg-bg2/90 p-5 hover:border-accent/40 transition-colors"
            >
              <div className="font-mono text-accent text-[11.5px] mb-2">{tier.tier}</div>
              <div className="text-muted text-[13.5px] leading-relaxed">{tier.items}</div>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {SKILL_GROUPS.map((group, idx) => (
            <Reveal
              key={group.name}
              delay={idx * 0.04}
              className="rounded-2xl border border-line bg-gradient-to-b from-surface/65 to-bg2 p-6 hover:border-accent/35 transition-colors"
            >
              <h3 className="font-mono text-accent text-[13px] mb-4">{group.name}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="font-mono text-[12px] text-fg/85 bg-bg/80 border border-line px-3 py-1.5 rounded-full"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 rounded-2xl border border-accent/30 bg-gradient-to-r from-accent/10 via-surface/70 to-bg2 px-6 py-5 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-accent/15 border border-accent/30 flex items-center justify-center shrink-0 text-accent">
            <Sparkles size={18} />
          </div>
          <p className="text-muted text-[14.5px] leading-relaxed">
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
