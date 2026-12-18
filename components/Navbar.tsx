"use client";

import React from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useTranslation, type Locale } from "@/lib/i18n";
import { BrandLogo } from "@/components/BrandLogo";

export function Navbar() {
  const { locale, setLocale, t } = useTranslation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const navLinks = [
    { href: "#expertise", label: t.nav.expertise },
    { href: "#experience", label: t.nav.experience },
    { href: "#education", label: t.nav.education },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  const handleLanguage = (next: Locale) => {
    setLocale(next);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#030712]/80 backdrop-blur-xl">
      {/* Global scroll progress indicator */}
      <motion.div
        style={{ scaleX }}
        className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
        <a
          href="#"
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-gray-100 hover:text-cyan-300 transition-colors group"
        >
          <BrandLogo className="w-8 h-8 transition-transform duration-300 group-hover:scale-105" />
          <span className="font-mono">J. Torres</span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm text-gray-400">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-gray-100 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div
          className="inline-flex items-center rounded-full border border-white/10 bg-white/5 p-0.5 text-xs font-mono"
          role="group"
          aria-label="Language selector"
        >
          {(["en", "fr"] as const).map((code) => {
            const active = locale === code;
            return (
              <button
                key={code}
                type="button"
                onClick={() => handleLanguage(code)}
                className={`relative px-3 py-1 rounded-full transition-colors cursor-pointer ${
                  active ? "text-slate-950 font-semibold" : "text-gray-400 hover:text-gray-200"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="lang-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-cyan-400 shadow-sm"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10 uppercase">{code}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
}
