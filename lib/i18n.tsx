"use client";

import React, { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { MotionConfig } from "framer-motion";
import en from "@/locales/en.json";
import fr from "@/locales/fr.json";

export type Locale = "en" | "fr";
export type Dictionary = typeof en;

const dictionaries: Record<Locale, Dictionary> = { en, fr };
const STORAGE_KEY = "portfolio-locale";

const listeners = new Set<() => void>();

function readStoredLocale(): Locale {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "fr" ? "fr" : "en";
  } catch {
    return "en";
  }
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", handleStorage);
  };
}

function setStoredLocale(next: Locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, next);
  } catch {
    // Ignore storage errors in restricted environments
  }
  listeners.forEach((listener) => listener());
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: Dictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore<Locale>(subscribe, readStoredLocale, () => "en");

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value: LanguageContextValue = {
    locale,
    setLocale: setStoredLocale,
    t: dictionaries[locale],
  };

  return (
    <MotionConfig reducedMotion="user">
      <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
    </MotionConfig>
  );
}

export function useTranslation() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useTranslation must be used within a LanguageProvider");
  }
  return ctx;
}
