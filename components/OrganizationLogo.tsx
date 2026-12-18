"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Building2, GraduationCap } from "lucide-react";

interface OrganizationLogoProps {
  logoId: string;
  name: string;
  kind?: "company" | "school";
}

const MONOGRAMS: Record<string, { label: string; accent: string }> = {
  euroapi: { label: "EA", accent: "text-cyan-300 border-cyan-500/30 bg-cyan-500/10" },
  powidian: { label: "PW", accent: "text-emerald-300 border-emerald-500/30 bg-emerald-500/10" },
  enel: { label: "EN", accent: "text-blue-300 border-blue-500/30 bg-blue-500/10" },
  siigo: { label: "SG", accent: "text-indigo-300 border-indigo-500/30 bg-indigo-500/10" },
  "insa-cvl": { label: "INSA", accent: "text-rose-300 border-rose-500/30 bg-rose-500/10" },
  unal: { label: "UNAL", accent: "text-amber-300 border-amber-500/30 bg-amber-500/10" },
};

export function OrganizationLogo({
  logoId,
  name,
  kind = "company",
}: OrganizationLogoProps) {
  // Try .svg first, then .png, then clean monogram fallback
  const [stage, setStage] = useState<"svg" | "png" | "fallback">("svg");

  const fallbackMeta = MONOGRAMS[logoId];

  if (stage === "fallback") {
    return (
      <div
        className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 font-mono text-xs font-bold tracking-tight ${
          fallbackMeta?.accent ?? "text-gray-300 border-white/15 bg-white/5"
        }`}
        title={name}
        aria-label={name}
      >
        {fallbackMeta ? (
          <span>{fallbackMeta.label}</span>
        ) : kind === "school" ? (
          <GraduationCap className="w-5 h-5" />
        ) : (
          <Building2 className="w-5 h-5" />
        )}
      </div>
    );
  }

  const src = `/logos/${logoId}.${stage}`;

  return (
    <div className="w-11 h-11 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center shrink-0 overflow-hidden p-1.5">
      <Image
        src={src}
        alt={`${name} logo`}
        width={40}
        height={40}
        unoptimized
        className="w-full h-full object-contain"
        onError={() => {
          setStage((prev) => (prev === "svg" ? "png" : "fallback"));
        }}
      />
    </div>
  );
}
