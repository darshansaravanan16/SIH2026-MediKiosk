"use client";

import Link from "next/link";
import Image from "next/image";
import { Mic, FileText, ClipboardList, ShieldCheck, Globe, Users, Star, ArrowRight, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";

const FEATURES = [
  {
    icon: Mic,
    title: "Voice-Assisted",
    desc: "Answer questions using voice or touch — no typing required.",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: FileText,
    title: "Smart Medical Records",
    desc: "Digitize prescriptions, reports and previous records instantly.",
    color: "bg-sky-50 text-sky-600",
  },
  {
    icon: ClipboardList,
    title: "Doctor-Ready Summary",
    desc: "Generate a structured history for faster, better consultations.",
    color: "bg-violet-50 text-violet-600",
  },
];

const TRUST_ITEMS = [
  { icon: ShieldCheck, label: "Secure", sub: "End-to-end encrypted" },
  { icon: Users, label: "Consent-based", sub: "DPDP Act 2023" },
  { icon: Globe, label: "Multilingual", sub: "22+ Indian languages" },
  { icon: Star, label: "Doctor Reviewed", sub: "Clinically validated" },
];

export default function Home() {
  const { translate } = useLanguage();
  return (
    <div className="flex flex-col min-h-0">
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-emerald-50/40 to-white">
        {/* Subtle background decoration */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-100/40 rounded-full blur-3xl" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-sky-100/30 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left: Text content */}
            <div className="flex flex-col gap-6">
              <div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0f2744] leading-tight">
                  MediKiosk{" "}
                  <span className="text-emerald-500">AI</span>
                </h1>
                <p className="mt-3 text-lg sm:text-xl font-medium text-slate-600">
                  {translate("tagline")}
                </p>
              </div>

              <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-lg">
                {translate("Capture your medical history, digitize documents, and prepare a structured summary before you meet your doctor — all in minutes.")}
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <Link href="/identify" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="w-full sm:w-auto text-base font-semibold px-8 py-6 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg shadow-emerald-200 hover:shadow-emerald-300 transition-all duration-200 flex items-center gap-2 min-h-[56px]"
                    id="btn-start-checkin"
                  >
                    {translate("start_checkin")}
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <button
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3 rounded-xl border-2 border-slate-200 text-slate-600 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50/50 transition-all duration-200 text-base font-medium min-h-[56px]"
                  id="btn-how-it-works"
                  onClick={() => document.getElementById("features")?.scrollIntoView({ behavior: "smooth" })}
                >
                  {translate("How it works")}
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Quick stats */}
              <div className="flex items-center gap-6 pt-2 text-sm text-slate-500">
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-emerald-400" />
                  ABHA Integrated
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-sky-400" />
                  DPDP 2023 Secured
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-violet-400" />
                  Ayush Compliant
                </div>
              </div>
            </div>

            {/* Right: Visual card */}
            <div className="hidden lg:flex justify-center items-center">
              <div className="relative">
                {/* Decorative card */}
                <div className="w-96 h-96 rounded-3xl bg-gradient-to-br from-[#0f2744] to-emerald-800 p-8 flex flex-col gap-6 shadow-2xl">
                  <div className="bg-white rounded-2xl px-4 py-2 inline-flex items-center">
                    <Image
                      src="/logo.jpg"
                      alt="MediKiosk AI"
                      width={896}
                      height={423}
                      className="h-10 w-auto object-contain"
                    />
                  </div>
                  <div className="flex flex-col gap-4 mt-4">
                    {[
                      { label: "Patient identified", value: "ABHA verified", dot: "bg-emerald-400" },
                      { label: "Consent recorded", value: "DPDP compliant", dot: "bg-sky-400" },
                      { label: "History captured", value: "AI-structured", dot: "bg-violet-400" },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between bg-white/10 rounded-xl px-4 py-3">
                        <div className="flex items-center gap-2">
                          <div className={`h-2.5 w-2.5 rounded-full ${item.dot}`} />
                          <span className="text-white/80 text-sm">{item.label}</span>
                        </div>
                        <span className="text-white text-sm font-medium">{item.value}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-auto text-center text-white/50 text-xs">
                    Designed for hospital kiosk environments
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-2 border border-emerald-100">
                  <ShieldCheck className="h-5 w-5 text-emerald-500" />
                  <div>
                    <div className="text-xs font-semibold text-slate-800">Secure & Private</div>
                    <div className="text-[10px] text-slate-500">End-to-end encrypted</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section id="features" className="bg-white py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0f2744]">
              {translate("Everything you need for a smarter consultation")}
            </h2>
            <p className="mt-3 text-slate-500 max-w-xl mx-auto">
              {translate("MediKiosk AI guides patients through a structured, consent-based health history collection workflow.")}
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="group relative bg-white rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all duration-200"
              >
                <div className={`inline-flex p-3 rounded-xl ${f.color} mb-4`}>
                  <f.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">{translate(f.title)}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{translate(f.desc)}</p>
                <div className="absolute inset-0 rounded-2xl ring-2 ring-emerald-500/0 group-hover:ring-emerald-500/10 transition-all" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRUST SECTION ────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-emerald-50 to-white py-14 sm:py-16 border-t border-emerald-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <p className="text-center text-sm font-semibold uppercase tracking-widest text-emerald-600 mb-8">
            Designed for secure and efficient healthcare workflows
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {TRUST_ITEMS.map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2 text-center">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-emerald-200 shadow-sm">
                  <item.icon className="h-5 w-5 text-emerald-600" />
                </div>
                <span className="text-sm font-semibold text-slate-800">{item.label}</span>
                <span className="text-xs text-slate-500">{item.sub}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BOTTOM CTA ───────────────────────────────────────── */}
      <section className="bg-[#0f2744] py-14 sm:py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center gap-5">
          <h2 className="text-2xl sm:text-3xl font-bold text-white">
            {translate("Ready to begin your consultation?")}
          </h2>
          <p className="text-slate-400 text-base">
            {translate("Your information is encrypted, consent-based, and never shared without your permission.")}
          </p>
          <Link href="/identify">
            <Button
              size="lg"
              className="text-base font-semibold px-10 py-6 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-900/40 transition-all duration-200 flex items-center gap-2 min-h-[56px]"
              id="btn-start-checkin-bottom"
            >
              Start Patient Check-in
              <ArrowRight className="h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
