"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { GraduationCap, Globe2, Calendar, MapPin } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import { OrganizationLogo } from "@/components/OrganizationLogo";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

export function EducationSection() {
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

  const leftX = useTransform(smoothProgress, [0, 1], [-36, 0]);
  const rightX = useTransform(smoothProgress, [0, 1], [36, 0]);
  const cardY = useTransform(smoothProgress, [0, 1], [48, 0]);
  const cardScale = useTransform(smoothProgress, [0, 1], [0.92, 1]);
  const cardOpacity = useTransform(smoothProgress, [0, 0.85], [0.2, 1]);
  const leftRotate = useTransform(smoothProgress, [0, 1], [-1.5, 0]);
  const rightRotate = useTransform(smoothProgress, [0, 1], [1.5, 0]);
  const langY = useTransform(smoothProgress, [0.2, 1], [30, 0]);
  const langOpacity = useTransform(smoothProgress, [0.2, 1], [0.2, 1]);

  return (
    <section
      ref={sectionRef}
      id="education"
      className="relative z-10 px-4 py-24 max-w-5xl mx-auto border-t border-white/10"
    >
      <Reveal>
        <div className="text-center mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-indigo-400 mb-3">
            {t.education.sectionLabel}
          </p>
          <div className="inline-flex items-center gap-3 justify-center">
            <GraduationCap className="w-7 h-7 text-indigo-400" />
            <h3 className="text-3xl md:text-4xl font-bold text-gray-100">
              {t.education.heading}
            </h3>
          </div>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {t.education.degrees.map((edu, idx) => {
          const isLeft = idx === 0;
          return (
            <motion.div
              key={edu.institution}
              style={{
                x: isLeft ? leftX : rightX,
                y: cardY,
                scale: cardScale,
                opacity: cardOpacity,
                rotateZ: isLeft ? leftRotate : rightRotate,
              }}
              className="will-change-transform"
            >
              <SpotlightCard
                spotlightColor="rgba(129, 140, 248, 0.14)"
                className="h-full p-7 rounded-2xl bg-[#0B1120]/80 border border-white/10 hover:border-indigo-400/40 transition-colors"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3.5">
                      <OrganizationLogo
                        logoId={edu.logoId}
                        name={edu.institution}
                        kind="school"
                      />
                      <div>
                        <h4 className="text-lg font-bold text-gray-100">
                          {edu.institution}
                        </h4>
                        <p className="inline-flex items-center gap-1 text-xs text-gray-400 mt-0.5">
                          <MapPin className="w-3.5 h-3.5 text-gray-500" />
                          {edu.location}
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-base font-semibold text-gray-200 leading-snug mb-2">
                    {edu.degree}
                  </p>
                  <p className="text-sm text-gray-400 leading-relaxed mb-5">
                    {edu.specialization}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-indigo-300">
                    <Calendar className="w-3.5 h-3.5" />
                    {edu.period}
                  </span>
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        style={{ y: langY, opacity: langOpacity }}
        className="p-6 rounded-2xl bg-[#0B1120]/60 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 will-change-transform"
      >
        <div className="inline-flex items-center gap-2.5 text-sm font-semibold text-gray-200">
          <Globe2 className="w-5 h-5 text-cyan-400" />
          <span>{t.education.languagesTitle}</span>
        </div>

        <div className="flex flex-wrap gap-3">
          {t.education.languages.map((lang) => (
            <div
              key={lang.name}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10 text-sm"
            >
              <span className="font-medium text-gray-100">{lang.name}</span>
              <span className="text-xs font-mono text-cyan-300">
                {lang.level}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
