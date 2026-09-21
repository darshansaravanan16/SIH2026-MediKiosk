"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import JourneyProgress from "@/components/JourneyProgress";
import HistoryQuestion from "@/components/HistoryQuestion";
import { useLanguage } from "@/hooks/use-language";
import {
  ArrowRight,
  ArrowLeft,
  Stethoscope,
  Activity,
  ClipboardList,
  Pill,
  AlertTriangle,
  Users,
  Heart,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import {
  HISTORY_SECTIONS,
  type HistoryAnswers,
  saveAnswers,
  loadAnswers,
} from "@/lib/demo-history-data";
import { AYUSH_SECTIONS } from "@/lib/ayush-data";

// Map icon names to Lucide components
const ICONS: Record<string, React.ElementType> = {
  Stethoscope,
  Activity,
  ClipboardList,
  Pill,
  AlertTriangle,
  Users,
  Heart,
};

export default function HistoryPage() {
  const [department, setDepartment] = useState<"general" | "ayush">("general");
  const [sectionIdx, setSectionIdx] = useState(0);
  const [answers, setAnswers] = useState<HistoryAnswers>({});
  const [showComplete, setShowComplete] = useState(false);
  const router = useRouter();
  const { toast } = useToast();
  const { translate } = useLanguage();

  // Load any saved answers on mount
  useEffect(() => {
    const saved = loadAnswers();
    if (Object.keys(saved).length) setAnswers(saved);
  }, []);

  const activeSections = department === "ayush"
    ? [...HISTORY_SECTIONS.slice(0, 2), ...AYUSH_SECTIONS, ...HISTORY_SECTIONS.slice(2)]
    : HISTORY_SECTIONS;

  const section = activeSections[sectionIdx] || activeSections[0];
  const totalSections = activeSections.length;
  const progress = ((sectionIdx + 1) / totalSections) * 100;
  const IconComp = ICONS[section.icon] || Stethoscope;

  const updateAnswer = useCallback(
    (questionId: string, value: string | string[] | number) => {
      setAnswers((prev) => ({ ...prev, [questionId]: value }));
    },
    []
  );

  const canProceed = () => {
    const required = section.questions.filter((q) => q.required);
    return required.every((q) => {
      const val = answers[q.id];
      if (val === undefined || val === null || val === "") return false;
      if (Array.isArray(val) && val.length === 0) return false;
      return true;
    });
  };

  const handleFillDemo = () => {
    const demoData: HistoryAnswers = {
      cc_main: "Persistent throbbing headache with mild fever and dizziness",
      cc_duration: "4-7 days",
      hpi_severity: 7,
      hpi_character: "Throbbing",
      hpi_triggers: "Bright screen lights and loud noise worsen it; rest helps",
      hpi_associated: ["Fever", "Dizziness", "Fatigue"],
      pmh_conditions: ["Hypertension"],
      pmh_surgeries: "None reported",
      pmh_hospitalized: "No past hospitalizations",
      med_current: "Tab. Telmisartan 40mg once daily in the morning",
      med_compliance: "Regularly as prescribed",
      alg_known: ["Penicillin"],
      alg_reaction: "Mild cutaneous rash and itching",
      fam_conditions: ["Diabetes", "Hypertension"],
      life_smoking: "Non-smoker",
      life_alcohol: "Occasional social drinking",
      life_diet: "Balanced vegetarian diet",
      life_exercise: "Moderate brisk walking 30 mins, 4 days a week",
      prakriti_body_frame: "Medium, athletic, moderate build (Pitta)",
      prakriti_skin_temp: "Warm, reddish, prone to sweating/heat (Pitta)",
      prakriti_appetite: "Strong, intense, cannot tolerate skipping meals (Tikshna Agni / Pitta)",
      prakriti_sleep: "Moderate, sound (6-7 hrs), waking refreshed (Pitta)",
      ayush_koshta: "Regular, normal daily evacuation (Madhyama Koshta)",
      ayush_bala: 7,
      ayush_diet_pattern: ["Sweet (Madhura)", "Bitter (Tikta)"],
    };
    setAnswers(demoData);
    saveAnswers(demoData);
    toast({
      title: "Demo Symptoms Populated",
      description: "Sample medical interview answers loaded across all sections.",
    });
  };

  const handleSkipSection = () => {
    // Fill in default non-complaint answers for this section if empty
    const updated = { ...answers };
    section.questions.forEach((q) => {
      const val = updated[q.id];
      const isEmpty = val === undefined || val === null || val === "" || (Array.isArray(val) && val.length === 0);
      if (q.required && isEmpty) {
        updated[q.id] = q.type === "slider" ? 1 : q.type === "multiselect" ? ["None"] : "Not specified";
      }
    });
    setAnswers(updated);
    saveAnswers(updated);

    if (sectionIdx < totalSections - 1) {
      setSectionIdx(sectionIdx + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setShowComplete(true);
    }
  };

  const handleNext = () => {
    if (!canProceed()) {
      // Auto-fill defaults for required questions so patient is never blocked
      const updated = { ...answers };
      section.questions.forEach((q) => {
        const val = updated[q.id];
        const isEmpty = val === undefined || val === null || val === "" || (Array.isArray(val) && val.length === 0);
        if (q.required && isEmpty) {
          updated[q.id] = q.type === "slider" ? 1 : q.type === "multiselect" ? ["None"] : "Not specified / None";
        }
      });
      setAnswers(updated);
      saveAnswers(updated);
    } else {
      saveAnswers(answers);
    }

    if (sectionIdx < totalSections - 1) {
      setSectionIdx(sectionIdx + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // All sections done
      setShowComplete(true);
    }
  };

  const handleBack = () => {
    if (sectionIdx > 0) {
      setSectionIdx(sectionIdx - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      router.push("/consent");
    }
  };

  const handleContinueToDocuments = () => {
    saveAnswers(answers);
    toast({
      title: "Health History Saved",
      description: "Your medical history has been recorded securely.",
    });
    router.push("/documents");
  };

  // ── Completion Screen ──────────────────────────────────────────────────
  if (showComplete) {
    return (
      <div className="flex flex-col flex-1 items-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-8 sm:py-12">
        <div className="w-full max-w-3xl mb-8">
          <JourneyProgress currentStep="history" />
        </div>

        <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 overflow-hidden">
          <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500" />
          <div className="p-8 sm:p-10 flex flex-col items-center text-center gap-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100">
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </div>
            <h2 className="text-2xl font-bold text-[#0f2744]">
              Health History Complete!
            </h2>
            <p className="text-slate-500 max-w-sm">
              Thank you for providing your medical history. You can now upload any documents or skip to your summary.
            </p>

            {/* Section summary */}
            <div className="w-full grid grid-cols-2 gap-2 text-left">
              {HISTORY_SECTIONS.map((s) => {
                const SIcon = ICONS[s.icon] || Stethoscope;
                const answered = s.questions.filter((q) => {
                  const v = answers[q.id];
                  return v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0);
                }).length;
                return (
                  <div
                    key={s.key}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 text-sm"
                  >
                    <SIcon className="h-4 w-4 text-emerald-600 flex-shrink-0" />
                    <span className="text-slate-700 font-medium truncate">{translate(s.title)}</span>
                    <span className="ml-auto text-emerald-600 text-xs font-semibold">
                      {answered}/{s.questions.length}
                    </span>
                  </div>
                );
              })}
            </div>

            <Button
              onClick={handleContinueToDocuments}
              className="w-full h-14 text-base font-semibold rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-2"
            >
              Continue to Documents
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // ── Question Screen ────────────────────────────────────────────────────
  return (
    <div className="flex flex-col flex-1 items-center bg-gradient-to-b from-emerald-50/60 to-white px-4 py-8 sm:py-12">
      {/* Journey progress */}
      <div className="w-full max-w-3xl mb-8">
        <JourneyProgress currentStep="history" />
      </div>

      {/* Main card */}
      <div className="w-full max-w-xl bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/60 overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-emerald-400 via-emerald-500 to-teal-500" />

        <div className="p-6 sm:p-8 flex flex-col gap-6">
          {/* Department pathway switcher */}
          <div className="flex items-center justify-between p-1 bg-slate-100 rounded-2xl">
            <button
              type="button"
              onClick={() => {
                setDepartment("general");
                setSectionIdx(0);
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                department === "general"
                  ? "bg-white text-emerald-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5 text-emerald-600" />
              <span>{translate("general_opd")}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setDepartment("ayush");
                setSectionIdx(0);
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 ${
                department === "ayush"
                  ? "bg-white text-teal-800 shadow-sm"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Heart className="h-3.5 w-3.5 text-teal-600" />
              <span>{translate("ayush_opd")}</span>
            </button>
          </div>

          {/* Section progress */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-xs font-medium text-slate-500">
              <span>
                Section {sectionIdx + 1} of {totalSections}
              </span>
              <span>{Math.round(progress)}% complete</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Section header & Demo Fill */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex items-center justify-center w-11 h-11 rounded-xl bg-emerald-50 flex-shrink-0">
                <IconComp className="h-5 w-5 text-emerald-600" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-[#0f2744]">
                  {translate(section.title)}
                </h1>
                <p className="text-sm text-slate-500 mt-0.5">
                  {translate(section.description)}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleFillDemo}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-xs font-semibold flex-shrink-0 transition-colors"
              title="Pre-fill sample symptoms for quick demo"
            >
              <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
              <span>Fill Demo</span>
            </button>
          </div>

          {/* Questions */}
          <div className="flex flex-col gap-6">
            {section.questions.map((q) => (
              <HistoryQuestion
                key={q.id}
                question={q}
                value={answers[q.id] ?? (q.type === "multiselect" ? [] : q.type === "slider" ? (q.min ?? 1) : "")}
                onChange={(val) => updateAnswer(q.id, val)}
              />
            ))}
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-2 pt-2">
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={handleBack}
                className="flex-1 h-12 rounded-xl border-2 border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50 font-medium flex items-center justify-center gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
              <Button
                type="button"
                onClick={handleNext}
                className="flex-[2] h-12 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-200 transition-all flex items-center justify-center gap-2"
              >
                {sectionIdx < totalSections - 1 ? (
                  <>
                    {translate("next_section")}
                    <ArrowRight className="h-4 w-4" />
                  </>
                ) : (
                  <>
                    {translate("complete_history")}
                    <CheckCircle2 className="h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
            {sectionIdx < totalSections - 1 && (
              <button
                type="button"
                onClick={handleSkipSection}
                className="text-xs text-slate-400 hover:text-emerald-600 transition-colors py-1 text-center font-medium"
              >
                {translate("skip_section")} →
              </button>
            )}
          </div>

          {/* Section navigation dots */}
          <div className="flex items-center justify-center gap-1.5">
            {HISTORY_SECTIONS.map((s, i) => (
              <button
                key={s.key}
                onClick={() => {
                  saveAnswers(answers);
                  setSectionIdx(i);
                }}
                aria-label={`Go to ${s.title}`}
                className={[
                  "h-2 rounded-full transition-all duration-300",
                  i === sectionIdx
                    ? "w-6 bg-emerald-500"
                    : i < sectionIdx
                    ? "w-2 bg-emerald-300"
                    : "w-2 bg-slate-200",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
