/**
 * useLanguage — React hook that subscribes to the global "languagechange"
 * event fired by setLanguage() in i18n.ts.
 *
 * Components that call this hook will automatically re-render whenever the
 * user switches the language, ensuring translated strings are always fresh.
 */
"use client";

import { useState, useEffect, useCallback } from "react";
import { getCurrentLanguage, t, type LanguageCode } from "@/lib/i18n";

export function useLanguage() {
  const [lang, setLang] = useState<LanguageCode>("en");

  useEffect(() => {
    // Hydrate from localStorage after mount
    setLang(getCurrentLanguage());

    const handler = () => setLang(getCurrentLanguage());
    window.addEventListener("languagechange", handler);
    return () => window.removeEventListener("languagechange", handler);
  }, []);

  // Stable translate helper bound to the current language
  const translate = useCallback(
    (key: string) => t(key, lang),
    [lang]
  );

  return { lang, translate };
}
