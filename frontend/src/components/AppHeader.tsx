"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Globe,
  ShieldCheck,
  Eye,
  ChevronDown,
} from "lucide-react";
import {
  LANGUAGES,
  getCurrentLanguage,
  setLanguage,
  type LanguageCode,
} from "@/lib/i18n";
import KioskAccessibilityModal from "./KioskAccessibilityModal";

export default function AppHeader() {
  const pathname = usePathname();
  const isDoctorView = pathname?.startsWith("/doctor");
  const [currentLang, setCurrentLangState] = useState<LanguageCode>("en");
  const [showLangMenu, setShowLangMenu] = useState(false);
  const [showAccessModal, setShowAccessModal] = useState(false);

  useEffect(() => {
    setCurrentLangState(getCurrentLanguage());
    const handleLangChange = () => setCurrentLangState(getCurrentLanguage());
    window.addEventListener("languagechange", handleLangChange);
    return () => window.removeEventListener("languagechange", handleLangChange);
  }, []);

  const handleSelectLanguage = (code: LanguageCode) => {
    setLanguage(code);
    setCurrentLangState(code);
    setShowLangMenu(false);
  };

  const activeLangOption = LANGUAGES.find((l) => l.code === currentLang) || LANGUAGES[0];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-emerald-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo + Wordmark */}
          <Link
            href="/"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded-md"
          >
            <Image
              src="/logo.jpg"
              alt="MediKiosk AI Logo"
              width={896}
              height={423}
              className="h-11 w-auto object-contain"
              priority
            />
            <span className="sr-only">MediKiosk AI — Home</span>
          </Link>

          {/* Right controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Portal Navigation Switcher */}
            <div className="flex items-center gap-1 p-1 bg-slate-100/90 rounded-full border border-slate-200">
              <Link
                href="/"
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  !isDoctorView && !pathname?.startsWith("/admin")
                    ? "bg-white text-emerald-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Kiosk
              </Link>
              <Link
                href="/doctor"
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  isDoctorView
                    ? "bg-white text-emerald-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Doctor
              </Link>
              <Link
                href="/admin"
                className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                  pathname?.startsWith("/admin")
                    ? "bg-white text-emerald-800 shadow-sm"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Admin
              </Link>
            </div>

            {/* Language dropdown */}
            <div className="relative">
              <button
                type="button"
                aria-label="Select language"
                onClick={() => setShowLangMenu(!showLangMenu)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border border-slate-200 text-slate-700 hover:border-emerald-300 hover:bg-emerald-50/50 transition-all text-xs font-semibold"
              >
                <Globe className="h-3.5 w-3.5 text-emerald-600" />
                <span>{activeLangOption.nativeLabel}</span>
                <ChevronDown className="h-3 w-3 text-slate-400" />
              </button>

              {showLangMenu && (
                <div className="absolute right-0 mt-1.5 w-36 bg-white rounded-2xl border border-slate-200 shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  {LANGUAGES.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleSelectLanguage(lang.code)}
                      className={`w-full text-left px-3.5 py-2 text-xs font-semibold flex items-center justify-between hover:bg-emerald-50 transition-colors ${
                        currentLang === lang.code ? "text-emerald-700 bg-emerald-50/60" : "text-slate-700"
                      }`}
                    >
                      <span>{lang.nativeLabel}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{lang.label}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Accessibility modal trigger */}
            <button
              type="button"
              aria-label="Open Kiosk Accessibility & Controls"
              onClick={() => setShowAccessModal(true)}
              className="p-2 rounded-xl text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 transition-colors"
              title="Kiosk Accessibility (Font Zoom, High Contrast, Nurse Call)"
            >
              <Eye className="h-4 w-4" />
            </button>

            {/* Secure indicator */}
            <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-50 border border-emerald-200 rounded-full text-xs font-medium text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>DPDP Secured</span>
            </div>
          </div>
        </div>
      </header>

      {/* Accessibility modal */}
      <KioskAccessibilityModal
        isOpen={showAccessModal}
        onClose={() => setShowAccessModal(false)}
      />
    </>
  );
}


