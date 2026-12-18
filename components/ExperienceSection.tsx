"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { Briefcase, Calendar, MapPin, ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

function formatAchievement(text: string) {
  const colonIdx = text.indexOf(":");
  if (colonIdx === -1 || colonIdx > 48) {
    return <span>{text}</span>;
  }
  const lead = text.slice(0, colonIdx + 1);
  const rest = text.slice(colonIdx + 1);
  return (
    <span>
      <strong className="text-gray-100 font-semibold">{lead}</strong>
      {rest}
    </span>
  );
}

export function ExperienceSection() {
  const { locale, t } = useTranslation();
  const [activeIdx, setActiveIdx] = useState(0);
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

  const containerY = useTransform(smoothProgress, [0, 1], [40, 0]);
  const containerScale = useTransform(smoothProgress, [0, 1], [0.95, 1]);

  const items = t.experience.items;
  const activeExp = items[activeIdx] ?? items[0];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev > 0 ? prev - 1 : items.length - 1));
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev < items.length - 1 ? prev + 1 : 0));
  };

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="relative z-10 px-4 py-24 max-w-6xl mx-auto border-t border-white/10"
    >
      <Reveal>
        <div className="text-center mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3">
            {t.experience.sectionLabel}
          </p>
          <div className="inline-flex items-center gap-3 justify-center">
            <Briefcase className="w-7 h-7 text-cyan-400" />
            <h3 className="text-3xl md:text-4xl font-bold text-gray-100">
              {t.experience.heading}
            </h3>
          </div>
        </div>
      </Reveal>

      <motion.div
        style={{ y: containerY, scale: containerScale }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start will-change-transform"
      >
        {/* Left selector rail with sliding layoutId highlight */}
        <div className="lg:col-span-5 space-y-2.5">
          {items.map((exp, index) => {
            const isActive = index === activeIdx;
            return (
              <button
                key={`${exp.company}-${index}`}
                type="button"
                onClick={() => setActiveIdx(index)}
                className="relative w-full text-left p-4 rounded-2xl border border-white/10 bg-[#0B1120]/40 hover:bg-[#0B1120]/70 transition-colors flex items-center gap-3.5 cursor-pointer"
              >
                {isActive && (
                  <motion.span
                    layoutId="exp-active-card"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-0 rounded-2xl bg-[#0B1120] border border-cyan-400/50 shadow-[0_0_30px_-10px_rgba(34,211,238,0.25)]"
                    aria-hidden="true"
                  />
                )}
                <div className="relative z-10 flex items-center gap-3.5 w-full min-w-0">
                  <OrganizationLogo
                    logoId={exp.logoId}
                    name={exp.company}
                    kind="company"
                  />
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-semibold truncate ${
                        isActive ? "text-cyan-300" : "text-gray-100"
                      }`}
                    >
                      {exp.role}
                    </p>
                    <p className="text-xs text-gray-400 truncate mt-0.5">
                      {exp.company} · {exp.period}
                    </p>
                  </div>
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 transition-transform ${
                      isActive ? "bg-cyan-400 scale-110" : "bg-white/15"
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right interactive stage with AnimatePresence */}
        <div className="lg:col-span-7">
          <SpotlightCard className="p-7 sm:p-8 rounded-2xl bg-[#0B1120]/90 border border-white/15 min-h-[340px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeIdx}-${locale}`}
                initial={{ opacity: 0, y: 12, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.99 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-white/10">
                  <div className="flex items-center gap-4">
                    <OrganizationLogo
                      logoId={activeExp.logoId}
                      name={activeExp.company}
                      kind="company"
                    />
                    <div>
                      <h4 className="text-xl sm:text-2xl font-bold text-gray-100">
                        {activeExp.role}
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-gray-400 mt-1">
                        <span className="font-medium text-gray-200">
                          {activeExp.company}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-gray-400">
                          <MapPin className="w-3.5 h-3.5 text-gray-500" />
                          {activeExp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-300 text-xs font-mono shrink-0">
                    <Calendar className="w-3.5 h-3.5" />
                    {activeExp.period}
                  </span>
                </div>

                <ul className="space-y-3">
                  {activeExp.achievements.map((item, i) => (
                    <li
                      key={i}
                      className="text-gray-300 text-sm sm:text-[15px] flex items-start leading-relaxed"
                    >
                      <span className="text-cyan-400 mr-2.5 mt-0.5 shrink-0">•</span>
                      {formatAchievement(item)}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
              <span>
                {String(activeIdx + 1).padStart(2, "0")} /{" "}
                {String(items.length).padStart(2, "0")}
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label={locale === "fr" ? "Expérience précédente" : "Previous experience"}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/40 text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label={locale === "fr" ? "Expérience suivante" : "Next experience"}
                  className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-cyan-400/40 text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </motion.div>
    </section>
  );
}
