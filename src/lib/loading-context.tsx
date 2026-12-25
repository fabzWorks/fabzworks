"use client";

import {
  createContext,
  useCallback,
  useContext,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/lib/language-context";

type LoadingContextValue = {
  setLoading: (key: string, loading: boolean) => void;
};

const LoadingContext = createContext<LoadingContextValue | null>(null);

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<string[]>([]);
  const timers = useRef(new Map<string, ReturnType<typeof setTimeout>>());

  const setLoading = useCallback((key: string, loading: boolean) => {
    const pendingTimer = timers.current.get(key);
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      timers.current.delete(key);
    }

    if (loading) {
      const timer = setTimeout(() => {
        setActive((current) => (current.includes(key) ? current : [...current, key]));
        timers.current.delete(key);
      }, 160);
      timers.current.set(key, timer);
    } else {
      setActive((current) => current.filter((item) => item !== key));
    }
  }, []);

  return (
    <LoadingContext.Provider value={{ setLoading }}>
      {children}
      <BrandLoader visible={active.length > 0} />
    </LoadingContext.Provider>
  );
}

export function useGlobalLoader() {
  const context = useContext(LoadingContext);
  if (!context) throw new Error("useGlobalLoader must be used within LoadingProvider");
  return context;
}

export function BrandLoader({ visible = true }: { visible?: boolean }) {
  const { lang } = useLanguage();
  const label = lang === "ur" ? "لوڈ ہو رہا ہے" : "Loading";

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label={label}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-[1000] grid place-items-center bg-[var(--bg)]/90 px-6 backdrop-blur-xl"
        >
          <div className="flex flex-col items-center">
            <div className="relative grid h-32 w-32 place-items-center">
              <motion.div
                aria-hidden="true"
                className="absolute inset-1 rounded-full border border-[var(--accent)]/20 border-t-[var(--accent)] border-r-[var(--accent)]/60"
                animate={{ rotate: 360 }}
                transition={{ duration: 2.2, ease: "linear", repeat: Infinity }}
              />
              <motion.div
                aria-hidden="true"
                className="absolute inset-4 rounded-full border border-dashed border-[var(--accent)]/25"
                animate={{ rotate: -360, scale: [1, 0.94, 1] }}
                transition={{ rotate: { duration: 8, ease: "linear", repeat: Infinity }, scale: { duration: 2.4, repeat: Infinity, ease: "easeInOut" } }}
              />
              <motion.div
                className="relative h-[68px] w-[68px] overflow-hidden rounded-2xl shadow-[0_12px_45px_var(--accent-soft)] ring-1 ring-[var(--accent)]/35"
                animate={{ y: [0, -5, 0], scale: [1, 1.06, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Image src="/images/logo.png" alt="FabzWorks" fill priority sizes="68px" className="object-cover" />
              </motion.div>
              <motion.span
                aria-hidden="true"
                className="absolute right-3 top-5 h-2 w-2 rounded-full bg-[var(--accent)] shadow-[0_0_14px_var(--accent)]"
                animate={{ scale: [0.7, 1.35, 0.7], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
            <p className="mt-3 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.24em] text-[var(--text-muted)]">{label}</p>
            <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((dot) => (
                <motion.span
                  key={dot}
                  className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  animate={{ y: [0, -4, 0], opacity: [0.35, 1, 0.35] }}
                  transition={{ duration: 0.75, repeat: Infinity, delay: dot * 0.14, ease: "easeInOut" }}
                />
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
