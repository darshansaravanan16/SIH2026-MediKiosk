/**
 * Demo History Data — Question sets, mock OCR, and mock summary generation.
 * Used for SIH demo when Supabase auth / FastAPI backend is unavailable.
 */

// ── Question Types ───────────────────────────────────────────────────────
export type QuestionType = "text" | "textarea" | "select" | "multiselect" | "slider" | "radio";

export interface HistoryQuestion {
  id: string;
  question: string;
  description?: string;
  type: QuestionType;
  options?: string[];
  placeholder?: string;
  min?: number;
  max?: number;
  required?: boolean;
}

export interface HistorySection {
  key: string;
  title: string;
  description: string;
  icon: string; // Lucide icon name
  questions: HistoryQuestion[];
}

// ── Sections & Questions ─────────────────────────────────────────────────
export const HISTORY_SECTIONS: HistorySection[] = [
  {
    key: "chief_complaint",
    title: "Chief Complaint",
    description: "Tell us what brings you to the doctor today.",
    icon: "Stethoscope",
    questions: [
      {
        id: "cc_main",
        question: "What is your main concern or symptom today?",
        type: "textarea",
        placeholder: "e.g., Headache, fever, stomach pain...",
        required: true,
      },
      {
        id: "cc_duration",
        question: "How long have you had this problem?",
        type: "select",
        options: ["Less than 1 day", "1-3 days", "4-7 days", "1-2 weeks", "2-4 weeks", "More than a month"],
        required: true,
      },
    ],
  },
  {
    key: "hpi",
    title: "Present Illness",
    description: "Help us understand your current symptoms better.",
    icon: "Activity",
    questions: [
      {
        id: "hpi_severity",
        question: "How severe is your discomfort? (1 = mild, 10 = severe)",
        type: "slider",
        min: 1,
        max: 10,
        required: true,
      },
      {
        id: "hpi_character",
        question: "How would you describe the symptom?",
        type: "select",
        options: ["Sharp", "Dull/Aching", "Throbbing", "Burning", "Cramping", "Pressure", "Tingling", "Other"],
      },
      {
        id: "hpi_triggers",
        question: "What makes it better or worse?",
        type: "textarea",
        placeholder: "e.g., Rest makes it better, movement makes it worse...",
      },
      {
        id: "hpi_associated",
        question: "Any other symptoms along with this?",
        type: "multiselect",
        options: ["Fever", "Nausea", "Vomiting", "Fatigue", "Dizziness", "Loss of appetite", "Body ache", "Cough", "Breathlessness", "None"],
      },
    ],
  },
  {
    key: "past_medical",
    title: "Past Medical History",
    description: "Any previous health conditions or surgeries.",
    icon: "ClipboardList",
    questions: [
      {
        id: "pmh_conditions",
        question: "Do you have any known medical conditions?",
        type: "multiselect",
        options: ["Diabetes", "Hypertension", "Asthma", "Heart Disease", "Thyroid Disorder", "Kidney Disease", "Liver Disease", "Cancer", "None"],
      },
      {
        id: "pmh_surgeries",
        question: "Have you had any surgeries or hospitalizations?",
        type: "textarea",
        placeholder: "e.g., Appendectomy in 2019, hospitalized for dengue in 2022...",
      },
    ],
  },
  {
    key: "medications",
    title: "Current Medications",
    description: "Medicines you are currently taking.",
    icon: "Pill",
    questions: [
      {
        id: "med_current",
        question: "List any medicines you currently take regularly.",
        type: "textarea",
        placeholder: "e.g., Metformin 500mg twice daily, Amlodipine 5mg...",
      },
      {
        id: "med_otc",
        question: "Have you taken any over-the-counter medicines for this problem?",
        type: "textarea",
        placeholder: "e.g., Paracetamol, antacid...",
      },
    ],
  },
  {
    key: "allergies",
    title: "Allergies",
    description: "Any known allergies to drugs, food, or environment.",
    icon: "AlertTriangle",
    questions: [
      {
        id: "allergy_drug",
        question: "Are you allergic to any medications?",
        type: "textarea",
        placeholder: "e.g., Penicillin, Sulfa drugs... or 'None'",
      },
      {
        id: "allergy_other",
        question: "Any other allergies (food, dust, pollen, etc.)?",
        type: "textarea",
        placeholder: "e.g., Peanuts, dust mites... or 'None'",
      },
    ],
  },
  {
    key: "family_history",
    title: "Family History",
    description: "Health conditions in your immediate family.",
    icon: "Users",
    questions: [
      {
        id: "fh_conditions",
        question: "Do any close family members have these conditions?",
        type: "multiselect",
        options: ["Diabetes", "Hypertension", "Heart Disease", "Cancer", "Stroke", "Asthma", "Mental Health Conditions", "None / Don't know"],
      },
    ],
  },
  {
    key: "lifestyle",
    title: "Lifestyle",
    description: "Your daily habits and lifestyle factors.",
    icon: "Heart",
    questions: [
      {
        id: "ls_smoking",
        question: "Do you smoke or use tobacco?",
        type: "radio",
        options: ["Never", "Former (quit)", "Occasionally", "Daily"],
      },
      {
        id: "ls_alcohol",
        question: "Do you consume alcohol?",
        type: "radio",
        options: ["Never", "Occasionally", "Weekly", "Daily"],
      },
      {
        id: "ls_exercise",
        question: "How often do you exercise?",
        type: "radio",
        options: ["Daily", "3-4 times/week", "Rarely", "Never"],
      },
      {
        id: "ls_diet",
        question: "Dietary preference?",
        type: "radio",
        options: ["Vegetarian", "Non-vegetarian", "Vegan", "Eggetarian"],
      },
    ],
  },
];

// ── Answer Storage ───────────────────────────────────────────────────────
export type HistoryAnswers = Record<string, string | string[] | number>;

const STORAGE_KEY = "medikiosk_history_answers";
const DOC_STORAGE_KEY = "medikiosk_documents";
const SUMMARY_STORAGE_KEY = "medikiosk_summary";

export function saveAnswers(answers: HistoryAnswers): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
  }
}

export function loadAnswers(): HistoryAnswers {
  if (typeof window === "undefined") return {};
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : {};
}

// ── Document Storage ─────────────────────────────────────────────────────
export interface UploadedDocument {
  id: string;
  name: string;
  type: "prescription" | "lab_report" | "discharge_summary";
  size: number;
  previewUrl: string; // base64 data URL
  uploadedAt: string;
}

export function saveDocuments(docs: UploadedDocument[]): void {
  if (typeof window !== "undefined") {
    // Save without the full base64 preview to avoid storage limits
    const slim = docs.map((d) => ({ ...d, previewUrl: d.previewUrl.substring(0, 200) + "..." }));
    localStorage.setItem(DOC_STORAGE_KEY, JSON.stringify(slim));
  }
}

export function loadDocuments(): UploadedDocument[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(DOC_STORAGE_KEY);
  return raw ? JSON.parse(raw) : [];
}

// ── Mock OCR Results ─────────────────────────────────────────────────────
export interface OcrResult {
  documentName: string;
  documentType: string;
  extractedData: {
    medications?: string[];
    diagnoses?: string[];
    labValues?: { test: string; value: string; unit: string }[];
    notes?: string;
  };
}

export function generateMockOcr(doc: UploadedDocument): OcrResult {
  const mockData: Record<string, OcrResult["extractedData"]> = {
    prescription: {
      medications: ["Tab. Paracetamol 500mg — 1-0-1 × 5 days", "Cap. Amoxicillin 500mg — 1-1-1 × 7 days", "Syr. Cough Linctus — 10ml TDS"],
      diagnoses: ["Acute upper respiratory tract infection"],
      notes: "Follow-up after 7 days if symptoms persist",
    },
    lab_report: {
      diagnoses: ["Routine blood work"],
      labValues: [
        { test: "Hemoglobin", value: "13.2", unit: "g/dL" },
        { test: "WBC Count", value: "7,800", unit: "/µL" },
        { test: "Platelet Count", value: "2,50,000", unit: "/µL" },
        { test: "Fasting Blood Sugar", value: "98", unit: "mg/dL" },
        { test: "Creatinine", value: "0.9", unit: "mg/dL" },
      ],
      notes: "All values within normal range",
    },
    discharge_summary: {
      diagnoses: ["Acute Gastroenteritis", "Mild Dehydration"],
      medications: ["IV fluids (NS 500ml)", "Inj. Ondansetron 4mg IV PRN", "Tab. ORS sachets TDS"],
      notes: "Discharged after 2-day stay. Advised bland diet for 1 week.",
    },
  };

  return {
    documentName: doc.name,
    documentType: doc.type,
    extractedData: mockData[doc.type] || mockData.prescription,
  };
}

// ── Mock Summary Generation ──────────────────────────────────────────────
export interface ClinicalSummary {
  patientName: string;
  abhaId: string;
  age: string;
  gender: string;
  generatedAt: string;
  chiefComplaint: string;
  hpiNarrative: string;
  pastMedicalHistory: string;
  currentMedications: string;
  allergies: string;
  familyHistory: string;
  lifestyle: string;
  documentFindings: string;
}

export function generateMockSummary(
  answers: HistoryAnswers,
  documents: UploadedDocument[]
): ClinicalSummary {
  const severity = answers.hpi_severity
    ? `Severity: ${answers.hpi_severity}/10.`
    : "";
  const character = answers.hpi_character
    ? `Character: ${answers.hpi_character}.`
    : "";
  const triggers = answers.hpi_triggers
    ? `Aggravating/relieving factors: ${answers.hpi_triggers}.`
    : "";
  const associated = Array.isArray(answers.hpi_associated) && answers.hpi_associated.length
    ? `Associated symptoms: ${(answers.hpi_associated as string[]).join(", ")}.`
    : "";

  const pmhConditions = Array.isArray(answers.pmh_conditions) && answers.pmh_conditions.length
    ? (answers.pmh_conditions as string[]).join(", ")
    : "None reported";
  const surgeries = answers.pmh_surgeries
    ? String(answers.pmh_surgeries)
    : "None reported";

  const docSummaries = documents.length
    ? documents.map((d) => {
        const ocr = generateMockOcr(d);
        const parts: string[] = [];
        if (ocr.extractedData.diagnoses?.length) parts.push(`Diagnoses: ${ocr.extractedData.diagnoses.join(", ")}`);
        if (ocr.extractedData.medications?.length) parts.push(`Medications: ${ocr.extractedData.medications.join("; ")}`);
        if (ocr.extractedData.labValues?.length) parts.push(`Lab values: ${ocr.extractedData.labValues.map((l) => `${l.test}: ${l.value} ${l.unit}`).join(", ")}`);
        return `[${d.type.replace("_", " ").toUpperCase()}] ${parts.join(". ")}`;
      }).join("\n")
    : "No documents uploaded";

  let patientName = "Rahul Sharma";
  let abhaId = "12-3456-7890-1234";
  let age = "41";
  let gender = "Male";

  if (typeof window !== "undefined") {
    try {
      const pRaw = localStorage.getItem("medikiosk_demo_patient");
      if (pRaw) {
        const p = JSON.parse(pRaw);
        if (p.name) patientName = p.name;
        if (p.abhaId) abhaId = p.abhaId;
        if (p.age) age = p.age;
        if (p.gender) gender = p.gender;
      }
    } catch (e) {
      console.warn("Failed to parse demo patient:", e);
    }
  }

  return {
    patientName,
    abhaId,
    age,
    gender,
    generatedAt: new Date().toISOString(),
    chiefComplaint: String(answers.cc_main || "Not provided"),
    hpiNarrative: [
      `Patient presents with ${answers.cc_main || "unspecified complaint"}`,
      answers.cc_duration ? `for ${answers.cc_duration}` : "",
      severity,
      character,
      triggers,
      associated,
    ]
      .filter(Boolean)
      .join(" "),
    pastMedicalHistory: `Known conditions: ${pmhConditions}. Surgical/hospitalization history: ${surgeries}.`,
    currentMedications: [answers.med_current, answers.med_otc].filter(Boolean).join(". OTC: ") || "None reported",
    allergies: [answers.allergy_drug, answers.allergy_other].filter(Boolean).join(". Other: ") || "None reported",
    familyHistory: Array.isArray(answers.fh_conditions) && answers.fh_conditions.length
      ? `Family history of: ${(answers.fh_conditions as string[]).join(", ")}`
      : "None reported / Unknown",
    lifestyle: [
      answers.ls_smoking ? `Smoking: ${answers.ls_smoking}` : null,
      answers.ls_alcohol ? `Alcohol: ${answers.ls_alcohol}` : null,
      answers.ls_exercise ? `Exercise: ${answers.ls_exercise}` : null,
      answers.ls_diet ? `Diet: ${answers.ls_diet}` : null,
    ]
      .filter(Boolean)
      .join(". "),
    documentFindings: docSummaries,
  };
}

export function saveSummary(summary: ClinicalSummary): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(SUMMARY_STORAGE_KEY, JSON.stringify(summary));
  }
}

export function loadSummary(): ClinicalSummary | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(SUMMARY_STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function clearDemoData(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(DOC_STORAGE_KEY);
    localStorage.removeItem(SUMMARY_STORAGE_KEY);
  }
}
