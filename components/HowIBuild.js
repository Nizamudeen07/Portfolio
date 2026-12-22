import Reveal from "@/components/ui/Reveal";
import { BUILD_STEPS, AI_TOOLS } from "@/lib/constants";

export default function HowIBuild() {
  return (
    <section id="how-i-build" className="py-24 sm:py-32 border-t border-line">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="flex items-baseline justify-between gap-6 flex-wrap mb-14">
          <div>
            <p className="font-mono text-accent text-[11.5px] uppercase tracking-widest mb-2.5">
              05 / Process
            </p>
            <h2 className="font-display text-3xl sm:text-[2.4rem] font-semibold tracking-[-0.025em] text-fg">
              How I Build
            </h2>
          </div>
          <p className="font-mono text-subtle text-[12px]">Idea to production</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-line border border-line mb-9">
          {BUILD_STEPS.map((step, i) => (
            <Reveal
              key={step}
              delay={i * 0.03}
              className="bg-bg hover:bg-bg2 p-6 transition-colors"
            >
              <div className="font-mono text-accent text-[11.5px] mb-3">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="text-[14.5px] font-medium text-fg leading-snug">{step}</div>
            </Reveal>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-[12px]">
          <span className="text-subtle">Daily AI &amp; Dev Stack:</span>
          {AI_TOOLS.map((tool) => (
            <span key={tool} className="text-muted hover:text-fg transition-colors">
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
