"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { getDemoEmailForIdentifier, getDemoPatientProfile, DEMO_PASSWORD } from "@/lib/demo-identity-provider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useTTS } from "@/hooks/use-tts";
import { useLanguage } from "@/hooks/use-language";
import JourneyProgress from "@/components/JourneyProgress";
import KioskQRScanner, { ScannedAbhaPayload } from "@/components/KioskQRScanner";
import { CreditCard, Fingerprint, Smartphone, ArrowRight, Loader2, Volume2, ShieldCheck, QrCode } from "lucide-react";

// ── Identity method config ──────────────────────────────────────────────────
const IDENTITY_METHODS = [
  {
    key: "abha",
    label: "ABHA ID",
    icon: CreditCard,
    placeholder: "12-3456-7890-1234",
    hint: "Your Ayushman Bharat Health Account ID",
  },
  {
    key: "aadhaar",
    label: "Aadhaar",
    icon: Fingerprint,
    placeholder: "1234 5678 9012",
    hint: "Last 4 digits will be masked",
  },
  {
    key: "mobile",
    label: "Mobile",
    icon: Smartphone,
    placeholder: "+91 98765 43210",
    hint: "Registered mobile number",
  },
] as const;

type MethodKey = (typeof IDENTITY_METHODS)[number]["key"];

// ── Page ───────────────────────────────────────────────────────────────────
export default function IdentifyPage() {
  const [identifierType, setIdentifierType] = useState<MethodKey>("abha");
  const [identifierValue, setIdentifierValue] = useState("");
  const [loading, setLoading] = useState(false);
  const [isQrModalOpen, setIsQrModalOpen] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { speak } = useTTS();
  const { lang } = useLanguage();

  const activeMethod = IDENTITY_METHODS.find((m) => m.key === identifierType)!;

  const handleQrScanSuccess = (payload: ScannedAbhaPayload) => {
    setIdentifierType("abha");
    setIdentifierValue(payload.abhaNumber);
    // Also preload full scanned demographic details into local storage
    if (typeof window !== "undefined") {
      const existing = getDemoPatientProfile(payload.abhaNumber) || {
        id: "demo-scanned-" + payload.abhaNumber,
        full_name: payload.name,
        abha_id: payload.abhaNumber,
        date_of_birth: `${payload.yearOfBirth}-01-01`,
        gender: payload.gender,
        phone: payload.mobile,
      };
      localStorage.setItem("medikiosk_demo_patient", JSON.stringify(existing));
    }
    toast({
      title: "ABHA QR Scanned Successfully",
      description: `Loaded profile for ${payload.name} (${payload.abhaNumber})`,
    });
  };

  const handleIdentify = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // 1. Resolve identifier to mock email via our Demo Mapping Layer
    const demoEmail = getDemoEmailForIdentifier(identifierValue);

    if (!demoEmail) {
      toast({
        variant: "destructive",
        title: "Patient Not Found",
        description: "No patient record found for the provided identifier. (Ensure you use a seeded demo ID)",
      });
      setLoading(false);
      return;
    }

    try {
      // 2. Attempt Sign In (result intentionally unused — demo bypass below)
      await supabase.auth.signInWithPassword({
        email: demoEmail,
        password: DEMO_PASSWORD,
      });

      // 3. Mock authentication and save profile to session
      const profile = getDemoPatientProfile(identifierValue);
      if (profile && typeof window !== "undefined") {
        localStorage.setItem("medikiosk_demo_patient", JSON.stringify(profile));
      }

      toast({
        title: "Identity Verified",
        description: "Secure session established successfully.",
      });

      // 4. Proceed to DPDP Consent
      router.push("/consent");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "An unexpected error occurred.";
      toast({
        variant: "destructive",
        title: "Authentication Failed",
        description: msg,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVoiceAssist = () => {
    const text = `Please enter your ${activeMethod.label}. ${activeMethod.hint}.`;
    speak(text, lang);
  };

  return (
    <div className="flex flex-col flex-1 items-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-8 sm:py-12">
      {/* Journey progress */}
      <div className="w-full max-w-3xl mb-8">
        <JourneyProgress currentStep="identify" />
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
                Let's identify you
              </h1>
              <p className="mt-1.5 text-sm sm:text-base text-slate-500 leading-relaxed">
                Enter your ABHA, Aadhaar, or mobile number to securely retrieve your medical records.
              </p>
            </div>
            {/* Voice assist */}
            <button
              type="button"
              aria-label="Listen to instructions"
              onClick={handleVoiceAssist}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-slate-500 hover:text-emerald-600 hover:border-emerald-300 hover:bg-emerald-50 transition-all text-sm min-h-[44px]"
            >
              <Volume2 className="h-4 w-4" />
              <span className="hidden sm:inline text-xs font-medium">Listen</span>
            </button>
          </div>

          {/* Fast ABHA QR scan banner */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950 via-[#0f2744] to-emerald-900 text-white flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 flex items-center justify-center flex-shrink-0">
                <QrCode className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-sm font-semibold">Have an ABHA Card or App?</p>
                <p className="text-xs text-white/70">Instant touchless 1-second camera check-in</p>
              </div>
            </div>
            <Button
              type="button"
              onClick={() => setIsQrModalOpen(true)}
              className="w-full sm:w-auto bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs px-4 h-10 rounded-xl shadow-md shadow-emerald-950/40"
            >
              <QrCode className="w-4 h-4 mr-1.5" />
              Scan QR Code
            </Button>
          </div>

          <form onSubmit={handleIdentify} className="flex flex-col gap-6">
            {/* Identity method cards */}
            <div>
              <Label className="text-sm font-semibold text-slate-700 mb-3 block">
                Or Enter Manually:
              </Label>
              <div
                role="radiogroup"
                aria-label="Choose identification method"
                className="grid grid-cols-3 gap-3"
              >
                {IDENTITY_METHODS.map((method) => {
                  const isActive = identifierType === method.key;
                  return (
                    <button
                      key={method.key}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      id={`method-${method.key}`}
                      onClick={() => {
                        setIdentifierType(method.key);
                        setIdentifierValue("");
                      }}
                      className={[
                        "flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-200 cursor-pointer text-center min-h-[90px] sm:min-h-[100px]",
                        isActive
                          ? "border-emerald-500 bg-emerald-50 shadow-sm shadow-emerald-100"
                          : "border-slate-200 bg-white hover:border-emerald-200 hover:bg-emerald-50/40",
                      ].join(" ")}
                    >
                      <div
                        className={[
                          "flex items-center justify-center w-9 h-9 rounded-full transition-colors",
                          isActive ? "bg-emerald-500 text-white" : "bg-slate-100 text-slate-500",
                        ].join(" ")}
                      >
                        <method.icon className="h-4 w-4" />
                      </div>
                      <span
                        className={[
                          "text-xs sm:text-sm font-semibold",
                          isActive ? "text-emerald-700" : "text-slate-600",
                        ].join(" ")}
                      >
                        {method.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Input field */}
            <div className="flex flex-col gap-2">
              <Label
                htmlFor="identifierValue"
                className="text-sm font-semibold text-slate-700"
              >
                {activeMethod.label} Number
              </Label>
              <Input
                id="identifierValue"
                placeholder={activeMethod.placeholder}
                value={identifierValue}
                onChange={(e) => setIdentifierValue(e.target.value)}
                required
                className="h-14 text-base rounded-xl border-slate-200 focus-visible:ring-emerald-500 focus-visible:border-emerald-500 px-4 placeholder:text-slate-300"
                autoComplete="off"
                aria-describedby="identifier-hint identifier-demo-hint"
              />
              <p id="identifier-hint" className="text-xs text-slate-500">
                {activeMethod.hint}
              </p>
              {identifierType === "abha" && (
                <p id="identifier-demo-hint" className="text-xs text-slate-400">
                  Demo hint:{" "}
                  <code className="bg-slate-100 px-1.5 py-0.5 rounded font-mono text-emerald-700">
                    12-3456-7890-1234
                  </code>
                </p>
              )}
            </div>

            {/* Privacy note */}
            <div className="flex items-start gap-2 px-4 py-3 bg-emerald-50 rounded-xl border border-emerald-100">
              <ShieldCheck className="h-4 w-4 text-emerald-600 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-emerald-700 leading-relaxed">
                Your information is used only to retrieve your healthcare records and is protected under the DPDP Act 2023.
              </p>
            </div>

            {/* Submit button */}
            <Button
              type="submit"
              disabled={loading || !identifierValue.trim()}
              id="btn-proceed"
              className="w-full h-14 text-base font-semibold rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-200 hover:shadow-emerald-300 transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span role="status">Verifying identity…</span>
                </>
              ) : (
                <>
                  Continue
                  <ArrowRight className="h-5 w-5" />
                </>
              )}
            </Button>
          </form>
        </div>
      </div>

      {/* Touchless ABHA QR Scanner Modal */}
      <KioskQRScanner
        isOpen={isQrModalOpen}
        onClose={() => setIsQrModalOpen(false)}
        onScanSuccess={handleQrScanSuccess}
      />
    </div>
  );
}
