"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "motion/react";
import type { Locale } from "@/types/portfolio";

export type MotionPreference = "system" | "full";

interface AppContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  motionPreference: MotionPreference;
  setMotionPreference: (pref: MotionPreference) => void;
  toggleMotionPreference: () => void;
}

const LocaleContext = createContext<AppContextValue | null>(null);

export function AppProviders({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [motionPreference, setMotionPreferenceState] =
    useState<MotionPreference>("system");

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === "en" ? "id" : "en"));
  }, []);

  const setMotionPreference = useCallback((next: MotionPreference) => {
    setMotionPreferenceState(next);
  }, []);

  const toggleMotionPreference = useCallback(() => {
    setMotionPreferenceState((prev) => (prev === "system" ? "full" : "system"));
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  useEffect(() => {
    document.documentElement.dataset.motion = motionPreference;
  }, [motionPreference]);

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      motionPreference,
      setMotionPreference,
      toggleMotionPreference,
    }),
    [
      locale,
      setLocale,
      toggleLocale,
      motionPreference,
      setMotionPreference,
      toggleMotionPreference,
    ]
  );

  return (
    <MotionConfig
      reducedMotion={motionPreference === "full" ? "never" : "user"}
    >
      <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
    </MotionConfig>
  );
}

export function useLocale(): AppContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) {
    throw new Error("useLocale must be used inside AppProviders");
  }
  return ctx;
}