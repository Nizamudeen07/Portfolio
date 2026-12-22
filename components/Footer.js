import { NAV_LINKS, PROFILE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="font-display text-sm font-medium text-fg">
            {PROFILE.name} <span className="text-subtle">·</span>{" "}
            <span className="text-muted">{PROFILE.role}</span>
          </div>
          <p className="font-mono text-[11.5px] text-subtle mt-1.5">
            © 2026 {PROFILE.name} · Dubai, UAE · React.js · Next.js · Node.js · AI
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="font-mono text-[11.5px] text-muted hover:text-fg transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
