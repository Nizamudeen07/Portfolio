import { NAV_LINKS, PROFILE } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="border-t border-line/70 bg-bg2/40">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <div className="text-sm font-semibold text-fg">
            {PROFILE.name} · <span className="text-accent">{PROFILE.role}</span>
          </div>
          <p className="font-mono text-xs text-muted mt-1.5">
            © 2026 {PROFILE.name} · Dubai, UAE · React.js · Next.js · Node.js · AI
          </p>
        </div>

        <div className="flex flex-wrap gap-5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="font-mono text-xs text-muted hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
