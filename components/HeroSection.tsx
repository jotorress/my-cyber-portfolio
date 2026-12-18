"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { useTranslation } from "@/lib/i18n";

// Set to true once CV_EN.pdf and CV_FR.pdf are added under public/cv/
const SHOW_CV_DOWNLOAD = false;

export function HeroSection() {
  const { locale, t } = useTranslation();
  const heroRef = useRef<HTMLElement | null>(null);
  const cvHref = locale === "fr" ? "/cv/CV_FR.pdf" : "/cv/CV_EN.pdf";

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    restDelta: 0.001,
  });

  const badgeY = useTransform(smoothProgress, [0, 1], [0, -35]);
  const badgeOpacity = useTransform(smoothProgress, [0, 0.55], [1, 0]);

  const titleScale = useTransform(smoothProgress, [0, 1], [1, 0.84]);
  const titleY = useTransform(smoothProgress, [0, 1], [0, -85]);
  const titleOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0.1]);

  const subtitleY = useTransform(smoothProgress, [0, 1], [0, -55]);
  const subtitleOpacity = useTransform(smoothProgress, [0, 0.7], [1, 0.05]);

  const ctaY = useTransform(smoothProgress, [0, 1], [0, -30]);
  const ctaOpacity = useTransform(smoothProgress, [0, 0.65], [1, 0]);

  return (
    <section
      ref={heroRef}
      className="relative z-10 min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center text-center px-4 max-w-5xl mx-auto py-20"
    >
      <motion.div
        style={{ y: badgeY, opacity: badgeOpacity }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 160, damping: 22 }}
        className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm font-mono mb-8"
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
        </span>
        <span>{t.hero.availability}</span>
      </motion.div>

      <motion.h1
        style={{ scale: titleScale, y: titleY, opacity: titleOpacity }}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 140, damping: 22, delay: 0.06 }}
        className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 via-blue-400 to-indigo-400 mb-6 will-change-transform"
      >
        {t.hero.name}
      </motion.h1>

      <motion.div
        style={{ y: subtitleY, opacity: subtitleOpacity }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 22, delay: 0.12 }}
        className="will-change-transform"
      >
        <h2 className="text-xl sm:text-2xl md:text-3xl font-medium text-gray-200 mb-6 max-w-4xl">
          {t.hero.title}
        </h2>
        <p className="text-base sm:text-lg text-gray-400 mb-10 leading-relaxed max-w-3xl mx-auto">
          {t.hero.summary}
        </p>
      </motion.div>

      <motion.div
        style={{ y: ctaY, opacity: ctaOpacity }}
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 140, damping: 22, delay: 0.18 }}
        className="flex flex-wrap gap-3.5 justify-center will-change-transform"
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-white text-slate-950 text-sm font-semibold hover:bg-gray-200 hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          <span>{t.hero.ctaProjects}</span>
          <ArrowDownRight className="w-4 h-4" />
        </a>
        <a
          href="#experience"
          className="px-7 py-3 rounded-full border border-white/15 bg-white/5 hover:border-white/30 hover:bg-white/10 text-sm font-medium text-gray-200 transition-all"
        >
          {t.hero.ctaExperience}
        </a>
        <a
          href="#contact"
          className="px-7 py-3 rounded-full border border-cyan-500/40 bg-cyan-500/10 text-cyan-300 hover:border-cyan-400 hover:bg-cyan-500/15 text-sm font-medium transition-all"
        >
          {t.hero.ctaContact}
        </a>
        {SHOW_CV_DOWNLOAD && (
          <a
            href={cvHref}
            download
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-indigo-400/40 bg-indigo-500/10 text-indigo-300 hover:border-indigo-400 text-sm font-medium transition-all"
          >
            <Download className="w-4 h-4" />
            <span>{t.hero.ctaCv}</span>
          </a>
        )}
      </motion.div>
    </section>
  );
}
