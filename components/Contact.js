"use client";

import { useState } from "react";
import {
  Github,
  Linkedin,
  MessageCircle,
  Mail,
  Phone,
  Download,
  MapPin,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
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
    <section id="contact" className="py-24 sm:py-32 border-t border-line/60">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="rounded-3xl border border-line bg-gradient-to-br from-surface/80 via-bg2 to-bg p-7 sm:p-12">
          <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-12 items-start">
            <Reveal>
              <p className="font-mono text-accent text-xs uppercase tracking-widest mb-3">
                Contact
              </p>
              <h2 className="text-[1.9rem] sm:text-[2.75rem] font-bold leading-[1.12] tracking-tight">
                Ready to build fast, AI-ready web products together?
              </h2>
              <p className="text-muted text-[16px] leading-relaxed max-w-[48ch] mt-4">
                Based in Dubai, UAE and open to Full Stack AI Developer, Frontend Engineer, and
                Next.js/React opportunities across product teams and agencies.
              </p>

              <div className="flex flex-wrap gap-3.5 mt-8">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 font-mono text-sm font-medium px-6 py-3 rounded-full bg-accent text-[#151208] hover:bg-accent-soft transition-colors"
                >
                  <Mail size={15} />
                  Send an Email
                </a>
                <a
                  href={PROFILE.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm px-6 py-3 rounded-full border border-line bg-surface/80 hover:border-accent/50 transition-colors"
                >
                  <MessageCircle size={15} className="text-accent" />
                  WhatsApp Chat
                </a>
                <a
                  href={PROFILE.resumeUrl}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm px-6 py-3 rounded-full border border-accent/50 text-accent hover:bg-accent/10 transition-colors"
                >
                  <Download size={14} /> Resume
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="grid sm:grid-cols-2 gap-3.5">
              <div className="sm:col-span-2 rounded-2xl border border-line bg-bg/75 p-4 flex items-center justify-between gap-3 hover:border-accent/40 transition-colors">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3 min-w-0 flex-1"
                >
                  <span className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent shrink-0">
                    <Mail size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="font-mono text-muted text-[11px] block">Email</span>
                    <span className="text-sm font-medium text-fg truncate block">
                      {PROFILE.email}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.email, "email")}
                  aria-label="Copy email address"
                  className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11.5px] px-3 py-1.5 rounded-lg border border-line hover:border-accent/50 bg-surface text-muted hover:text-fg transition-colors"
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

              <div className="sm:col-span-2 rounded-2xl border border-line bg-bg/75 p-4 flex items-center justify-between gap-3 hover:border-accent/40 transition-colors">
                <a href={`tel:${PROFILE.phone}`} className="flex items-center gap-3 min-w-0 flex-1">
                  <span className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/25 flex items-center justify-center text-accent shrink-0">
                    <Phone size={16} />
                  </span>
                  <span className="min-w-0">
                    <span className="font-mono text-muted text-[11px] block">
                      UAE Mobile &amp; WhatsApp
                    </span>
                    <span className="text-sm font-medium text-fg block">
                      {PROFILE.phoneDisplay}
                    </span>
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => copyValue(PROFILE.phoneDisplay, "phone")}
                  aria-label="Copy phone number"
                  className="shrink-0 inline-flex items-center gap-1.5 font-mono text-[11.5px] px-3 py-1.5 rounded-lg border border-line hover:border-accent/50 bg-surface text-muted hover:text-fg transition-colors"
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
                className="rounded-2xl border border-line bg-bg/75 p-4 flex items-center justify-between gap-3 hover:border-accent/45 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-surface border border-line flex items-center justify-center text-fg group-hover:text-accent transition-colors shrink-0">
                    <Linkedin size={15} />
                  </span>
                  <div>
                    <span className="font-mono text-muted text-[11px] block">LinkedIn</span>
                    <span className="text-sm font-medium text-fg">Nizamudeen N</span>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-muted group-hover:text-accent" />
              </a>

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-2xl border border-line bg-bg/75 p-4 flex items-center justify-between gap-3 hover:border-accent/45 transition-colors group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-9 h-9 rounded-xl bg-surface border border-line flex items-center justify-center text-fg group-hover:text-accent transition-colors shrink-0">
                    <Github size={15} />
                  </span>
                  <div>
                    <span className="font-mono text-muted text-[11px] block">GitHub</span>
                    <span className="text-sm font-medium text-fg">Nizamudeen07</span>
                  </div>
                </div>
                <ArrowUpRight size={15} className="text-muted group-hover:text-accent" />
              </a>

              <div className="sm:col-span-2 rounded-2xl border border-line bg-bg/50 px-4 py-3.5 flex items-center gap-3">
                <MapPin size={15} className="text-accent shrink-0" />
                <span className="text-sm text-muted">
                  <strong className="text-fg font-medium">Location:</strong> {PROFILE.location}
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
