"use client";

import {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Lang = "en" | "ur";

interface LanguageContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);
const LANG_KEY = "fabzworks-lang";

function readStoredLanguage(): Lang {
  try {
    return window.localStorage.getItem(LANG_KEY) === "ur" ? "ur" : "en";
  } catch {
    return "en";
  }
}

function applyLanguage(lang: Lang) {
  const root = document.documentElement;
  root.setAttribute("lang", lang);
  root.setAttribute("dir", lang === "ur" ? "rtl" : "ltr");
  root.classList.toggle("font-urdu", lang === "ur");
  root.classList.remove("language-pending");
  try {
    window.localStorage.setItem(LANG_KEY, lang);
  } catch {
    // The language still works for this visit if storage is unavailable.
  }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const stored = readStoredLanguage();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time hydration of client-only localStorage state, cannot run during render (SSR has no localStorage)
    setLangState(stored);
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) applyLanguage(lang);
  }, [lang, ready]);

  const setLang = useCallback((next: Lang) => {
    applyLanguage(next);
    setLangState(next);
  }, []);
  const toggleLang = useCallback(() => {
    setLang(lang === "en" ? "ur" : "en");
  }, [lang, setLang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
