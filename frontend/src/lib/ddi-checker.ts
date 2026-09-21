/**
 * Drug-Drug Interaction (DDI) & Allergy Contraindication Safety Engine.
 * Cross-checks active medications, new prescriptions, and documented allergies.
 */

export type AlertSeverity = "SEVERE" | "MODERATE" | "MILD";

export interface SafetyAlert {
  id: string;
  type: "DRUG_INTERACTION" | "ALLERGY_CONTRAINDICATION" | "DUPLICATE_THERAPY";
  severity: AlertSeverity;
  title: string;
  drugA: string;
  drugB?: string;
  allergen?: string;
  mechanism: string;
  recommendation: string;
  alternative?: string;
}

interface InteractionRule {
  drugAKeywords: string[];
  drugBKeywords: string[];
  severity: AlertSeverity;
  title: string;
  mechanism: string;
  recommendation: string;
  alternative?: string;
}

const DDI_RULES: InteractionRule[] = [
  {
    drugAKeywords: ["warfarin", "coumadin", "acenocoumarol"],
    drugBKeywords: ["aspirin", "ibuprofen", "naproxen", "diclofenac", "combiflam", "aceclofenac"],
    severity: "SEVERE",
    title: "High Hemorrhagic Bleeding Risk (Anticoagulant + NSAID)",
    mechanism: "Synergistic inhibition of coagulation factors and platelet aggregation along with gastric mucosal erosion.",
    recommendation: "Avoid NSAIDs. Consider Paracetamol for mild-to-moderate analgesia, or add gastroprotection (PPI).",
    alternative: "Tab. Paracetamol 650mg",
  },
  {
    drugAKeywords: ["telmisartan", "losartan", "ramipril", "enalapril", "olmesartan"],
    drugBKeywords: ["spironolactone", "eplerenone", "potassium"],
    severity: "SEVERE",
    title: "Potentially Lethal Hyperkalemia Risk",
    mechanism: "Concurrent RAAS blockade and aldosterone antagonism significantly impairs renal potassium excretion.",
    recommendation: "Monitor serum potassium and renal function within 3-5 days. Consider dose reduction.",
    alternative: "Tab. Amlodipine 5mg",
  },
  {
    drugAKeywords: ["metformin", "glycomet"],
    drugBKeywords: ["iodinated contrast", "contrast dye", "iohexol", "iopamidol"],
    severity: "SEVERE",
    title: "Lactic Acidosis Risk with Contrast Media",
    mechanism: "Contrast-induced acute nephropathy leads to severe metformin accumulation and systemic lactic acidosis.",
    recommendation: "Withhold metformin 48 hours prior to and 48 hours following contrast administration.",
    alternative: "Temporary Subcutaneous Regular Insulin sliding scale",
  },
  {
    drugAKeywords: ["atorvastatin", "simvastatin", "rosuvastatin"],
    drugBKeywords: ["clarithromycin", "erythromycin", "azithromycin", "ketoconazole", "itraconazole"],
    severity: "MODERATE",
    title: "Increased Statin Toxicity & Rhabdomyolysis Risk",
    mechanism: "CYP3A4 inhibition increases systemic statin bio-availability by up to 400%, precipitating myopathy.",
    recommendation: "Temporarily pause statin during macrolide antibiotic course or switch to Rosuvastatin / Pravastatin.",
    alternative: "Tab. Amoxicillin-Clavulanate 625mg",
  },
  {
    drugAKeywords: ["ciprofloxacin", "levofloxacin", "ofloxacin", "norfloxacin"],
    drugBKeywords: ["antacid", "gelusil", "digene", "sucralfate", "iron", "calcium"],
    severity: "MODERATE",
    title: "Chelation & Impaired Fluoroquinolone Absorption",
    mechanism: "Polyvalent cations (Al3+, Mg2+, Fe2+, Ca2+) bind fluoroquinolones forming unabsorbable chelates.",
    recommendation: "Administer fluoroquinolone at least 2 hours before or 4 hours after cation-containing antacids.",
  },
  {
    drugAKeywords: ["fluoxetine", "sertraline", "escitalopram", "paroxetine"],
    drugBKeywords: ["tramadol", "linezolid", "dextromethorphan"],
    severity: "SEVERE",
    title: "Potential Serotonin Syndrome",
    mechanism: "Excessive synaptic serotonergic stimulation causing hyperthermia, tremors, rigidity, and autonomic instability.",
    recommendation: "Avoid co-administration. Monitor for neuromuscular hyper-reactivity.",
    alternative: "Tab. Paracetamol 650mg + Caffeine",
  },
];

interface AllergyRule {
  allergenKeywords: string[];
  medicationKeywords: string[];
  severity: AlertSeverity;
  title: string;
  recommendation: string;
  alternative: string;
}

const ALLERGY_RULES: AllergyRule[] = [
  {
    allergenKeywords: ["penicillin", "amoxicillin", "ampicillin", "augmentin"],
    medicationKeywords: ["amoxicillin", "ampicillin", "augmentin", "moxikind", "penicillin", "piperacillin", "clavam"],
    severity: "SEVERE",
    title: "Direct Beta-Lactam / Penicillin Cross-Allergy",
    recommendation: "Patient has documented Penicillin allergy. Risk of IgE-mediated anaphylaxis or severe urticaria.",
    alternative: "Tab. Azithromycin 500mg (Macrolide) or Tab. Cefixime 200mg (under caution)",
  },
  {
    allergenKeywords: ["sulfa", "sulfonamide", "cotrimoxazole", "bactrim", "septran"],
    medicationKeywords: ["cotrimoxazole", "septran", "bactrim", "sulfasalazine", "sulfamethoxazole"],
    severity: "SEVERE",
    title: "Severe Sulfonamide Hypersensitivity",
    recommendation: "Risk of Stevens-Johnson Syndrome (SJS) and toxic epidermal necrolysis in sulfa-sensitive individuals.",
    alternative: "Tab. Ciprofloxacin 500mg or Tab. Nitrofurantoin 100mg",
  },
  {
    allergenKeywords: ["aspirin", "nsaid", "ibuprofen"],
    medicationKeywords: ["aspirin", "ecosprin", "ibuprofen", "brufen", "naproxen", "diclofenac", "voveran", "aceclofenac"],
    severity: "SEVERE",
    title: "NSAID / Aspirin-Exacerbated Respiratory or Skin Hypersensitivity",
    recommendation: "Patient has documented NSAID hypersensitivity. Risk of bronchospasm or angioedema.",
    alternative: "Tab. Paracetamol 650mg or Tab. Tramadol 50mg",
  },
];

export function checkPrescriptionSafety(
  candidateMed: string,
  currentMedsText: string = "",
  existingPrescriptions: Array<{ medication: string }> = [],
  allergiesList: string[] | string = []
): SafetyAlert[] {
  const alerts: SafetyAlert[] = [];
  const medLower = candidateMed.toLowerCase().trim();
  if (!medLower) return alerts;

  // Normalize all active drugs in patient profile
  const allActiveDrugs: string[] = [
    ...currentMedsText.toLowerCase().split(/[\n,;]+/).map((s) => s.trim()),
    ...existingPrescriptions.map((p) => p.medication.toLowerCase().trim()),
  ].filter(Boolean);

  // Normalize allergies
  const allergies: string[] = Array.isArray(allergiesList)
    ? allergiesList.map((a) => a.toLowerCase().trim())
    : String(allergiesList).toLowerCase().split(/[\n,;]+/).map((s) => s.trim());

  // 1. Check Allergy Contraindications
  for (const aRule of ALLERGY_RULES) {
    const hasAllergy = allergies.some((alg) =>
      aRule.allergenKeywords.some((ak) => alg.includes(ak))
    );
    if (hasAllergy) {
      const isContraindicated = aRule.medicationKeywords.some((mk) =>
        medLower.includes(mk)
      );
      if (isContraindicated) {
        alerts.push({
          id: "alg-" + crypto.randomUUID().slice(0, 8),
          type: "ALLERGY_CONTRAINDICATION",
          severity: aRule.severity,
          title: `🚫 Contraindicated: ${aRule.title}`,
          drugA: candidateMed,
          allergen: allergies.join(", "),
          mechanism: `Patient has documented allergy matching ${aRule.allergenKeywords.join("/")}.`,
          recommendation: aRule.recommendation,
          alternative: aRule.alternative,
        });
      }
    }
  }

  // 2. Check Drug-Drug Interactions with all active medications
  for (const rule of DDI_RULES) {
    const isMedA = rule.drugAKeywords.some((k) => medLower.includes(k));
    const isMedB = rule.drugBKeywords.some((k) => medLower.includes(k));

    if (isMedA) {
      for (const active of allActiveDrugs) {
        if (rule.drugBKeywords.some((k) => active.includes(k))) {
          alerts.push({
            id: "ddi-" + crypto.randomUUID().slice(0, 8),
            type: "DRUG_INTERACTION",
            severity: rule.severity,
            title: `⚠️ DDI Warning: ${rule.title}`,
            drugA: candidateMed,
            drugB: active,
            mechanism: rule.mechanism,
            recommendation: rule.recommendation,
            alternative: rule.alternative,
          });
        }
      }
    } else if (isMedB) {
      for (const active of allActiveDrugs) {
        if (rule.drugAKeywords.some((k) => active.includes(k))) {
          alerts.push({
            id: "ddi-" + crypto.randomUUID().slice(0, 8),
            type: "DRUG_INTERACTION",
            severity: rule.severity,
            title: `⚠️ DDI Warning: ${rule.title}`,
            drugA: candidateMed,
            drugB: active,
            mechanism: rule.mechanism,
            recommendation: rule.recommendation,
            alternative: rule.alternative,
          });
        }
      }
    }
  }

  // 3. Duplicate Therapy Check
  for (const active of allActiveDrugs) {
    const words = medLower.split(/\s+/);
    const mainDrugName = words.find((w) => w.length > 4 && !["tab.", "cap.", "syr.", "inj."].includes(w));
    if (mainDrugName && active.includes(mainDrugName)) {
      alerts.push({
        id: "dup-" + crypto.randomUUID().slice(0, 8),
        type: "DUPLICATE_THERAPY",
        severity: "MODERATE",
        title: `🔄 Duplicate Therapy Detected`,
        drugA: candidateMed,
        drugB: active,
        mechanism: `Patient is already taking "${active}" containing ${mainDrugName}.`,
        recommendation: "Verify total daily dosage to prevent unintended drug toxicity or accidental overdose.",
      });
    }
  }

  return alerts;
}
