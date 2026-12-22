"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { PROFILE } from "@/lib/constants";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const figureRef = useRef(null);
  const portraitWrapRef = useRef(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from("[data-hero-item]", {
        opacity: 0,
        y: 18,
        duration: 0.75,
        stagger: 0.075,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });

      if (figureRef.current) {
        gsap.from(figureRef.current, {
          opacity: 0,
          y: 22,
          duration: 0.85,
          delay: 0.16,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      }

      if (portraitWrapRef.current && sectionRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { scale: 1.07, yPercent: -3 },
          {
            scale: 1,
            yPercent: 4,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative pt-28 sm:pt-36 pb-20 sm:pb-28">
      <div className="max-w-[1120px] mx-auto px-6 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-8 pt-2">
            <div
              data-hero-item
              className="flex items-center gap-3 font-mono text-[12px] tracking-wider uppercase text-muted mb-7"
            >
              <span className="w-6 h-px bg-accent" aria-hidden="true" />
              <span>Dubai, UAE</span>
              <span className="text-subtle">/</span>
              <span className="text-fg/90">Open to Full Stack &amp; Frontend Roles</span>
            </div>

            <p
              data-hero-item
              className="font-mono text-[13px] text-accent tracking-wide uppercase mb-3"
            >
              {PROFILE.role}
            </p>

            <h1
              data-hero-item
              className="font-display text-[2.75rem] sm:text-[4rem] lg:text-[4.75rem] font-semibold leading-[1.02] tracking-[-0.035em] text-fg"
            >
              {PROFILE.name}
            </h1>

            <p
              data-hero-item
              className="font-display text-xl sm:text-[1.65rem] text-fg/90 font-medium leading-[1.28] tracking-[-0.015em] max-w-[30ch] mt-5"
            >
              {PROFILE.tagline}
            </p>

            <p
              data-hero-item
              className="text-muted text-[15.5px] sm:text-[16.5px] leading-[1.7] max-w-[54ch] mt-5"
            >
              Nearly 3 years shipping production SaaS dashboards, enterprise HRMS platforms, and
              SEO-first web applications — combining clean React &amp; Next.js architecture with
              Node.js APIs and modern AI engineering workflows.
            </p>

            <p data-hero-item className="font-mono text-[12.5px] text-subtle mt-5">
              {PROFILE.roleSub}
            </p>

            <div data-hero-item className="flex flex-wrap items-center gap-3.5 mt-9">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 text-[13.5px] font-medium px-5 py-2.5 rounded-md bg-fg text-bg hover:bg-accent hover:text-[#111] transition-colors"
              >
                View Selected Work
                <ArrowRight size={15} />
              </a>
              <a
                href={PROFILE.resumeUrl}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[13.5px] font-medium px-5 py-2.5 rounded-md border border-line-strong text-fg hover:border-fg/40 hover:bg-white/[0.03] transition-colors"
              >
                <Download size={14} className="text-muted" />
                Download Resume
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium px-3 py-2.5 text-muted hover:text-fg transition-colors"
              >
                Let&apos;s Connect
              </a>
            </div>

            <div
              data-hero-item
              className="flex flex-wrap items-center gap-6 mt-12 pt-6 border-t border-line"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[12.5px] text-muted hover:text-fg transition-colors"
              >
                GitHub <ArrowUpRight size={13} className="text-subtle" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[12.5px] text-muted hover:text-fg transition-colors"
              >
                LinkedIn <ArrowUpRight size={13} className="text-subtle" />
              </a>
              <a
                href={PROFILE.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[12.5px] text-muted hover:text-fg transition-colors"
              >
                WhatsApp <ArrowUpRight size={13} className="text-subtle" />
              </a>
            </div>
          </div>

          <div
            ref={figureRef}
            className="lg:col-span-4 mx-auto lg:mx-0 lg:justify-self-end w-full max-w-[250px] sm:max-w-[270px]"
          >
            <figure className="p-2.5 border border-line bg-bg2 rounded-xl overflow-hidden">
              <div className="relative aspect-[5/6] w-full overflow-hidden rounded-lg border border-line/70">
                <div ref={portraitWrapRef} className="relative w-full h-full will-change-transform">
                  <Image
                    src="/images/profile.jpg"
                    alt="Nizamudeen N — Full Stack Developer"
                    fill
                    sizes="(max-width: 1024px) 250px, 270px"
                    className="object-cover object-top saturate-[0.92] contrast-[1.03] hover:saturate-100 transition-all duration-500"
                    priority
                  />
                </div>
              </div>
              <figcaption className="px-1.5 pt-3 pb-1 flex items-center justify-between gap-2 font-mono text-[10.5px] text-muted">
                <span>NIZAMUDEEN N</span>
                <span className="text-accent">DUBAI, UAE</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
