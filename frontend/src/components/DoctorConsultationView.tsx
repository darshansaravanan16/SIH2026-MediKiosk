"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  ArrowLeft,
  CheckCircle2,
  Stethoscope,
  Activity,
  AlertTriangle,
  Pill,
  Sparkles,
  ClipboardList,
  FileText,
  Plus,
  Trash2,
  ShieldCheck,
  Brain,
  Printer,
} from "lucide-react";
import {
  type ConsultationRecord,
  type PrescriptionItem,
  updateConsultationStatus,
} from "@/lib/demo-doctor-data";
import {
  fetchPredictedConditions,
  type PredictedCondition,
} from "@/lib/ai-diagnostics";
import { generateMockOcr } from "@/lib/demo-history-data";
import { calculatePrakriti, AYUSH_FORMULATIONS } from "@/lib/ayush-data";
import { checkPrescriptionSafety, type SafetyAlert } from "@/lib/ddi-checker";

interface DoctorConsultationViewProps {
  consultation: ConsultationRecord;
  onBack: () => void;
  onComplete: () => void;
}

export default function DoctorConsultationView({
  consultation,
  onBack,
  onComplete,
}: DoctorConsultationViewProps) {
  const { toast } = useToast();

  // AI predictions state
  const [predictions, setPredictions] = useState<PredictedCondition[]>([]);
  const [engineName, setEngineName] = useState("Analyzing symptoms...");
  const [loadingAi, setLoadingAi] = useState(true);

  // Doctor decisions
  const [confirmedCondition, setConfirmedCondition] = useState(
    consultation.confirmedCondition || ""
  );
  const [doctorNotes, setDoctorNotes] = useState(
    consultation.doctorNotes || ""
  );
  const [prescriptions, setPrescriptions] = useState<PrescriptionItem[]>(
    consultation.prescriptions.length
      ? consultation.prescriptions
      : [
          {
            id: "rx-1",
            medication: "Tab. Naproxen 250mg",
            dosage: "1 Tab",
            frequency: "1-0-1 (After Food)",
            duration: "3 Days",
          },
        ]
  );

  // New Rx input state
  const [newMed, setNewMed] = useState("");
  const [newDosage, setNewDosage] = useState("1 Tab");
  const [newFreq, setNewFreq] = useState("1-0-1 (After Food)");
  const [newDuration, setNewDuration] = useState("5 Days");
  const [overrideJustification, setOverrideJustification] = useState("");

  // Load AI predictions on mount
  useEffect(() => {
    async function loadAi() {
      setLoadingAi(true);
      const result = await fetchPredictedConditions({
        age: consultation.age,
        gender: consultation.gender,
        chiefComplaint: consultation.chiefComplaint,
        duration: consultation.duration,
        severity: consultation.severity,
        associatedSymptoms: Array.isArray(consultation.answers.hpi_associated)
          ? (consultation.answers.hpi_associated as string[])
          : [],
        pastConditions: Array.isArray(consultation.answers.pmh_conditions)
          ? (consultation.answers.pmh_conditions as string[])
          : [],
      });

      setPredictions(result.conditions);
      setEngineName(result.engine);
      setLoadingAi(false);

      // Auto-select top condition if not already set
      if (!confirmedCondition && result.conditions.length > 0) {
        setConfirmedCondition(result.conditions[0].name);
      }
    }

    loadAi();
  }, [consultation]);

  // Live Drug-Drug Interaction and Allergy Contraindication Alerts
  const activeSafetyAlerts = newMed.trim()
    ? checkPrescriptionSafety(
        newMed,
        String(consultation.answers.med_current || ""),
        prescriptions,
        Array.isArray(consultation.answers.alg_known)
          ? (consultation.answers.alg_known as string[])
          : consultation.answers.alg_known
          ? String(consultation.answers.alg_known)
          : []
      )
    : [];

  const handleAddPrescription = (allowOverride = false) => {
    if (!newMed.trim()) {
      toast({
        variant: "destructive",
        title: "Medication name required",
        description: "Please enter a medication name to add to prescription.",
      });
      return;
    }

    const severeAlerts = activeSafetyAlerts.filter((a) => a.severity === "SEVERE");
    if (severeAlerts.length > 0 && !allowOverride) {
      toast({
        variant: "destructive",
        title: "⚠️ Severe Safety Clash Detected",
        description: severeAlerts[0].title + " — Review the safety banner or override with clinical justification.",
      });
      return;
    }

    const newItem: PrescriptionItem = {
      id: crypto.randomUUID(),
      medication: newMed.trim(),
      dosage: newDosage,
      frequency: newFreq,
      duration: newDuration,
    };

    setPrescriptions([...prescriptions, newItem]);
    setNewMed("");
    setOverrideJustification("");
    toast({
      title: "Medication Added",
      description: `${newItem.medication} added to Rx.`,
    });
  };

  const handleReplaceMed = (alternative: string) => {
    setNewMed(alternative);
    toast({
      title: "Medication Replaced",
      description: `Replaced with safe alternative: ${alternative}`,
    });
  };

  const handleRemoveRx = (id: string) => {
    setPrescriptions(prescriptions.filter((p) => p.id !== id));
  };

  const handleCompleteConsultation = () => {
    if (!confirmedCondition) {
      toast({
        variant: "destructive",
        title: "Diagnosis Confirmation Required",
        description: "Please select or confirm the patient's diagnosis before completing.",
      });
      return;
    }

    updateConsultationStatus(consultation.id, "completed", {
      confirmedCondition,
      doctorNotes: doctorNotes || "Patient evaluated. Prescriptions issued. Routine follow-up advised.",
      prescriptions,
    });

    toast({
      title: "Consultation Completed",
      description: `Case for ${consultation.patientName} (${consultation.tokenNumber}) marked as completed.`,
    });

    onComplete();
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">
      {/* Top action & patient header banner */}
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Button
            type="button"
            variant="outline"
            onClick={onBack}
            className="h-10 px-3 rounded-xl border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center gap-1.5"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Queue</span>
          </Button>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl font-bold text-[#0f2744]">
                {consultation.patientName}
              </h1>
              <span className="px-2.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider border border-emerald-200">
                {consultation.tokenNumber}
              </span>
              <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-xs font-semibold">
                In Consultation
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 mt-1 font-medium">
              <span>ABHA: <strong className="text-slate-700 font-mono">{consultation.abhaId}</strong></span>
              <span>•</span>
              <span>{consultation.age} Years, {consultation.gender}</span>
              <span>•</span>
              <span>Ph: {consultation.contact}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-end">
          <Button
            type="button"
            variant="outline"
            onClick={() => window.print()}
            className="h-10 px-3.5 rounded-xl border-slate-200 text-slate-600 hover:bg-slate-50 flex items-center gap-1.5 text-xs font-semibold"
          >
            <Printer className="h-4 w-4" />
            Print Rx
          </Button>
          <Button
            type="button"
            onClick={handleCompleteConsultation}
            className="h-10 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs shadow-sm shadow-emerald-200 flex items-center gap-1.5"
          >
            <CheckCircle2 className="h-4 w-4" />
            Complete Consultation
          </Button>
        </div>
      </div>
      {/* Triage Priority Banner */}
      {consultation.triageResult && consultation.triageResult.level !== "ROUTINE" && (
        <div
          className={`rounded-2xl p-4 border flex items-start gap-3.5 ${
            consultation.triageResult.level === "EMERGENCY"
              ? "bg-red-50 border-red-300 text-red-900 shadow-sm shadow-red-100"
              : "bg-amber-50 border-amber-300 text-amber-900 shadow-sm shadow-amber-100"
          }`}
        >
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
              consultation.triageResult.level === "EMERGENCY"
                ? "bg-red-500 text-white"
                : "bg-amber-500 text-white"
            }`}
          >
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm">
                {consultation.triageResult.badgeText}
              </span>
              <span className="text-xs opacity-75">• Action: {consultation.triageResult.recommendedAction}</span>
            </div>
            <p className="text-xs mt-1 font-medium">
              Flags: {consultation.triageResult.reasons.join(" • ")}
            </p>
          </div>
        </div>
      )}

      {/* Split-screen layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Patient Intake Dossier (7 Cols) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          {/* Chief Complaint & Severity */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Stethoscope className="h-5 w-5 text-emerald-600" />
                <h2 className="text-base font-bold text-[#0f2744]">
                  Chief Complaint &amp; Intake
                </h2>
              </div>
              <span className="text-xs font-semibold text-slate-500">
                Duration: <strong className="text-slate-800">{consultation.duration || "4-7 days"}</strong>
              </span>
            </div>

            <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-100">
              <p className="text-base font-semibold text-slate-800 leading-relaxed">
                "{consultation.chiefComplaint}"
              </p>
            </div>

            {/* Severity bar */}
            <div>
              <div className="flex items-center justify-between text-xs font-semibold text-slate-600 mb-1.5">
                <span>Reported Discomfort Severity</span>
                <span className={consultation.severity >= 7 ? "text-amber-600 font-bold" : "text-emerald-600"}>
                  {consultation.severity} / 10
                </span>
              </div>
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    consultation.severity >= 7
                      ? "bg-gradient-to-r from-amber-400 to-red-500"
                      : "bg-gradient-to-r from-emerald-400 to-emerald-500"
                  }`}
                  style={{ width: `${(consultation.severity / 10) * 100}%` }}
                />
              </div>
            </div>
          </div>

          {/* AYUSH Prakriti Assessment Card */}
          {(() => {
            const prakriti = calculatePrakriti(consultation.answers);
            return (
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-teal-600" />
                    <h2 className="text-base font-bold text-[#0f2744]">
                      AYUSH Prakriti &amp; Tridosha Profile
                    </h2>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-teal-50 text-teal-700 text-xs font-bold border border-teal-200">
                    {prakriti.dominantPrakriti}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-sky-50/70 border border-sky-100">
                    <span className="text-[11px] font-bold text-sky-700 uppercase">Vata (Air/Ether)</span>
                    <p className="text-xl font-bold text-sky-900 mt-0.5">{prakriti.vata}%</p>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-100">
                    <span className="text-[11px] font-bold text-amber-700 uppercase">Pitta (Fire/Water)</span>
                    <p className="text-xl font-bold text-amber-900 mt-0.5">{prakriti.pitta}%</p>
                  </div>
                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-100">
                    <span className="text-[11px] font-bold text-emerald-700 uppercase">Kapha (Earth/Water)</span>
                    <p className="text-xl font-bold text-emerald-900 mt-0.5">{prakriti.kapha}%</p>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600 flex justify-between">
                  <span><strong>Agni (Digestive Fire):</strong> {consultation.answers.prakriti_appetite ? String(consultation.answers.prakriti_appetite).split("(")[0] : "Tikshna (Intense)"}</span>
                  <span><strong>Koshta (Bowel):</strong> {consultation.answers.ayush_koshta ? String(consultation.answers.ayush_koshta).split("(")[0] : "Madhyama"}</span>
                </div>
              </div>
            );
          })()}

          {/* Structured Clinical History Cards */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-5">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
              <ClipboardList className="h-5 w-5 text-emerald-600" />
              <h2 className="text-base font-bold text-[#0f2744]">
                Medical History Breakdown
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              {/* Present Illness Features */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  HPI Characteristics
                </span>
                <p className="text-slate-700 font-medium">
                  {consultation.answers.hpi_character ? `Character: ${consultation.answers.hpi_character}. ` : ""}
                  {consultation.answers.hpi_triggers ? `Triggers: ${consultation.answers.hpi_triggers}. ` : ""}
                  {Array.isArray(consultation.answers.hpi_associated) && consultation.answers.hpi_associated.length
                    ? `Associated: ${(consultation.answers.hpi_associated as string[]).join(", ")}.`
                    : ""}
                </p>
              </div>

              {/* Past Medical History */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Past Medical Conditions
                </span>
                <p className="text-slate-700 font-medium">
                  {Array.isArray(consultation.answers.pmh_conditions) && consultation.answers.pmh_conditions.length
                    ? (consultation.answers.pmh_conditions as string[]).join(", ")
                    : "No major chronic conditions reported"}
                </p>
              </div>

              {/* Current Medications */}
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex flex-col gap-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Current Medications
                </span>
                <p className="text-slate-700 font-medium">
                  {consultation.answers.med_current
                    ? String(consultation.answers.med_current)
                    : "None currently reported"}
                </p>
              </div>

              {/* Allergies - Highlighted */}
              <div className="p-4 rounded-xl bg-red-50/70 border border-red-100 flex flex-col gap-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-red-600">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>Documented Allergies</span>
                </div>
                <p className="text-red-900 font-semibold">
                  {Array.isArray(consultation.answers.alg_known) && consultation.answers.alg_known.length
                    ? (consultation.answers.alg_known as string[]).join(", ")
                    : consultation.answers.alg_known
                    ? String(consultation.answers.alg_known)
                    : "No known drug allergies (NKDA)"}
                </p>
              </div>
            </div>
          </div>

          {/* Uploaded Documents & OCR Findings */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-5 w-5 text-emerald-600" />
                <h2 className="text-base font-bold text-[#0f2744]">
                  Digitized Clinical Documents ({consultation.documents.length})
                </h2>
              </div>
            </div>

            {consultation.documents.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-2">
                No external documents or prescriptions uploaded by patient.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {consultation.documents.map((doc) => {
                  const ocr = generateMockOcr(doc);
                  return (
                    <div
                      key={doc.id}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col gap-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-slate-800 flex items-center gap-2">
                          <FileText className="h-4 w-4 text-emerald-600" />
                          {doc.name}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 text-[11px] font-bold uppercase">
                          {doc.type.replace("_", " ")}
                        </span>
                      </div>

                      {ocr.extractedData.medications?.length ? (
                        <div className="text-xs text-slate-600">
                          <strong className="text-slate-700">Extracted Medications:</strong>{" "}
                          {ocr.extractedData.medications.join("; ")}
                        </div>
                      ) : null}

                      {ocr.extractedData.labValues?.length ? (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 pt-1">
                          {ocr.extractedData.labValues.map((lv) => (
                            <div
                              key={lv.test}
                              className="px-2 py-1 rounded bg-white border border-slate-100 text-[11px]"
                            >
                              <span className="text-slate-500">{lv.test}: </span>
                              <strong className="text-slate-800">{lv.value} {lv.unit}</strong>
                            </div>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: AI Differential Diagnoses & Doctor Console (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Module E: AI Diagnostic Support */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-indigo-600" />
                <h2 className="text-base font-bold text-[#0f2744]">
                  AI Differential Diagnoses
                </h2>
              </div>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full border border-indigo-100">
                <Sparkles className="h-3 w-3" />
                {engineName}
              </span>
            </div>

            {loadingAi ? (
              <div className="py-8 flex flex-col items-center justify-center gap-2 text-slate-400 text-xs">
                <div className="h-6 w-6 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
                <span>Running clinical diagnostic inference...</span>
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {predictions.map((pred, i) => {
                  const isSelected = confirmedCondition === pred.name;
                  return (
                    <div
                      key={pred.name}
                      onClick={() => setConfirmedCondition(pred.name)}
                      className={`p-4 rounded-xl border-2 transition-all cursor-pointer flex flex-col gap-2 ${
                        isSelected
                          ? "border-emerald-500 bg-emerald-50/50 shadow-sm"
                          : "border-slate-100 hover:border-slate-200 bg-slate-50/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center">
                            {i + 1}
                          </span>
                          <span className="text-sm font-bold text-slate-800">
                            {pred.name}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[11px] font-bold bg-indigo-100 text-indigo-700">
                            {pred.confidence}% Match
                          </span>
                          <span className="text-[11px] font-mono text-slate-400">
                            {pred.icd10}
                          </span>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed">
                        {pred.rationale}
                      </p>

                      <div className="flex items-center justify-between pt-1 border-t border-slate-100/60 text-[11px]">
                        <span className="text-slate-500 font-medium">
                          Rec. Tests: {pred.recommended_tests.slice(0, 2).join(", ")}
                        </span>
                        <span className={`font-semibold ${isSelected ? "text-emerald-700" : "text-slate-400"}`}>
                          {isSelected ? "✓ Selected Diagnosis" : "Click to confirm"}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Doctor Confirmed Condition Input */}
            <div className="flex flex-col gap-1.5 pt-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                Attending Physician Confirmed Diagnosis:
              </label>
              <input
                type="text"
                value={confirmedCondition}
                onChange={(e) => setConfirmedCondition(e.target.value)}
                placeholder="Select an AI suggestion above or enter custom diagnosis..."
                className="h-11 px-3.5 rounded-xl border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              />
            </div>
          </div>

          {/* Doctor Clinical Notes */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-3">
            <h2 className="text-base font-bold text-[#0f2744]">
              Physician Consultation Notes
            </h2>
            <textarea
              value={doctorNotes}
              onChange={(e) => setDoctorNotes(e.target.value)}
              placeholder="Enter clinical examination notes, vitals review, or follow-up instructions..."
              rows={3}
              className="w-full p-3 rounded-xl border border-slate-200 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500 placeholder:text-slate-400"
            />
          </div>

          {/* Digital Prescription Builder */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <Pill className="h-5 w-5 text-emerald-600" />
                <h2 className="text-base font-bold text-[#0f2744]">
                  Digital Rx / Prescriptions
                </h2>
              </div>
              <span className="text-xs text-slate-400 font-medium">
                {prescriptions.length} items
              </span>
            </div>

            {/* Prescription item list */}
            <div className="flex flex-col gap-2">
              {prescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className="p-3 rounded-xl border border-slate-100 bg-slate-50 flex items-center justify-between gap-3 text-xs"
                >
                  <div>
                    <span className="font-bold text-slate-800 text-sm">
                      {rx.medication}
                    </span>
                    <div className="text-slate-500 mt-0.5 flex gap-2">
                      <span>{rx.dosage}</span>
                      <span>•</span>
                      <span>{rx.frequency}</span>
                      <span>•</span>
                      <strong className="text-slate-700">{rx.duration}</strong>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveRx(rx.id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Add new medication input */}
            <div className="p-3 rounded-xl border border-dashed border-slate-200 bg-slate-50/50 flex flex-col gap-2 pt-3">
              <span className="text-xs font-bold text-slate-600">
                + Add Medication
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <input
                  type="text"
                  placeholder="e.g. Tab. Paracetamol 650mg"
                  value={newMed}
                  onChange={(e) => setNewMed(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Dosage (e.g. 1 Tab)"
                  value={newDosage}
                  onChange={(e) => setNewDosage(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Frequency (e.g. 1-0-1 After Food)"
                  value={newFreq}
                  onChange={(e) => setNewFreq(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-emerald-500"
                />
                <input
                  type="text"
                  placeholder="Duration (e.g. 5 Days)"
                  value={newDuration}
                  onChange={(e) => setNewDuration(e.target.value)}
                  className="h-9 px-3 rounded-lg border border-slate-200 text-xs focus:ring-1 focus:ring-emerald-500"
                />
              </div>

              {/* Real-time DDI & Allergy Safety Alerts */}
              {activeSafetyAlerts.length > 0 && (
                <div className="flex flex-col gap-2 my-1">
                  {activeSafetyAlerts.map((alert) => (
                    <div
                      key={alert.id}
                      className={`p-3 rounded-xl border text-xs flex flex-col gap-1.5 ${
                        alert.severity === "SEVERE"
                          ? "bg-red-50 border-red-300 text-red-900"
                          : "bg-amber-50 border-amber-300 text-amber-900"
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span className="flex items-center gap-1.5">
                          <AlertTriangle className="h-4 w-4 text-red-600" />
                          {alert.title}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          alert.severity === "SEVERE" ? "bg-red-200 text-red-800" : "bg-amber-200 text-amber-800"
                        }`}>
                          {alert.severity} RISK
                        </span>
                      </div>

                      <p className="text-[11px] leading-relaxed">
                        {alert.mechanism} {alert.recommendation}
                      </p>

                      {alert.alternative && (
                        <div className="flex items-center justify-between pt-1 border-t border-red-200/60 mt-0.5">
                          <span className="text-[11px] font-semibold text-slate-700">
                            Recommended Alternative: <strong className="text-emerald-700">{alert.alternative}</strong>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleReplaceMed(alert.alternative!)}
                            className="px-2.5 py-1 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] shadow-sm transition-colors"
                          >
                            Replace with Safe Rx
                          </button>
                        </div>
                      )}
                    </div>
                  ))}

                  {activeSafetyAlerts.some((a) => a.severity === "SEVERE") && (
                    <div className="p-2.5 rounded-lg bg-red-100/70 border border-red-200 flex flex-col gap-1.5">
                      <span className="text-[11px] font-bold text-red-800">
                        Doctor Clinical Justification (Required to Override):
                      </span>
                      <input
                        type="text"
                        value={overrideJustification}
                        onChange={(e) => setOverrideJustification(e.target.value)}
                        placeholder="e.g., Short course under continuous telemetry monitoring..."
                        className="h-8 px-2.5 rounded text-xs border border-red-300 bg-white"
                      />
                      <Button
                        type="button"
                        variant="destructive"
                        disabled={!overrideJustification.trim()}
                        onClick={() => handleAddPrescription(true)}
                        className="h-8 text-xs font-bold w-full"
                      >
                        Override &amp; Add Despite Warning
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {activeSafetyAlerts.length === 0 && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleAddPrescription(false)}
                  className="h-9 rounded-lg border-emerald-300 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold flex items-center justify-center gap-1 mt-1"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add to Prescription
                </Button>
              )}

              {/* Quick AYUSH Classical Formulations */}
              <div className="pt-2 border-t border-slate-200/60 mt-1">
                <span className="text-[11px] font-bold text-teal-700 uppercase tracking-wider block mb-1.5">
                  🌿 Quick Ayurvedic Formulations:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {AYUSH_FORMULATIONS.slice(0, 4).map((form) => (
                    <button
                      key={form.id}
                      type="button"
                      onClick={() => {
                        setPrescriptions((prev) => [
                          ...prev,
                          {
                            id: crypto.randomUUID(),
                            medication: form.name,
                            dosage: form.dosage.split(" ")[0] || "1 Dose",
                            frequency: form.anupana ? `Anupana: ${form.anupana}` : "With Warm Water",
                            duration: "7 Days",
                          },
                        ]);
                        toast({ title: "Ayurvedic Medicine Added", description: `${form.name} added to Rx.` });
                      }}
                      className="px-2 py-1 rounded-lg bg-teal-50 hover:bg-teal-100 text-teal-800 text-[11px] font-semibold border border-teal-200 transition-colors"
                    >
                      + {form.name.split(" ")[0]} {form.category}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
