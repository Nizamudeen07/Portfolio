"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  MessageCircle,
  Download,
  ArrowRight,
  Sparkles,
  MapPin,
} from "lucide-react";
import { PROFILE } from "@/lib/constants";
import { heroItem } from "@/lib/animations";

export default function Hero() {
  const spotRef = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      spotRef.current?.style.setProperty("--mx", `${e.clientX}px`);
      spotRef.current?.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <section className="relative min-h-[100svh] flex items-center pt-28 pb-16 overflow-hidden">
      <div
        ref={spotRef}
        className="absolute inset-0 pointer-events-none transition-[background] duration-100"
        style={{
          background:
            "radial-gradient(650px circle at var(--mx, 50%) var(--my, 30%), rgba(240,180,41,0.13), transparent 60%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.07) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(circle at 50% 35%, black, transparent 78%)",
        }}
      />

      <div className="relative z-10 max-w-[1120px] mx-auto px-6 sm:px-8 w-full">
        <div className="grid lg:grid-cols-[1.22fr_0.88fr] gap-12 lg:gap-14 items-center">
          <div>
            <motion.div
              initial="hidden"
              animate="show"
              variants={heroItem(0.04)}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <span className="inline-flex items-center gap-2 font-mono text-[12px] text-fg bg-surface/90 border border-line px-3.5 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulseDot" />
                Open to Full Stack &amp; AI Roles
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[12px] text-muted border border-line px-3.5 py-1.5 rounded-full">
                <MapPin size={12} className="text-accent" />
                Dubai, UAE
              </span>
            </motion.div>

            <motion.p
              initial="hidden"
              animate="show"
              variants={heroItem(0.1)}
              className="inline-flex items-center gap-2 font-mono text-accent text-[13px] tracking-wider uppercase"
            >
              <Sparkles size={14} />
              {PROFILE.role}
            </motion.p>

            <motion.h1
              initial="hidden"
              animate="show"
              variants={heroItem(0.18)}
              className="text-[2.6rem] sm:text-[3.7rem] lg:text-[4.6rem] font-bold leading-[1.03] tracking-tight mt-3"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial="hidden"
              animate="show"
              variants={heroItem(0.26)}
              className="text-xl sm:text-2xl text-fg/90 font-medium leading-snug max-w-[26ch] mt-4"
            >
              {PROFILE.tagline}
            </motion.p>

            <motion.p
              initial="hidden"
              animate="show"
              variants={heroItem(0.34)}
              className="font-mono text-accent/90 text-[13.5px] sm:text-[14.5px] mt-4"
            >
              {PROFILE.roleSub}
            </motion.p>

            <motion.p
              initial="hidden"
              animate="show"
              variants={heroItem(0.42)}
              className="text-muted text-[16px] sm:text-[17px] leading-relaxed max-w-[54ch] mt-4"
            >
              Nearly 3 years shipping production SaaS dashboards, enterprise HRMS platforms, and
              SEO-first web applications — combining clean React &amp; Next.js architecture with
              Node.js APIs and modern AI engineering workflows.
            </motion.p>

            <motion.div
              initial="hidden"
              animate="show"
              variants={heroItem(0.5)}
              className="flex flex-wrap gap-3.5 mt-8"
            >
              <a
                href="#projects"
                className="inline-flex items-center gap-2 font-mono text-sm font-medium px-6 py-3 rounded-full bg-accent text-[#151208] hover:bg-accent-soft hover:-translate-y-0.5 transition-all shadow-[0_8px_30px_-8px_rgba(240,180,41,0.55)]"
              >
                Explore Projects
                <ArrowRight size={15} />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-sm px-6 py-3 rounded-full border border-accent/60 text-accent bg-accent/5 hover:bg-accent/15 inline-flex items-center gap-2 hover:-translate-y-0.5 transition-all"
              >
                <Download size={14} /> Download Resume
              </a>
              <a
                href="#contact"
                className="font-mono text-sm px-6 py-3 rounded-full border border-line bg-surface/60 hover:border-fg/30 hover:-translate-y-0.5 transition-all"
              >
                Let&apos;s Connect
              </a>
            </motion.div>

            <motion.div
              initial="hidden"
              animate="show"
              variants={heroItem(0.58)}
              className="flex flex-wrap items-center gap-3 mt-8 pt-6 border-t border-line/80"
            >
              <span className="font-mono text-[11.5px] uppercase tracking-wider text-muted mr-1">
                Connect:
              </span>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[12.5px] text-muted hover:text-fg border border-line hover:border-accent/40 bg-surface/50 px-3.5 py-1.5 rounded-full inline-flex items-center gap-2 transition-colors"
              >
                <Github size={14} /> GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[12.5px] text-muted hover:text-fg border border-line hover:border-accent/40 bg-surface/50 px-3.5 py-1.5 rounded-full inline-flex items-center gap-2 transition-colors"
              >
                <Linkedin size={14} /> LinkedIn
              </a>
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[12.5px] text-muted hover:text-fg border border-line hover:border-accent/40 bg-surface/50 px-3.5 py-1.5 rounded-full inline-flex items-center gap-2 transition-colors"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.2, 0.7, 0.2, 1], delay: 0.22 }}
            className="relative mx-auto w-full max-w-[400px] lg:max-w-none"
          >
            <div className="relative rounded-3xl border border-line bg-gradient-to-b from-surface via-bg2 to-bg overflow-hidden p-5 sm:p-6 shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)]">
              <div
                className="absolute -top-24 left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-accent/20 blur-3xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="relative flex items-center justify-between gap-2 mb-3 z-10">
                <span className="font-mono text-[11px] text-fg bg-bg/80 backdrop-blur-md border border-line px-3 py-1 rounded-full">
                  ~3 Yrs · Dubai, UAE
                </span>
                <span className="font-mono text-[11px] text-accent bg-accent/10 backdrop-blur-md border border-accent/30 px-3 py-1 rounded-full">
                  AI-Native Stack
                </span>
              </div>

              <div className="relative aspect-[3/4] max-h-[410px] w-full overflow-hidden rounded-2xl border border-line/70">
                <Image
                  src="/images/profile.jpg"
                  alt="Nizamudeen N — Full Stack AI Developer"
                  fill
                  sizes="(max-width: 1024px) 380px, 440px"
                  className="object-cover object-top"
                  priority
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-bg2/90 via-bg2/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
              </div>

              <div className="relative z-10 mt-3 rounded-2xl bg-bg/85 backdrop-blur-md border border-line px-4 py-3 flex items-center justify-between gap-3">
                <div>
                  <div className="text-sm font-semibold text-fg">{PROFILE.name}</div>
                  <div className="font-mono text-[11.5px] text-muted">
                    React · Next.js · Node.js · AI
                  </div>
                </div>
                <a
                  href="#projects"
                  className="font-mono text-[11.5px] text-accent hover:text-accent-soft border border-accent/35 bg-accent/10 px-3 py-1.5 rounded-full shrink-0 transition-colors"
                >
                  3 Live Apps
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
