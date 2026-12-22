"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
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
    <header
      className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "bg-bg/85 backdrop-blur-md border-b border-line"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="max-w-[1120px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-6"
      >
        <a
          href="#home"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-3 shrink-0 group focus:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
          aria-label="Nizamudeen N — Home"
        >
          <Image
            src="/images/profile.jpg"
            alt="Nizamudeen N"
            width={28}
            height={28}
            className="w-7 h-7 rounded-full border border-line-strong object-cover object-top"
            priority
          />
          <span className="font-display font-medium text-[15px] tracking-tight text-fg">
            Nizamudeen N
          </span>
        </a>

        <div className="hidden md:flex items-center gap-7">
          {NAV_LINKS.slice(0, -1).map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 text-[13.5px] font-medium transition-colors ${
                  isActive ? "text-fg" : "text-muted hover:text-fg"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-[1px] h-[1.5px] bg-accent"
                  />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 text-[13px] font-medium text-fg border border-line-strong hover:border-fg/40 hover:bg-white/[0.04] px-3.5 py-1.5 rounded-md whitespace-nowrap transition-colors"
          >
            Let&apos;s Talk
            <ArrowUpRight size={13} className="text-muted" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-line text-fg hover:border-line-strong transition-colors"
          >
            {mobileOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t border-line bg-bg/95 backdrop-blur-md"
          >
            <div className="max-w-[1120px] mx-auto px-6 py-4 flex flex-col divide-y divide-line">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 text-sm font-medium flex items-center justify-between transition-colors ${
                    active === link.id ? "text-accent" : "text-muted hover:text-fg"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[11px] text-subtle">→</span>
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
