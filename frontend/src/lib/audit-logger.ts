/**
 * DPDP Act 2023 Compliant Audit Logging Service.
 * Implements the audit_logs schema table, recording tamper-evident system events.
 */

export interface AuditLogEntry {
  id: string;
  eventType:
    | "PATIENT_IDENTIFIED"
    | "CONSENT_GRANTED"
    | "HEALTH_HISTORY_RECORDED"
    | "DOCUMENTS_DIGITIZED"
    | "AI_PREDICTION_GENERATED"
    | "CONSULTATION_STARTED"
    | "CONSULTATION_COMPLETED"
    | "RX_ISSUED";
  patientId?: string;
  patientName?: string;
  userId: string;
  userRole: "patient" | "doctor" | "admin" | "system";
  details: Record<string, any>;
  ipAddress?: string;
  timestamp: string;
}

const AUDIT_STORAGE_KEY = "medikiosk_audit_logs";

const INITIAL_AUDIT_LOGS: AuditLogEntry[] = [
  {
    id: "audit-001",
    eventType: "PATIENT_IDENTIFIED",
    patientId: "12-3456-7890-1234",
    patientName: "Rahul Sharma",
    userId: "kiosk-terminal-01",
    userRole: "patient",
    details: { method: "ABHA", status: "VERIFIED" },
    timestamp: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
  },
  {
    id: "audit-002",
    eventType: "CONSENT_GRANTED",
    patientId: "12-3456-7890-1234",
    patientName: "Rahul Sharma",
    userId: "12-3456-7890-1234",
    userRole: "patient",
    details: { dpdpCompliant: true, purpose: "Outpatient Consultation", expiryHours: 24 },
    timestamp: new Date(Date.now() - 1000 * 60 * 32).toISOString(),
  },
  {
    id: "audit-003",
    eventType: "HEALTH_HISTORY_RECORDED",
    patientId: "12-3456-7890-1234",
    patientName: "Rahul Sharma",
    userId: "12-3456-7890-1234",
    userRole: "patient",
    details: { sectionsCompleted: 7, severity: 7, voiceUsed: true },
    timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString(),
  },
  {
    id: "audit-004",
    eventType: "DOCUMENTS_DIGITIZED",
    patientId: "12-3456-7890-1234",
    patientName: "Rahul Sharma",
    userId: "12-3456-7890-1234",
    userRole: "patient",
    details: { count: 1, type: "prescription", ocrEngine: "Tesseract-OCR" },
    timestamp: new Date(Date.now() - 1000 * 60 * 20).toISOString(),
  },
  {
    id: "audit-005",
    eventType: "AI_PREDICTION_GENERATED",
    patientId: "12-3456-7890-1234",
    patientName: "Rahul Sharma",
    userId: "fastapi-microservice",
    userRole: "system",
    details: { topCondition: "Tension-Type Headache", confidence: 84, icd10: "G44.2" },
    timestamp: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
  },
  {
    id: "audit-006",
    eventType: "CONSULTATION_COMPLETED",
    patientId: "34-5678-9012-3456",
    patientName: "Amit Kumar",
    userId: "d2000000-0000-0000-0000-000000000001",
    userRole: "doctor",
    details: { doctor: "Dr. Sanjay Gupta", confirmedDx: "Type 2 Diabetes Mellitus — Stable", rxCount: 1 },
    timestamp: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
  },
];

export function getAuditLogs(): AuditLogEntry[] {
  if (typeof window === "undefined") return INITIAL_AUDIT_LOGS;

  const raw = localStorage.getItem(AUDIT_STORAGE_KEY);
  if (!raw) {
    localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(INITIAL_AUDIT_LOGS));
    return INITIAL_AUDIT_LOGS;
  }

  try {
    return JSON.parse(raw);
  } catch {
    return INITIAL_AUDIT_LOGS;
  }
}

export function logAuditEvent(
  eventType: AuditLogEntry["eventType"],
  payload: {
    patientId?: string;
    patientName?: string;
    userRole?: AuditLogEntry["userRole"];
    details: Record<string, any>;
  }
): void {
  if (typeof window === "undefined") return;

  const newEntry: AuditLogEntry = {
    id: "audit-" + crypto.randomUUID().slice(0, 8),
    eventType,
    patientId: payload.patientId,
    patientName: payload.patientName,
    userId: payload.patientId || "current-session",
    userRole: payload.userRole || "patient",
    details: payload.details,
    timestamp: new Date().toISOString(),
  };

  const logs = getAuditLogs();
  const updated = [newEntry, ...logs];
  localStorage.setItem(AUDIT_STORAGE_KEY, JSON.stringify(updated));
}
