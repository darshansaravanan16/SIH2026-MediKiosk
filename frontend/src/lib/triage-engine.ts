/**
 * Emergency Red-Flag Triage Engine.
 * Automatically evaluates patient-reported symptoms, severity scores, and clinical flags
 * to categorize OPD queue priority (EMERGENCY / URGENT / ROUTINE).
 */

export type TriageLevel = "EMERGENCY" | "URGENT" | "ROUTINE";

export interface TriageResult {
  level: TriageLevel;
  badgeText: string;
  badgeClass: string;
  reasons: string[];
  recommendedAction: string;
}

const EMERGENCY_KEYWORDS = [
  "chest pain",
  "heart attack",
  "shortness of breath",
  "breathing difficulty",
  "unconscious",
  "fainting",
  "syncope",
  "stroke",
  "paralysis",
  "severe bleeding",
  "hemorrhage",
  "coughing blood",
  "hemoptysis",
  "anaphylaxis",
  "severe allergic reaction",
  "crushing pain",
  "worst headache of life",
];

const URGENT_KEYWORDS = [
  "high fever",
  "fever with chills",
  "acute pain",
  "vomiting blood",
  "severe abdominal pain",
  "dehydration",
  "dizziness",
  "fracture",
  "deep cut",
  "asthma flare",
  "diabetic ketoacidosis",
];

export function evaluateTriage(
  chiefComplaint: string = "",
  answersNarrative: string = "",
  severityScore: number = 5
): TriageResult {
  const combinedText = `${chiefComplaint} ${answersNarrative}`.toLowerCase();
  const reasons: string[] = [];

  // 1. Check severe pain score
  if (severityScore >= 8) {
    reasons.push(`High acute severity rating (${severityScore}/10)`);
  }

  // 2. Check Emergency keywords
  const matchedEmergency = EMERGENCY_KEYWORDS.filter((kw) => combinedText.includes(kw));
  if (matchedEmergency.length > 0) {
    reasons.push(`Critical red-flag symptom: ${matchedEmergency.join(", ")}`);
    return {
      level: "EMERGENCY",
      badgeText: "🔴 Critical Emergency",
      badgeClass: "bg-red-100 text-red-700 border-red-300 animate-pulse font-bold",
      reasons,
      recommendedAction: "Immediate doctor assessment & ECG/vitals telemetry triage",
    };
  }

  // 3. Check Urgent keywords or high severity
  const matchedUrgent = URGENT_KEYWORDS.filter((kw) => combinedText.includes(kw));
  if (matchedUrgent.length > 0 || severityScore >= 7) {
    if (matchedUrgent.length > 0) {
      reasons.push(`Urgent clinical keyword: ${matchedUrgent.join(", ")}`);
    }
    return {
      level: "URGENT",
      badgeText: "🟡 Urgent Priority",
      badgeClass: "bg-amber-100 text-amber-800 border-amber-300 font-semibold",
      reasons: reasons.length ? reasons : ["Moderate to high clinical severity score"],
      recommendedAction: "Expedited OPD consultation within 15 minutes",
    };
  }

  // 4. Default Routine
  return {
    level: "ROUTINE",
    badgeText: "🟢 Routine",
    badgeClass: "bg-slate-100 text-slate-700 border-slate-200",
    reasons: ["Standard ambulatory care presentation"],
    recommendedAction: "Standard OPD queue order",
  };
}
