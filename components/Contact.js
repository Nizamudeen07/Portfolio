"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Download, Mail, MessageCircle } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import { PROFILE } from "@/lib/constants";

export default function Contact() {
  const [copied, setCopied] = useState(null);

  const copyValue = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(null), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-line">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <Reveal className="lg:col-span-6">
            <p className="font-mono text-accent text-[11.5px] uppercase tracking-widest mb-2.5">
              06 / Contact
            </p>
            <h2 className="font-display text-[2rem] sm:text-[2.75rem] font-semibold leading-[1.1] tracking-[-0.03em] text-fg">
              Ready to build fast, AI-ready web products together?
            </h2>
            <p className="text-muted text-[16px] leading-[1.7] max-w-[46ch] mt-5">
              Based in Dubai, UAE and open to Full Stack Developer, Frontend Engineer, and
              Next.js/React opportunities across product teams and agencies.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 mt-9">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 text-[13.5px] font-medium px-5 py-2.5 rounded-md bg-fg text-bg hover:bg-accent hover:text-[#111] transition-colors"
              >
                <Mail size={14} />
                Send an Email
              </a>
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] font-medium px-5 py-2.5 rounded-md border border-line-strong text-fg hover:border-fg/40 hover:bg-white/[0.03] transition-colors"
              >
                <MessageCircle size={14} className="text-accent" />
                WhatsApp Chat
              </a>
              <a
                href={PROFILE.resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium px-3 py-2.5 text-muted hover:text-fg transition-colors"
              >
                <Download size={14} />
                Resume
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6 border-t border-b border-line divide-y divide-line">
            <div className="py-4 flex items-center justify-between gap-4">
              <a href={`mailto:${PROFILE.email}`} className="min-w-0 flex-1 group">
                <span className="font-mono text-[11px] uppercase tracking-wider text-subtle block">
                  Email
                </span>
                <span className="text-[15px] font-medium text-fg group-hover:text-accent transition-colors truncate block mt-0.5">
                  {PROFILE.email}
                </span>
              </a>
              <button
                type="button"
                onClick={() => copyValue(PROFILE.email, "email")}
                aria-label="Copy email address"
                className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1.5 rounded border border-line hover:border-line-strong text-muted hover:text-fg transition-colors"
              >
                {copied === "email" ? (
                  <>
                    <Check size={12} className="text-green-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    Copy
                  </>
                )}
              </button>
            </div>

            <div className="py-4 flex items-center justify-between gap-4">
              <a href={`tel:${PROFILE.phone}`} className="min-w-0 flex-1 group">
                <span className="font-mono text-[11px] uppercase tracking-wider text-subtle block">
                  UAE Mobile &amp; WhatsApp
                </span>
                <span className="text-[15px] font-medium text-fg group-hover:text-accent transition-colors block mt-0.5">
                  {PROFILE.phoneDisplay}
                </span>
              </a>
              <button
                type="button"
                onClick={() => copyValue(PROFILE.phoneDisplay, "phone")}
                aria-label="Copy phone number"
                className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11px] px-2.5 py-1.5 rounded border border-line hover:border-line-strong text-muted hover:text-fg transition-colors"
              >
                {copied === "phone" ? (
                  <>
                    <Check size={12} className="text-green-400" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={12} />
                    Copy
                  </>
                )}
              </button>
            </div>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center justify-between gap-4 group"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-subtle block">
                  LinkedIn
                </span>
                <span className="text-[15px] font-medium text-fg group-hover:text-accent transition-colors block mt-0.5">
                  Nizamudeen N
                </span>
              </div>
              <ArrowUpRight size={15} className="text-subtle group-hover:text-fg transition-colors" />
            </a>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="py-4 flex items-center justify-between gap-4 group"
            >
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-subtle block">
                  GitHub
                </span>
                <span className="text-[15px] font-medium text-fg group-hover:text-accent transition-colors block mt-0.5">
                  Nizamudeen07
                </span>
              </div>
              <ArrowUpRight size={15} className="text-subtle group-hover:text-fg transition-colors" />
            </a>

            <div className="py-4 flex items-center justify-between gap-4">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-subtle block">
                  Location
                </span>
                <span className="text-[15px] font-medium text-fg block mt-0.5">
                  {PROFILE.location}
                </span>
              </div>
              <span className="font-mono text-[11px] text-subtle">GST / +04:00</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
