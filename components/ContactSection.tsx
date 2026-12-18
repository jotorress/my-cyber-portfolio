"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Mail, ExternalLink } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import { BrandLogo } from "@/components/BrandLogo";

export function ContactSection() {
  const { t } = useTranslation();
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  const cardY = useTransform(smoothProgress, [0, 1], [48, 0]);
  const cardScale = useTransform(smoothProgress, [0, 1], [0.93, 1]);
  const cardOpacity = useTransform(smoothProgress, [0, 0.85], [0.25, 1]);
  const photoY = useTransform(smoothProgress, [0, 1], [16, -6]);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative z-10 px-4 py-24 bg-black/40 border-t border-white/10 mt-12"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          style={{ y: cardY, scale: cardScale, opacity: cardOpacity }}
          className="p-8 sm:p-10 rounded-3xl bg-[#0B1120]/80 border border-white/10 flex flex-col md:flex-row items-center gap-8 md:gap-12 mb-12 will-change-transform"
        >
          <motion.div style={{ y: photoY }} className="relative shrink-0 will-change-transform">
            <div
              className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-cyan-400/50 via-blue-500/30 to-indigo-500/50 blur-md opacity-70"
              aria-hidden="true"
            />
            <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl overflow-hidden border border-white/20 bg-slate-900">
              <Image
                src="/images/profile.jpg"
                alt={t.hero.name}
                width={176}
                height={176}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </motion.div>

          <div className="text-center md:text-left flex-1">
            <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-2">
              {t.hero.availability}
            </p>
            <h3 className="text-3xl font-bold mb-4 text-gray-100">
              {t.contact.heading}
            </h3>
            <p className="text-gray-400 mb-7 leading-relaxed max-w-2xl">
              {t.contact.description}
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-3.5">
              <a
                href="mailto:jonathantorres.france@gmail.com"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-cyan-500/40 transition-colors text-sm"
              >
                <Mail className="w-4 h-4 text-cyan-400" />
                <span>jonathantorres.france@gmail.com</span>
              </a>

              <a
                href="https://www.linkedin.com/in/jonathan-ts/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-[#0A66C2]/20 hover:border-[#0A66C2] hover:text-[#60A5FA] transition-colors text-sm"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <span>LinkedIn</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>

              <a
                href="https://github.com/jotorress"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/25 transition-colors text-sm"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.14-.35 6.5-1.4 6.5-7a4.6 4.6 0 0 0-1.39-3.23 4.2 4.2 0 0 0-.1-3.2s-1.1-.35-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.15 5.4 3.15a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 3.9 9.9c0 5.6 3.35 6.65 6.5 7a4.8 4.8 0 0 0-1 3.03V22" />
                  <path d="M9 18c-3.14 1.1-5-1.3-5-1.3" />
                </svg>
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-60" />
              </a>
            </div>
          </div>
        </motion.div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-500">
          <div className="flex items-center gap-2.5">
            <BrandLogo className="w-6 h-6" />
            <span>© 2026 {t.contact.footer}</span>
          </div>
          <span>Paris / Île-de-France</span>
        </div>
      </div>
    </section>
  );
}
