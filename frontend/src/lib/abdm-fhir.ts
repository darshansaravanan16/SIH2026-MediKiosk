/**
 * ABDM (Ayushman Bharat Digital Mission) FHIR R4 Bundle Generator.
 * Compliant with NRCES India Clinical Artifacts (OPConsultRecord profile).
 */

import { type ClinicalSummary } from "./demo-history-data";
import { type PrescriptionItem } from "./demo-doctor-data";

export interface FhirBundle {
  resourceType: "Bundle";
  id: string;
  meta: {
    versionId: "1";
    lastUpdated: string;
    profile: string[];
  };
  identifier: {
    system: "https://ndhm.gov.in/fhir/bundles";
    value: string;
  };
  type: "document";
  timestamp: string;
  entry: Array<{
    fullUrl: string;
    resource: Record<string, any>;
  }>;
}

export function generateAbdmFhirBundle(
  summary: ClinicalSummary,
  prescriptions: PrescriptionItem[] = []
): FhirBundle {
  const bundleId = "abdm-bundle-" + crypto.randomUUID();
  const timestamp = new Date().toISOString();
  const patientId = "patient-" + (summary.abhaId.replace(/[^a-zA-Z0-9]/g, "") || "12345");

  const patientResource = {
    resourceType: "Patient",
    id: patientId,
    meta: {
      profile: ["https://nrces.in/ndhm/fhir/r4/StructureDefinition/Patient"],
    },
    identifier: [
      {
        type: {
          coding: [
            {
              system: "https://nrces.in/ndhm/fhir/r4/CodeSystem/ndhm-identifier-type-code",
              code: "ABHA",
              display: "Ayushman Bharat Health Account",
            },
          ],
        },
        system: "https://healthid.ndhm.gov.in",
        value: summary.abhaId,
      },
    ],
    name: [
      {
        text: summary.patientName,
      },
    ],
    gender: summary.gender.toLowerCase(),
  };

  const encounterResource = {
    resourceType: "Encounter",
    id: "enc-" + crypto.randomUUID().slice(0, 8),
    status: "finished",
    class: {
      system: "http://terminology.hl7.org/CodeSystem/v3-ActCode",
      code: "AMB",
      display: "Ambulatory Outpatient",
    },
    subject: {
      reference: `Patient/${patientId}`,
      display: summary.patientName,
    },
    period: {
      start: summary.generatedAt,
      end: timestamp,
    },
  };

  const conditionResource = {
    resourceType: "Condition",
    id: "cond-" + crypto.randomUUID().slice(0, 8),
    clinicalStatus: {
      coding: [
        {
          system: "http://terminology.hl7.org/CodeSystem/condition-clinical",
          code: "active",
          display: "Active",
        },
      ],
    },
    verificationStatus: {
      coding: [
        {
          system: "http://terminology.hl7.org/CodeSystem/condition-ver-status",
          code: "confirmed",
          display: "Confirmed",
        },
      ],
    },
    code: {
      text: summary.chiefComplaint,
    },
    subject: {
      reference: `Patient/${patientId}`,
    },
  };

  const medicationEntries = prescriptions.map((rx, idx) => ({
    fullUrl: `urn:uuid:med-req-${idx + 1}`,
    resource: {
      resourceType: "MedicationRequest",
      id: `med-req-${idx + 1}`,
      status: "active",
      intent: "order",
      medicationCodeableConcept: {
        text: rx.medication,
      },
      subject: {
        reference: `Patient/${patientId}`,
      },
      dosageInstruction: [
        {
          text: `${rx.dosage} • ${rx.frequency} • ${rx.duration}`,
        },
      ],
    },
  }));

  const compositionResource = {
    resourceType: "Composition",
    id: "comp-" + crypto.randomUUID().slice(0, 8),
    status: "final",
    type: {
      coding: [
        {
          system: "https://nrces.in/ndhm/fhir/r4/CodeSystem/ndhm-document-type-code",
          code: "OPConsultRecord",
          display: "Outpatient Consultation Record",
        },
      ],
    },
    subject: {
      reference: `Patient/${patientId}`,
    },
    date: timestamp,
    author: [
      {
        display: "MediKiosk AI Self-Service Clinical Terminal",
      },
    ],
    title: "ABDM OPD Consultation Summary",
    section: [
      {
        title: "Chief Complaint & Present Illness",
        text: {
          status: "generated",
          div: `<div xmlns="http://www.w3.org/1999/xhtml"><p><strong>Complaint:</strong> ${summary.chiefComplaint}</p><p><strong>Narrative:</strong> ${summary.hpiNarrative}</p></div>`,
        },
      },
      {
        title: "Medical History & Allergies",
        text: {
          status: "generated",
          div: `<div xmlns="http://www.w3.org/1999/xhtml"><p><strong>Past Conditions:</strong> ${summary.pastMedicalHistory}</p><p><strong>Allergies:</strong> ${summary.allergies}</p></div>`,
        },
      },
    ],
  };

  return {
    resourceType: "Bundle",
    id: bundleId,
    meta: {
      versionId: "1",
      lastUpdated: timestamp,
      profile: ["https://nrces.in/ndhm/fhir/r4/StructureDefinition/DocumentBundle"],
    },
    identifier: {
      system: "https://ndhm.gov.in/fhir/bundles",
      value: bundleId,
    },
    type: "document",
    timestamp,
    entry: [
      { fullUrl: `urn:uuid:${compositionResource.id}`, resource: compositionResource },
      { fullUrl: `urn:uuid:${patientResource.id}`, resource: patientResource },
      { fullUrl: `urn:uuid:${encounterResource.id}`, resource: encounterResource },
      { fullUrl: `urn:uuid:${conditionResource.id}`, resource: conditionResource },
      ...medicationEntries,
    ],
  };
}

export function downloadFhirJson(summary: ClinicalSummary, prescriptions: PrescriptionItem[] = []): void {
  const bundle = generateAbdmFhirBundle(summary, prescriptions);
  const jsonStr = JSON.stringify(bundle, null, 2);
  const blob = new Blob([jsonStr], { type: "application/fhir+json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ABDM_FHIR_${summary.patientName.replace(/\s+/g, "_")}_${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
