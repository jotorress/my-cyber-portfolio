"use client";

import React from "react";
import { motion } from "framer-motion";

interface ProjectVisualProps {
  title: string;
}

function getVisualType(title: string) {
  const t = title.toLowerCase();
  if (t.includes("isecure")) return "isecure";
  if (t.includes("omega")) return "omega";
  if (t.includes("transformer")) return "transformers";
  if (t.includes("iam") || t.includes("rbac")) return "cv-platform";
  if (t.includes("fine-tuning")) return "llm";
  if (t.includes("ivideo")) return "ivideo";
  if (t.includes("igym")) return "igym";
  return "default";
}

export function ProjectVisual({ title }: ProjectVisualProps) {
  const type = getVisualType(title);

  return (
    <div className="relative mb-5 h-28 w-full rounded-xl border border-white/10 bg-[#050A14] overflow-hidden flex items-center justify-center px-3 group">
      {/* Subtle blueprint grid */}
      <div
        className="absolute inset-0 opacity-25 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.28) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
        aria-hidden="true"
      />

      {type === "isecure" && (
        <div className="relative z-10 flex items-center gap-2 font-mono text-[10px]">
          <motion.div
            whileHover={{ scale: 1.06 }}
            className="px-2.5 py-1.5 rounded-lg border border-rose-500/40 bg-rose-500/10 text-rose-300"
          >
            Red Agent
          </motion.div>
          <span className="text-gray-500">⇄</span>
          <motion.div
            whileHover={{ scale: 1.06 }}
            className="px-2.5 py-1.5 rounded-lg border border-cyan-500/40 bg-cyan-500/10 text-cyan-300"
          >
            Blue Agent
          </motion.div>
          <span className="text-gray-500">→</span>
          <motion.div
            whileHover={{ scale: 1.06 }}
            className="px-2.5 py-1.5 rounded-lg border border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
          >
            Evaluator
          </motion.div>
        </div>
      )}

      {type === "omega" && (
        <div className="relative z-10 flex flex-col items-center gap-2 font-mono text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-1 rounded-md border border-white/15 bg-white/5 text-gray-300">
              Nmap
            </span>
            <span className="text-cyan-400">→</span>
            <span className="px-2 py-1 rounded-md border border-indigo-400/35 bg-indigo-500/10 text-indigo-300">
              TF-IDF
            </span>
            <span className="text-cyan-400">→</span>
            <span className="px-2 py-1 rounded-md border border-cyan-400/35 bg-cyan-500/10 text-cyan-300">
              LinearSVC
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-[10px]">
            F1-score: 0.9938
          </span>
        </div>
      )}

      {type === "transformers" && (
        <div className="relative z-10 flex flex-col items-center gap-2 font-mono text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-1 rounded-md border border-indigo-400/35 bg-indigo-500/10 text-indigo-300">
              Encoder
            </span>
            <span className="text-gray-500">→</span>
            <span className="px-2 py-1 rounded-md border border-cyan-400/40 bg-cyan-500/10 text-cyan-300">
              Multi-Head Attn
            </span>
            <span className="text-gray-500">→</span>
            <span className="px-2 py-1 rounded-md border border-indigo-400/35 bg-indigo-500/10 text-indigo-300">
              Decoder
            </span>
          </div>
          <span className="text-[10px] text-gray-400">WMT14 · FR → EN · PyTorch</span>
        </div>
      )}

      {type === "cv-platform" && (
        <div className="relative z-10 flex flex-col items-center gap-2 font-mono text-[10px]">
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-1 rounded-md border border-white/15 bg-white/5 text-gray-300">
              Client
            </span>
            <span className="text-cyan-400">→</span>
            <span className="px-2.5 py-1 rounded-md border border-emerald-400/40 bg-emerald-500/10 text-emerald-300">
              IAM / RBAC
            </span>
            <span className="text-cyan-400">→</span>
            <span className="px-2 py-1 rounded-md border border-blue-400/35 bg-blue-500/10 text-blue-300">
              PostgreSQL
            </span>
          </div>
          <span className="text-[10px] text-gray-400">OWASP Top 10 Hardened</span>
        </div>
      )}

      {type === "llm" && (
        <div className="relative z-10 flex items-center gap-2 font-mono text-[10px]">
          <span className="px-2.5 py-1.5 rounded-lg border border-white/15 bg-white/5 text-gray-300">
            LLaMA
          </span>
          <span className="text-indigo-400">→</span>
          <span className="px-2.5 py-1.5 rounded-lg border border-indigo-400/40 bg-indigo-500/10 text-indigo-300">
            Fine-Tuning
          </span>
          <span className="text-indigo-400">→</span>
          <span className="px-2.5 py-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/10 text-cyan-300">
            Eval
          </span>
        </div>
      )}

      {type === "ivideo" && (
        <div className="relative z-10 w-full max-w-[230px] space-y-2 font-mono text-[10px]">
          <div className="flex items-center justify-between text-gray-400">
            <span className="px-1.5 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/30 text-cyan-300">
              4K / 8K
            </span>
            <span>Frame A–B</span>
            <span className="px-1.5 py-0.5 rounded bg-indigo-500/10 border border-indigo-400/30 text-indigo-300">
              GIF / AI
            </span>
          </div>
          {/* Mini timeline scrubber */}
          <div className="h-5 rounded-md border border-white/10 bg-white/5 p-1 flex items-center gap-1">
            <div className="h-full w-1/4 rounded-sm bg-white/10" />
            <div className="h-full w-2/4 rounded-sm bg-gradient-to-r from-cyan-400/60 to-indigo-400/60 border border-cyan-300/60" />
            <div className="h-full w-1/4 rounded-sm bg-white/10" />
          </div>
        </div>
      )}

      {type === "igym" && (
        <div className="relative z-10 flex items-center gap-3 font-mono text-[10px]">
          {/* Mini phone frame */}
          <div className="w-12 h-20 rounded-lg border border-white/20 bg-slate-900 p-1.5 flex flex-col justify-between">
            <div className="w-5 h-1 mx-auto rounded-full bg-white/20" />
            <div className="space-y-1">
              <div className="h-2 rounded bg-cyan-400/40" />
              <div className="h-2 w-3/4 rounded bg-indigo-400/40" />
              <div className="h-2 w-1/2 rounded bg-emerald-400/40" />
            </div>
            <div className="h-1.5 w-full rounded bg-white/10" />
          </div>
          <div className="text-left space-y-1 text-gray-300">
            <p className="text-cyan-300 font-semibold">Anatomy & Sets</p>
            <p className="text-gray-400">Expo · Supabase</p>
          </div>
        </div>
      )}
    </div>
  );
}
