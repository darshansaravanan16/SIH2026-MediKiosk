/**
 * Module D: Doctor Consultation Queue & Case Management State.
 * Persists live patient queue in localStorage, syncing kiosk intake completions.
 */

import { loadAnswers, loadDocuments, type UploadedDocument, type HistoryAnswers } from "./demo-history-data";
import { evaluateTriage, type TriageLevel, type TriageResult } from "./triage-engine";

export interface PrescriptionItem {
  id: string;
  medication: string;
  dosage: string;
  frequency: string; // e.g., "1-0-1 (After Food)"
  duration: string;  // e.g., "5 Days"
}

export interface ConsultationRecord {
  id: string;
  tokenNumber: string;
  patientName: string;
  abhaId: string;
  age: string;
  gender: string;
  contact: string;
  status: "queued" | "in_progress" | "completed";
  department: "general" | "ayush";
  priority: "routine" | "urgent";
  triageLevel?: TriageLevel;
  triageResult?: TriageResult;
  waitTimeMinutes: number;
  chiefComplaint: string;
  duration: string;
  severity: number;
  answers: HistoryAnswers;
  documents: UploadedDocument[];
  doctorNotes?: string;
  confirmedCondition?: string;
  prescriptions: PrescriptionItem[];
  completedAt?: string;
}

const QUEUE_STORAGE_KEY = "medikiosk_doctor_queue";

// Default demo consultation queue
const INITIAL_QUEUE: ConsultationRecord[] = [
  {
    id: "consult-001",
    tokenNumber: "T-101",
    patientName: "Rahul Sharma",
    abhaId: "12-3456-7890-1234",
    age: "41",
    gender: "Male",
    contact: "+919876543210",
    status: "queued",
    department: "general",
    priority: "routine",
    waitTimeMinutes: 8,
    chiefComplaint: "Severe persistent throbbing headache with mild fever and eye strain",
    duration: "4-7 days",
    severity: 7,
    answers: {
      cc_main: "Severe persistent throbbing headache with mild fever and eye strain",
      cc_duration: "4-7 days",
      hpi_severity: 7,
      hpi_character: "Throbbing",
      hpi_triggers: "Bright lights and noise worsen it",
      hpi_associated: ["Fever", "Dizziness", "Fatigue"],
      pmh_conditions: ["Hypertension"],
      med_current: "Tab. Telmisartan 40mg once daily",
      alg_known: ["Penicillin"],
      fam_conditions: ["Diabetes", "Hypertension"],
      life_smoking: "Non-smoker",
    },
    documents: [
      {
        id: "doc-101",
        name: "Dr_Sharma_Prescription.pdf",
        type: "prescription",
        size: 145000,
        previewUrl: "",
        uploadedAt: new Date().toISOString(),
      },
    ],
    prescriptions: [],
  },
  {
    id: "consult-002",
    tokenNumber: "T-102",
    patientName: "Priya Patel",
    abhaId: "23-4567-8901-2345",
    age: "36",
    gender: "Female",
    contact: "+919876543211",
    status: "queued",
    department: "general",
    priority: "routine",
    waitTimeMinutes: 14,
    chiefComplaint: "Acute dry cough and low-grade evening fever",
    duration: "1-3 days",
    severity: 5,
    answers: {
      cc_main: "Acute dry cough and low-grade evening fever",
      cc_duration: "1-3 days",
      hpi_severity: 5,
      hpi_character: "Dry, hacking cough",
      hpi_associated: ["Fever", "Fatigue"],
      pmh_conditions: ["None reported"],
      alg_known: ["None"],
    },
    documents: [],
    prescriptions: [],
  },
  {
    id: "consult-003",
    tokenNumber: "T-103",
    patientName: "Amit Kumar",
    abhaId: "34-5678-9012-3456",
    age: "48",
    gender: "Male",
    contact: "+919876543212",
    status: "completed",
    department: "general",
    priority: "routine",
    waitTimeMinutes: 0,
    chiefComplaint: "Routine diabetic quarterly checkup and refill",
    duration: "More than a month",
    severity: 2,
    answers: {
      cc_main: "Routine diabetic quarterly checkup and refill",
      pmh_conditions: ["Diabetes", "Hypertension"],
      med_current: "Tab. Metformin 500mg BD",
    },
    documents: [],
    confirmedCondition: "Type 2 Diabetes Mellitus — Stable",
    doctorNotes: "HbA1c reviewed at 6.8%. Renal parameters normal. Maintained on current metformin regimen.",
    prescriptions: [
      {
        id: "rx-1",
        medication: "Tab. Metformin 500mg",
        dosage: "1 Tab",
        frequency: "1-0-1 (After Food)",
        duration: "90 Days",
      },
    ],
    completedAt: new Date(Date.now() - 3600000).toISOString(),
  },
];

export function getConsultationQueue(): ConsultationRecord[] {
  if (typeof window === "undefined") return INITIAL_QUEUE;

  const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
  let queue: ConsultationRecord[] = raw ? JSON.parse(raw) : [...INITIAL_QUEUE];

  // Sync if patient completed a new kiosk intake
  try {
    const currentAnswers = loadAnswers();
    const currentDocs = loadDocuments();
    const patientRaw = localStorage.getItem("medikiosk_demo_patient");

    if (Object.keys(currentAnswers).length > 0 && patientRaw) {
      const p = JSON.parse(patientRaw);
      const existingIdx = queue.findIndex((c) => c.abhaId === p.abhaId);

      if (existingIdx !== -1) {
        // Patient already in queue — update their answers and re-queue them
        // (handles re-visit after being marked completed)
        queue[existingIdx] = {
          ...queue[existingIdx],
          answers: currentAnswers,
          documents: currentDocs,
          chiefComplaint: currentAnswers.cc_main
            ? String(currentAnswers.cc_main)
            : queue[existingIdx].chiefComplaint,
          severity: currentAnswers.hpi_severity
            ? Number(currentAnswers.hpi_severity)
            : queue[existingIdx].severity,
          // Reset to queued so they appear in the Waiting tab again
          status: queue[existingIdx].status === "completed" ? "queued" : queue[existingIdx].status,
          waitTimeMinutes: queue[existingIdx].status === "completed" ? 5 : queue[existingIdx].waitTimeMinutes,
        };
      } else {
        // Brand-new patient not in the demo queue — add them dynamically
        const newToken = `T-${100 + queue.length + 1}`;
        const newRecord: ConsultationRecord = {
          id: `consult-dyn-${Date.now()}`,
          tokenNumber: newToken,
          patientName: p.name || p.full_name || "Unknown Patient",
          abhaId: p.abhaId || p.abha_id || "",
          age: p.age || "?",
          gender: p.gender || "Unknown",
          contact: p.contact || p.phone || "",
          status: "queued",
          department: "general",
          priority: "routine",
          waitTimeMinutes: queue.filter((c) => c.status !== "completed").length * 5,
          chiefComplaint: currentAnswers.cc_main
            ? String(currentAnswers.cc_main)
            : "Kiosk intake completed",
          duration: currentAnswers.cc_duration ? String(currentAnswers.cc_duration) : "Not specified",
          severity: currentAnswers.hpi_severity ? Number(currentAnswers.hpi_severity) : 5,
          answers: currentAnswers,
          documents: currentDocs,
          prescriptions: [],
        };
        queue.push(newRecord);
      }

      // Persist the updated queue so the doctor page picks it up immediately
      saveConsultationQueue(queue);
    }
  } catch (e) {
    console.warn("Queue sync error:", e);
  }

  // Attach dynamic triage assessment to all records
  queue = queue.map((c) => {
    const triage = evaluateTriage(
      c.chiefComplaint,
      JSON.stringify(c.answers || {}),
      c.severity || 5
    );
    return {
      ...c,
      triageLevel: triage.level,
      triageResult: triage,
      priority: triage.level === "EMERGENCY" || triage.level === "URGENT" ? "urgent" : c.priority,
    };
  });

  return queue;
}

export function saveConsultationQueue(queue: ConsultationRecord[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
  }
}

/**
 * Wipes the persisted queue from localStorage so the INITIAL_QUEUE
 * (all default demo patients with their original statuses) is restored
 * on the very next call to getConsultationQueue().
 */
export function resetQueue(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(QUEUE_STORAGE_KEY);
  }
}

export function updateConsultationStatus(
  id: string,
  status: "queued" | "in_progress" | "completed",
  extra?: {
    confirmedCondition?: string;
    doctorNotes?: string;
    prescriptions?: PrescriptionItem[];
  }
): ConsultationRecord[] {
  const queue = getConsultationQueue();
  const updated = queue.map((c) => {
    if (c.id === id) {
      return {
        ...c,
        status,
        ...(extra || {}),
        completedAt: status === "completed" ? new Date().toISOString() : c.completedAt,
      };
    }
    return c;
  });

  saveConsultationQueue(updated);
  return updated;
}

/**
 * Called from the Summary page the moment kiosk intake is complete.
 * Directly writes the patient into the doctor queue using the answers
 * that are still in memory — BEFORE clearDemoData() can erase them.
 */
export function pushPatientToQueue(
  answers: Record<string, string | string[] | number>,
  documents: UploadedDocument[]
): void {
  if (typeof window === "undefined") return;
  if (Object.keys(answers).length === 0) return;

  const patientRaw = localStorage.getItem("medikiosk_demo_patient");
  if (!patientRaw) return;

  let patient: Record<string, string>;
  try {
    patient = JSON.parse(patientRaw);
  } catch {
    return;
  }

  const abhaId: string = patient.abhaId || patient.abha_id || "";
  const patientName: string = patient.name || patient.full_name || "Unknown Patient";

  const raw = localStorage.getItem(QUEUE_STORAGE_KEY);
  const queue: ConsultationRecord[] = raw ? JSON.parse(raw) : [...INITIAL_QUEUE];

  const existingIdx = queue.findIndex((c) => c.abhaId === abhaId);

  if (existingIdx !== -1) {
    queue[existingIdx] = {
      ...queue[existingIdx],
      answers,
      documents,
      chiefComplaint: answers.cc_main ? String(answers.cc_main) : queue[existingIdx].chiefComplaint,
      severity: answers.hpi_severity ? Number(answers.hpi_severity) : queue[existingIdx].severity,
      duration: answers.cc_duration ? String(answers.cc_duration) : queue[existingIdx].duration,
      status: "queued",
      completedAt: undefined,
      waitTimeMinutes: queue.filter((c) => c.status !== "completed").length * 5,
    };
  } else {
    const newToken = `T-${100 + queue.length + 1}`;
    queue.push({
      id: `consult-dyn-${Date.now()}`,
      tokenNumber: newToken,
      patientName,
      abhaId,
      age: patient.age || "?",
      gender: patient.gender || "Unknown",
      contact: patient.contact || patient.phone || "",
      status: "queued",
      department: "general",
      priority: "routine",
      waitTimeMinutes: queue.filter((c) => c.status !== "completed").length * 5,
      chiefComplaint: answers.cc_main ? String(answers.cc_main) : "Kiosk intake completed",
      duration: answers.cc_duration ? String(answers.cc_duration) : "Not specified",
      severity: answers.hpi_severity ? Number(answers.hpi_severity) : 5,
      answers,
      documents,
      prescriptions: [],
    });
  }

  localStorage.setItem(QUEUE_STORAGE_KEY, JSON.stringify(queue));
}
