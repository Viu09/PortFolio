"use client";

import { useEffect, useState } from "react";

const STORAGE_KEY = "portfolio_lang";
const STORAGE_SET_KEY = "portfolio_lang_set";

const isValid = (value) => value === "fr" || value === "en";

/** True while the visitor has not chosen a language (browser only). */
const hasNoChoice = () => {
  const stored = window.sessionStorage.getItem(STORAGE_KEY);
  const isSet = window.sessionStorage.getItem(STORAGE_SET_KEY) === "1";
  return !isSet && !isValid(stored);
};

/**
 * Persisted language selection stored in sessionStorage.
 * Uses a guard flag to avoid overriding manual user choices.
 */
export function useLang(defaultLang = "fr", paramLang) {
  const [lang, setLangState] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = window.sessionStorage.getItem(STORAGE_KEY);
      const isSet = window.sessionStorage.getItem(STORAGE_SET_KEY) === "1";
      if (isSet && isValid(stored)) return stored;
    }
    if (isValid(paramLang)) return paramLang;
    return defaultLang;
  });

  const setLang = (nextLang) => {
    setLangState(nextLang);
    if (typeof window === "undefined") return;
    window.sessionStorage.setItem(STORAGE_KEY, nextLang);
    window.sessionStorage.setItem(STORAGE_SET_KEY, "1");
  };

  // Adopt a new URL language while the visitor has not chosen one. Adjusted during render (React's
  // "adjusting state when a prop changes" pattern) rather than with setState inside an effect.
  const [seenParam, setSeenParam] = useState(paramLang);
  if (paramLang !== seenParam) {
    setSeenParam(paramLang);
    if (isValid(paramLang) && typeof window !== "undefined" && hasNoChoice()) setLangState(paramLang);
  }

  // Persist the adopted URL language (storage only: no state update here).
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!isValid(paramLang)) return;
    if (hasNoChoice()) {
      window.sessionStorage.setItem(STORAGE_KEY, paramLang);
      window.sessionStorage.setItem(STORAGE_SET_KEY, "1");
    }
  }, [paramLang]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    document.documentElement.lang = lang;
  }, [lang]);

  return { lang, setLang };
}
