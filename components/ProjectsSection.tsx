"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { FolderGit2, ExternalLink } from "lucide-react";
import { useTranslation } from "@/lib/i18n";
import { TechIcon } from "@/components/TechIcons";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { SpotlightCard } from "@/components/SpotlightCard";

type ProjectFilter = "all" | "ai" | "security" | "apps";

function getProjectGroup(category: string): ProjectFilter {
  const c = category.toLowerCase();
  if (
    c.includes("appsec") ||
    c.includes("security") ||
    c.includes("sécurité") ||
    c.includes("cybersécurité") ||
    c.includes("cybersecurity")
  ) {
    return "security";
  }
  if (c.includes("desktop") || c.includes("mobile")) {
    return "apps";
  }
  return "ai";
}

export function ProjectsSection() {
  const { locale, t } = useTranslation();
  const [filter, setFilter] = useState<ProjectFilter>("all");
  const sectionRef = useRef<HTMLElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 0.25"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.001,
  });

  const gridY = useTransform(smoothProgress, [0, 1], [44, 0]);
  const gridScale = useTransform(smoothProgress, [0, 1], [0.95, 1]);

  const filters: { id: ProjectFilter; label: string }[] = [
    { id: "all", label: locale === "fr" ? "Tous" : "All" },
    { id: "security", label: locale === "fr" ? "Cybersécurité" : "Cybersecurity" },
    { id: "ai", label: locale === "fr" ? "IA & Deep Learning" : "AI & Deep Learning" },
    { id: "apps", label: locale === "fr" ? "Apps Desktop & Mobile" : "Desktop & Mobile" },
  ];

  const filteredProjects =
    filter === "all"
      ? t.projects.items
      : t.projects.items.filter((p) => {
          const cat = p.category.toLowerCase();
          if (filter === "security") {
            return (
              cat.includes("security") ||
              cat.includes("sécurité") ||
              cat.includes("appsec") ||
              cat.includes("cybersécurité") ||
              cat.includes("cybersecurity")
            );
          }
          if (filter === "ai") {
            return (
              cat.includes("ai") ||
              cat.includes("ia") ||
              cat.includes("ml") ||
              cat.includes("deep learning") ||
              cat.includes("nlp")
            );
          }
          return getProjectGroup(p.category) === "apps";
        });

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative z-10 px-4 py-24 max-w-6xl mx-auto border-t border-white/10"
    >
      <Reveal>
        <div className="text-center mb-10">
          <p className="text-xs font-mono uppercase tracking-widest text-cyan-400 mb-3">
            {t.projects.sectionLabel}
          </p>
          <div className="inline-flex items-center gap-3 justify-center">
            <FolderGit2 className="w-7 h-7 text-cyan-400" />
            <h3 className="text-3xl md:text-4xl font-bold text-gray-100">
              {t.projects.heading}
            </h3>
          </div>
        </div>
      </Reveal>

      <div className="flex flex-wrap justify-center gap-2 mb-12">
        {filters.map((item) => {
          const active = filter === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`relative px-4 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer border ${
                active
                  ? "text-slate-950 font-semibold border-transparent"
                  : "bg-white/5 text-gray-400 border-white/10 hover:text-gray-200 hover:border-white/25"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 360, damping: 30 }}
                  className="absolute inset-0 rounded-full bg-cyan-400 shadow-sm"
                  aria-hidden="true"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        style={{ y: gridY, scale: gridScale }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 will-change-transform"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: -12 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <SpotlightCard className="h-full p-7 rounded-2xl bg-[#0B1120]/80 border border-white/10 hover:border-cyan-500/40 transition-colors duration-300">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-400/25 text-[11px] font-mono text-indigo-300">
                      {project.category}
                    </span>
                    <span className="text-xs font-mono text-cyan-400">
                      {project.period}
                    </span>
                  </div>

                  <ProjectVisual title={project.title} />

                  <h4 className="text-lg font-bold text-gray-100 mb-3 leading-snug">
                    {project.title}
                  </h4>

                  <p className="text-gray-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[11px] font-mono text-gray-300"
                      >
                        <TechIcon name={tech} className="w-3.5 h-3.5 shrink-0" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    <span>{t.projects.viewGithub}</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
