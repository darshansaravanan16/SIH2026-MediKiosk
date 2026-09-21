"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { getCurrentLanguage, LANGUAGES, type LanguageCode } from "@/lib/i18n";

/**
 * Returns the BCP-47 TTS language tag for the given language code.
 * e.g. "hi" → "hi-IN", "ta" → "ta-IN"
 */
function getTtsLang(lang: LanguageCode): string {
  return LANGUAGES.find((l) => l.code === lang)?.ttsLang ?? "en-IN";
}

/** Picks the best available voice for the requested BCP-47 lang tag */
function pickVoice(ttsLang: string): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  // 1. Exact match (e.g. "hi-IN")
  const exact = voices.find(
    (v) => v.lang === ttsLang && !v.name.toLowerCase().includes("compact")
  );
  if (exact) return exact;

  // 2. Prefix match (e.g. lang starts with "hi")
  const prefix = ttsLang.split("-")[0];
  const prefixMatch = voices.find((v) => v.lang.startsWith(prefix));
  if (prefixMatch) return prefixMatch;

  // 3. Fall back to best English-Indian voice
  const enFallbacks = ["en-IN", "en-GB", "en-AU", "en-US"];
  for (const fallback of enFallbacks) {
    const match = voices.find(
      (v) => v.lang === fallback && !v.name.toLowerCase().includes("compact")
    );
    if (match) return match;
  }

  // 4. Last resort: first available voice
  return voices[0] ?? null;
}

/** Returns voices, waiting for the `voiceschanged` event if needed */
function loadVoices(): Promise<SpeechSynthesisVoice[]> {
  return new Promise((resolve) => {
    const voices = window.speechSynthesis.getVoices();
    if (voices.length) {
      resolve(voices);
      return;
    }
    const handler = () => {
      resolve(window.speechSynthesis.getVoices());
      window.speechSynthesis.removeEventListener("voiceschanged", handler);
    };
    window.speechSynthesis.addEventListener("voiceschanged", handler);
    // Timeout safety — resolve after 2s even if event never fires
    setTimeout(() => resolve(window.speechSynthesis.getVoices()), 2000);
  });
}

interface UseTTSReturn {
  isPlaying: boolean;
  speak: (text: string, lang?: LanguageCode) => void;
  stop: () => void;
  toggle: (text: string, lang?: LanguageCode) => void;
}

export function useTTS(): UseTTSReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const keepAliveRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopKeepAlive = () => {
    if (keepAliveRef.current) {
      clearInterval(keepAliveRef.current);
      keepAliveRef.current = null;
    }
  };

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    stopKeepAlive();
    setIsPlaying(false);
  }, []);

  // Chrome bug: speechSynthesis pauses after ~15s — keep it alive
  const startKeepAlive = () => {
    stopKeepAlive();
    keepAliveRef.current = setInterval(() => {
      if (!window.speechSynthesis.speaking) {
        stopKeepAlive();
        return;
      }
      window.speechSynthesis.pause();
      window.speechSynthesis.resume();
    }, 10000);
  };

  const speak = useCallback(
    async (text: string, lang?: LanguageCode) => {
      // Cancel any ongoing speech first
      window.speechSynthesis.cancel();
      stopKeepAlive();

      await loadVoices();

      // Use the passed lang, or fall back to whatever is currently selected
      const activeLang: LanguageCode = lang ?? getCurrentLanguage();
      const ttsLang = getTtsLang(activeLang);

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = ttsLang;
      utterance.rate = 0.92;   // slightly slower = clearer
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      const voice = pickVoice(ttsLang);
      if (voice) utterance.voice = voice;

      utterance.onstart = () => {
        setIsPlaying(true);
        startKeepAlive();
      };
      utterance.onend = () => {
        stopKeepAlive();
        setIsPlaying(false);
      };
      utterance.onerror = () => {
        stopKeepAlive();
        setIsPlaying(false);
      };

      // Small delay before speaking — avoids Chrome's race condition
      setTimeout(() => window.speechSynthesis.speak(utterance), 100);
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  const toggle = useCallback(
    (text: string, lang?: LanguageCode) => {
      if (isPlaying) {
        stop();
      } else {
        speak(text, lang);
      }
    },
    [isPlaying, speak, stop]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      stopKeepAlive();
    };
  }, []);

  return { isPlaying, speak, stop, toggle };
}
