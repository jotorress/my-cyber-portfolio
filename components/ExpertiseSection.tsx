"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ShieldCheck,
  BrainCircuit,
  Server,
  Blocks,
  Terminal,
} from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import { TechIcon } from "@/components/TechIcons";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

const DOMAIN_META: Record<
  string,
  {
    icon: React.ComponentType<{ className?: string }>;
    color: string;
    borderHover: string;
    spotlight: string;
  }
> = {
  security: {
    icon: ShieldCheck,
    color: "text-cyan-400",
    borderHover: "hover:border-cyan-500/40",
    spotlight: "rgba(34, 211, 238, 0.14)",
  },
  ai: {
    icon: BrainCircuit,
    color: "text-indigo-400",
    borderHover: "hover:border-indigo-500/40",
    spotlight: "rgba(129, 140, 248, 0.14)",
  },
  cloud: {
    icon: Server,
    color: "text-blue-400",
    borderHover: "hover:border-blue-500/40",
    spotlight: "rgba(96, 165, 250, 0.14)",
  },
  governance: {
    icon: Blocks,
    color: "text-emerald-400",
    borderHover: "hover:border-emerald-500/40",
    spotlight: "rgba(52, 211, 153, 0.14)",
  },
  ot: {
    icon: Terminal,
    color: "text-rose-400",
    borderHover: "hover:border-rose-500/40",
    spotlight: "rgba(251, 113, 133, 0.14)",
  },
};

export function ExpertiseSection() {
  const { locale, t } = useTranslation();
  const [selectedStackIdx, setSelectedStackIdx] = useState<number | "all">("all");

  const visibleCategories =
    selectedStackIdx === "all"
      ? t.expertise.stackCategories
      : [t.expertise.stackCategories[selectedStackIdx]].filter(Boolean);

  return (
    <section id="expertise" className="relative z-10 px-4 py-24 max-w-6xl mx-auto">
      <Reveal>
        <div className="text-center mb-14">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3">
            {t.expertise.sectionLabel}
          </p>
          <h3 className="text-3xl md:text-4xl font-bold text-gray-100">
            {t.expertise.heading}
          </h3>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
        {t.expertise.domains.map((domain, idx) => {
          const meta = DOMAIN_META[domain.id] ?? DOMAIN_META.security;
          const Icon = meta.icon;

          return (
            <Reveal key={domain.id} delayMs={idx * 60}>
              <SpotlightCard
                spotlightColor={meta.spotlight}
                className={`h-full p-7 rounded-2xl bg-[#0B1120]/80 border border-white/10 ${meta.borderHover} transition-all duration-300`}
              >
                <div>
                  <Icon className={`w-8 h-8 ${meta.color} mb-5`} />
                  <h4 className="text-lg font-semibold mb-2.5 text-gray-100">
                    {domain.title}
                  </h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-5">
                    {domain.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {domain.highlights.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-gray-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <Reveal delayMs={120}>
        <div className="p-7 rounded-2xl bg-[#0B1120]/70 border border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <h4 className="text-sm font-mono uppercase tracking-wider text-gray-300">
              {t.expertise.stackHeading}
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {(["all", ...t.expertise.stackCategories.map((_, i) => i)] as const).map(
                (key) => {
                  const isAll = key === "all";
                  const label = isAll
                    ? locale === "fr"
                      ? "Tout"
                      : "All"
                    : t.expertise.stackCategories[key].label;
                  const active = selectedStackIdx === key;

                  return (
                    <button
                      key={String(key)}
                      type="button"
                      onClick={() => setSelectedStackIdx(key)}
                      className={`relative px-3 py-1 rounded-full text-xs font-mono transition-colors cursor-pointer border ${
                        active
                          ? "text-slate-950 font-semibold border-transparent"
                          : "bg-white/5 text-gray-400 hover:text-gray-200 border-white/10"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="stack-filter-pill"
                          transition={{ type: "spring", stiffness: 360, damping: 30 }}
                          className="absolute inset-0 rounded-full bg-cyan-400 shadow-sm"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{label}</span>
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={String(selectedStackIdx)}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              className={`grid grid-cols-1 ${
                visibleCategories.length > 1 ? "md:grid-cols-3" : "md:grid-cols-1"
              } gap-6`}
            >
              {visibleCategories.map((category) => (
                <div key={category.label} className="space-y-3">
                  <p className="text-xs font-mono font-semibold text-cyan-400 uppercase tracking-wider">
                    {category.label}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-gray-200 hover:border-cyan-400/50 hover:bg-white/10 transition-all"
                      >
                        <TechIcon name={tech} className="w-4 h-4 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}
