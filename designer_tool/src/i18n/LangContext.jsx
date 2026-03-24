import { createContext, useContext, useState, useCallback } from "react";
import { translations, LANGUAGES } from "./translations";

// ─────────────────────────────────────────────────────────────────────────────
// Context
// ─────────────────────────────────────────────────────────────────────────────

const LangContext = createContext(null);

// ─────────────────────────────────────────────────────────────────────────────
// Provider
// ─────────────────────────────────────────────────────────────────────────────

export function LangProvider({ children }) {
  // Sprache aus localStorage laden, Fallback auf Deutsch
  const [lang, setLang] = useState(
    () => localStorage.getItem("ds-lang") ?? "de"
  );

  const changeLang = useCallback((code) => {
    localStorage.setItem("ds-lang", code);
    setLang(code);
  }, []);

  /**
   * Übersetzungsfunktion
   *
   *   t("key")       →  einfache Übersetzung
   *   t("key", n)    →  Pluralform mit Zähler-Interpolation
   *                     Wählt automatisch _singular oder _plural Suffix
   *                     und ersetzt {n} durch den Zähler
   */
  const t = useCallback(
    (key, n) => {
      if (n !== undefined) {
        const pluralKey = n === 1 ? `${key}_singular` : `${key}_plural`;
        const raw =
          translations[pluralKey]?.[lang] ??
          translations[pluralKey]?.de ??      // Fallback auf Deutsch
          `[${pluralKey}]`;                   // Debug-Marker bei fehlendem Key
        return raw.replace("{n}", String(n));
      }

      return (
        translations[key]?.[lang] ??
        translations[key]?.de ??
        `[${key}]`
      );
    },
    [lang]
  );

  return (
    <LangContext.Provider value={{ lang, changeLang, t, LANGUAGES }}>
      {children}
    </LangContext.Provider>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Hook
// ─────────────────────────────────────────────────────────────────────────────

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang() muss innerhalb von <LangProvider> verwendet werden");
  return ctx;
}
