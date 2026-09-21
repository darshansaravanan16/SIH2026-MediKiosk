"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useTTS } from "@/hooks/use-tts";
import JourneyProgress from "@/components/JourneyProgress";
import { useLanguage } from "@/hooks/use-language";
import {
  ClipboardList,
  FileText,
  Stethoscope,
  Volume2,
  VolumeX,
  ArrowLeft,
  ArrowRight,
  Loader2,
  ShieldCheck,
  Info,
} from "lucide-react";

// ── Consent items config ────────────────────────────────────────────────────
const CONSENT_ITEMS = [
  {
    id: "medical-history",
    icon: ClipboardList,
    title: "Medical History",
    description:
      "Allow MediKiosk to collect your health information for this consultation session.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    id: "medical-documents",
    icon: FileText,
    title: "Medical Documents",
    description:
      "Allow uploaded prescriptions and reports to be digitized and processed.",
    color: "text-sky-600",
    bg: "bg-sky-50",
  },
  {
    id: "doctor-summary",
    icon: Stethoscope,
    title: "Doctor Summary",
    description:
      "Allow your structured medical history to be shared with the consulting healthcare professional.",
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
] as const;

// ── Page ───────────────────────────────────────────────────────────────────
export default function ConsentPage() {
  const [consentGranted, setConsentGranted] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { translate, lang } = useLanguage();
  const { isPlaying, toggle: toggleAudio, stop: stopAudio } = useTTS();

  // Full consent text used for TTS
  const consentText =
    "By proceeding, you grant MediKiosk AI permission to collect your health history via voice, securely digitize your uploaded medical documents, and share a consolidated summary with your consulting doctor. Your data is protected under the Digital Personal Data Protection Act 2023 and will not be shared with third parties. You can revoke this consent at any time.";

  const handleGrantConsent = async () => {
    if (!consentGranted) {
      toast({
        variant: "destructive",
        title: "Consent Required",
        description:
          "You must agree to the terms to proceed with the consultation.",
      });
      return;
    }

    setLoading(true);
    stopAudio();

    // 1. Attempt Supabase auth & consent insert if available
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (user) {
        // Record granular consent per DPDP Act in Supabase
        await supabase.from("consent_records").insert({
          patient_id: user.id,
          consent_granted: true,
          granted_at: new Date().toISOString(),
          expires_at: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
          user_agent: navigator.userAgent,
        });
      }
    } catch (err) {
      console.warn("Supabase consent recording error (proceeding in demo mode):", err);
    }

    // 2. Always persist consent in localStorage for demo flow continuity
    if (typeof window !== "undefined") {
      localStorage.setItem(
        "medikiosk_demo_consent",
        JSON.stringify({
          granted: true,
          timestamp: new Date().toISOString(),
        })
      );
    }

    toast({
      title: "Consent Granted",
      description: "Your preferences have been securely recorded.",
    });

    // 3. Proceed to Health History interview (Module A)
    router.push("/history");
  };

  return (
    <div className="flex flex-col flex-1 items-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-8 sm:py-12">
      {/* Journey progress */}
      <div className="w-full max-w-3xl mb-8">
        <JourneyProgress currentStep="consent" />
      </div>

      {/* Main card */}
      <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 overflow-hidden">
        {/* Card header strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500" />

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          {/* Heading */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2744]">
                {translate("Your Consent & Privacy")}
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-slate-500 leading-relaxed">
                {translate("Please review how your information will be used.")}
              </p>
            </div>
            {/* Audio toggle */}
            <button
              type="button"
              aria-label={isPlaying ? "Stop audio" : "Listen to consent terms"}
              onClick={() => toggleAudio(consentText, lang)}
              className={[
                "flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all text-sm min-h-[44px]",
                isPlaying
                  ? "border-emerald-400 bg-emerald-50 text-emerald-600"
                  : "border-slate-200 text-slate-500 hover:text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50",
              ].join(" ")}
            >
              {isPlaying ? (
                <VolumeX className="h-4 w-4" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
              <span className="hidden sm:inline text-xs font-medium">
                {isPlaying ? "Stop" : translate("voice_assist")}
              </span>
            </button>
          </div>

          {/* Consent cards */}
          <div className="flex flex-col gap-3">
            {CONSENT_ITEMS.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-4 p-4 rounded-2xl border border-slate-100 hover:border-emerald-100 hover:bg-emerald-50/30 transition-colors"
              >
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0 ${item.bg}`}
                >
                  <item.icon className={`h-5 w-5 ${item.color}`} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800">
                    {translate(item.title)}
                  </p>
                  <p className="text-xs text-slate-500 leading-relaxed mt-0.5">
                    {translate(item.description)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Voluntary consent notice */}
          <div className="flex items-start gap-2 px-4 py-3 bg-slate-50 rounded-xl border border-slate-100">
            <Info className="h-4 w-4 text-slate-400 mt-0.5 flex-shrink-0" />
            <p className="text-xs text-slate-500 leading-relaxed">
              Your consent is voluntary and can be withdrawn according to applicable policy under the DPDP Act 2023. Data is retained only for this consultation session.
            </p>
          </div>

          {/* Master checkbox */}
          <div className="flex items-start gap-3 px-4 py-4 bg-emerald-50 rounded-2xl border border-emerald-100">
            <Checkbox
              id="consent"
              checked={consentGranted}
              onCheckedChange={(checked) => setConsentGranted(checked as boolean)}
              className="mt-0.5 data-[state=checked]:bg-emerald-500 data-[state=checked]:border-emerald-500"
            />
            <div className="flex flex-col gap-0.5">
              <Label
                htmlFor="consent"
                className="text-sm font-semibold text-slate-800 cursor-pointer leading-snug"
              >
                {translate("I understand and agree to the terms above")}
              </Label>
              <p className="text-xs text-slate-500">
                {translate("I authorize the collection and temporary storage of my medical data for this consultation.")}
              </p>
            </div>
          </div>

          {/* Security badge */}
          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
            <span>Data protected under DPDP Act 2023 · End-to-end encrypted</span>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              onClick={() => router.push("/")}
              disabled={loading}
              id="btn-go-back"
              className="flex-1 h-12 rounded-xl border-2 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 font-medium flex items-center justify-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              {translate("Go Back")}
            </Button>
            <Button
              type="button"
              onClick={handleGrantConsent}
              disabled={loading || !consentGranted}
              id="btn-give-consent"
              className="flex-[2] h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-200 hover:shadow-emerald-300 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span role="status">Recording…</span>
                </>
              ) : (
                <>
                  {translate("give_consent")}
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
