"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [shrink, setShrink] = useState(false);
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShrink(window.scrollY > 40);
      let current = "home";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && window.scrollY + 140 >= el.offsetTop) current = link.id;
      }
      setActive(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <nav
        className={`pointer-events-auto max-w-[1120px] mx-auto rounded-2xl transition-all duration-300 ${
          shrink || mobileOpen
            ? "bg-bg2/90 backdrop-blur-xl border border-line shadow-[0_12px_40px_-12px_rgba(0,0,0,0.75)] px-5 py-3"
            : "bg-transparent border border-transparent px-3 sm:px-4 py-3"
        }`}
      >
        <div className="flex items-center justify-between gap-4">
          <a
            href="#home"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-3 shrink-0 group"
            aria-label="Nizamudeen N — Home"
          >
            <div className="relative">
              <Image
                src="/images/profile.jpg"
                alt="Nizamudeen N"
                width={38}
                height={38}
                className="w-[38px] h-[38px] rounded-full border border-line group-hover:border-accent/60 transition-colors object-cover object-top"
                priority
              />
              <span
                className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-bg"
                aria-hidden="true"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sm tracking-tight text-fg leading-none">
                Nizamudeen N
              </span>
              <span className="font-mono text-[11px] text-accent mt-1 leading-none">
                Full Stack AI Dev
              </span>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-1 bg-surface/60 border border-line rounded-full p-1">
            {NAV_LINKS.slice(0, -1).map((link) => {
              const isActive = active === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative px-3.5 py-1.5 text-[13.5px] rounded-full transition-colors ${
                    isActive ? "text-fg" : "text-muted hover:text-fg"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-white/[0.08] border border-white/[0.08]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 font-mono text-[12.5px] bg-accent text-[#151208] font-medium px-4 py-2 rounded-full whitespace-nowrap hover:bg-accent-soft transition-colors"
            >
              Let&apos;s Talk
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-line bg-surface/80 text-fg hover:border-accent/50 transition-colors"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="md:hidden overflow-hidden"
            >
              <div className="pt-4 mt-3 border-t border-line flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`px-3 py-2.5 rounded-xl text-sm font-medium transition-colors flex items-center justify-between ${
                      active === link.id
                        ? "bg-accent/15 text-accent"
                        : "text-muted hover:text-fg hover:bg-white/[0.04]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {active === link.id && (
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                    )}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
