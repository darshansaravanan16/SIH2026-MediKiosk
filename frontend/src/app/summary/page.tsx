"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { useTTS } from "@/hooks/use-tts";
import JourneyProgress from "@/components/JourneyProgress";
import { useLanguage } from "@/hooks/use-language";
import {
  User,
  Stethoscope,
  Activity,
  ClipboardList,
  Pill,
  AlertTriangle,
  Users,
  Heart,
  FileText,
  Printer,
  RotateCcw,
  Volume2,
  VolumeX,
  CheckCircle2,
  Calendar,
  ShieldCheck,
} from "lucide-react";
import {
  loadAnswers,
  loadDocuments,
  generateMockSummary,
  clearDemoData,
  type ClinicalSummary,
} from "@/lib/demo-history-data";
import { downloadFhirJson } from "@/lib/abdm-fhir";
import { Download } from "lucide-react";
import { pushPatientToQueue } from "@/lib/demo-doctor-data";

// ── Section config for the summary display ───────────────────────────────
const SUMMARY_SECTIONS = [
  { key: "chiefComplaint", label: "Chief Complaint", icon: Stethoscope, color: "text-emerald-600", bg: "bg-emerald-50" },
  { key: "hpiNarrative", label: "History of Present Illness", icon: Activity, color: "text-sky-600", bg: "bg-sky-50" },
  { key: "pastMedicalHistory", label: "Past Medical History", icon: ClipboardList, color: "text-violet-600", bg: "bg-violet-50" },
  { key: "currentMedications", label: "Current Medications", icon: Pill, color: "text-amber-600", bg: "bg-amber-50" },
  { key: "allergies", label: "Allergies", icon: AlertTriangle, color: "text-red-500", bg: "bg-red-50" },
  { key: "familyHistory", label: "Family History", icon: Users, color: "text-teal-600", bg: "bg-teal-50" },
  { key: "lifestyle", label: "Lifestyle Factors", icon: Heart, color: "text-pink-600", bg: "bg-pink-50" },
  { key: "documentFindings", label: "Document Findings", icon: FileText, color: "text-indigo-600", bg: "bg-indigo-50" },
] as const;

export default function SummaryPage() {
  const [summary, setSummary] = useState<ClinicalSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const { isPlaying, toggle: toggleAudio, stop: stopAudio } = useTTS();
  const router = useRouter();
  const { toast } = useToast();
  const { translate, lang } = useLanguage();

  useEffect(() => {
    // Generate summary from stored answers + documents
    const answers = loadAnswers();
    const documents = loadDocuments();
    const generated = generateMockSummary(answers, documents);
    setSummary(generated);
    setLoading(false);

    // ── Push patient into doctor queue NOW while answers still exist ──
    // This must happen before clearDemoData() which erases answers.
    pushPatientToQueue(answers, documents);
  }, []);

  const getSummaryNarrative = (): string => {
    if (!summary) return "";
    return [
      `Patient: ${summary.patientName}, ${summary.age} year old ${summary.gender}.`,
      `Chief Complaint: ${summary.chiefComplaint}.`,
      `History: ${summary.hpiNarrative}.`,
      `Past Medical History: ${summary.pastMedicalHistory}.`,
      `Medications: ${summary.currentMedications}.`,
      `Allergies: ${summary.allergies}.`,
      `Family History: ${summary.familyHistory}.`,
      `Lifestyle: ${summary.lifestyle}.`,
    ].join(" ");
  };

  const handlePrint = () => {
    window.print();
  };

  const handleExportFhir = () => {
    if (!summary) return;
    downloadFhirJson(summary);
    toast({
      title: "ABDM FHIR R4 Exported",
      description: `Downloaded NRCES-compliant JSON bundle for ${summary.patientName}.`,
    });
  };

  const handleStartNew = () => {
    stopAudio();
    clearDemoData();
    toast({
      title: "Session Ended",
      description: "All temporary data has been cleared securely.",
    });
    router.push("/");
  };

  if (loading || !summary) {
    return (
      <div className="flex flex-col flex-1 items-center justify-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-12">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 border-4 border-emerald-200 border-t-emerald-500 rounded-full animate-spin" />
          <p className="text-slate-500 text-sm font-medium">
            Generating your clinical summary...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-8 sm:py-12">
      {/* Journey progress */}
      <div className="w-full max-w-3xl mb-8">
        <JourneyProgress currentStep="summary" />
      </div>

      {/* Print-optimized wrapper */}
      <div className="w-full max-w-2xl" id="summary-printable">
        {/* Main card */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 overflow-hidden print:shadow-none print:border-0">
          <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500 print:bg-emerald-500" />

          <div className="p-6 sm:p-8 flex flex-col gap-6">
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-600">
                    Doctor-Ready Summary
                  </span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-bold text-[#0f2744]">
                  Clinical Summary
                </h1>
                <p className="mt-1.5 text-sm text-slate-500">
                  Generated on{" "}
                  {new Date(summary.generatedAt).toLocaleDateString("en-IN", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
              {/* Voice readout */}
              <button
                type="button"
                aria-label={isPlaying ? "Stop audio" : "Listen to summary"}
                onClick={() => toggleAudio(getSummaryNarrative(), lang)}
                className={[
                  "flex-shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl border transition-all text-sm min-h-[44px] print:hidden",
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
                  {isPlaying ? "Stop" : "Listen"}
                </span>
              </button>
            </div>

            {/* Patient info card */}
            <div className="bg-gradient-to-r from-[#0f2744] to-emerald-800 rounded-2xl p-5 text-white">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-emerald-300" />
                  <div>
                    <p className="text-[10px] uppercase text-white/60 tracking-wider">Name</p>
                    <p className="text-sm font-semibold">{summary.patientName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-emerald-300" />
                  <div>
                    <p className="text-[10px] uppercase text-white/60 tracking-wider">ABHA ID</p>
                    <p className="text-sm font-semibold font-mono">{summary.abhaId}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-emerald-300" />
                  <div>
                    <p className="text-[10px] uppercase text-white/60 tracking-wider">Age</p>
                    <p className="text-sm font-semibold">{summary.age} years</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4 text-emerald-300" />
                  <div>
                    <p className="text-[10px] uppercase text-white/60 tracking-wider">Gender</p>
                    <p className="text-sm font-semibold">{summary.gender}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Summary sections */}
            <div className="flex flex-col gap-4">
              {SUMMARY_SECTIONS.map((sec) => {
                const content = summary[sec.key as keyof ClinicalSummary];
                if (!content || content === "None reported") return null;

                return (
                  <div
                    key={sec.key}
                    className="flex items-start gap-4 p-4 rounded-2xl border border-slate-50 hover:border-slate-100 transition-colors"
                  >
                    <div
                      className={`flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0 ${sec.bg}`}
                    >
                      <sec.icon className={`h-5 w-5 ${sec.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-800 mb-1">
                        {sec.label}
                      </p>
                      <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                        {String(content)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Security footer */}
            <div className="flex items-center justify-center gap-1.5 text-xs text-slate-400 pt-2 print:pt-8">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
              <span>
                MediKiosk AI · DPDP Act 2023 Compliant · Encrypted Session · Generated{" "}
                {new Date(summary.generatedAt).toLocaleDateString("en-IN")}
              </span>
            </div>
          </div>
        </div>

        {/* Action buttons (outside print area) */}
        <div className="flex flex-col sm:flex-row gap-3 mt-6 print:hidden">
          <Button
            type="button"
            variant="outline"
            onClick={handlePrint}
            className="flex-1 h-12 rounded-xl border-2 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 font-medium flex items-center justify-center gap-2"
          >
            <Printer className="h-4 w-4" />
            Print Summary
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={handleExportFhir}
            className="flex-1 h-12 rounded-xl border-2 border-emerald-200 bg-emerald-50/50 text-emerald-700 hover:bg-emerald-100 hover:border-emerald-300 font-medium flex items-center justify-center gap-2"
          >
            <Download className="h-4 w-4 text-emerald-600" />
            ABDM FHIR R4
          </Button>
          <Button
            type="button"
            onClick={handleStartNew}
            className="flex-1 h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            {translate("start_new")}
          </Button>
        </div>
      </div>
    </div>
  );
}
