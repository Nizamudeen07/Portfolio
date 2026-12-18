import Reveal from "@/components/ui/Reveal";
import { BUILD_STEPS, AI_TOOLS } from "@/lib/constants";

export default function HowIBuild() {
  return (
    <section id="how-i-build" className="py-24 sm:py-32 border-t border-line/60">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="flex items-baseline justify-between gap-6 flex-wrap mb-12">
          <div>
            <p className="font-mono text-accent text-xs uppercase tracking-widest mb-2">Process</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">How I Build</h2>
          </div>
          <p className="font-mono text-accent text-[12.5px]">Idea to production</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-9">
          {BUILD_STEPS.map((step, i) => (
            <Reveal
              key={step}
              delay={i * 0.04}
              className="rounded-2xl border border-line bg-bg2/90 p-5 hover:border-accent/40 transition-colors"
            >
              <div className="font-mono text-accent text-xs mb-2">
                STEP {String(i + 1).padStart(2, "0")}
              </div>
              <div className="text-[14.5px] font-medium text-fg leading-snug">{step}</div>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-xs text-muted mr-1">Daily AI &amp; Dev Stack:</span>
          {AI_TOOLS.map((tool) => (
            <span
              key={tool}
              className="font-mono text-[12.5px] border border-line hover:border-accent/50 hover:text-fg bg-surface/60 text-muted px-3.5 py-1.5 rounded-full transition-colors"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
