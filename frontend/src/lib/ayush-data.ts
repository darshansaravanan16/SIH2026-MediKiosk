/**
 * Module: AYUSH / Ayurvedic Clinical & Integrative Medicine Engine.
 * Implements Dashavidha Pariksha, Prakriti Dosha assessment, and classical formulations.
 */

import { type HistorySection } from "./demo-history-data";

export interface PrakritiScores {
  vata: number;
  pitta: number;
  kapha: number;
  dominantPrakriti: string;
}

export interface AyushFormulation {
  id: string;
  name: string;
  category: "Kashayam" | "Vati/Gutika" | "Churna" | "Asava/Arishta" | "Taila";
  dosage: string;
  anupana: string; // Vehicle e.g., "Warm Water", "Honey", "Ghee"
  indication: string;
}

export const AYUSH_FORMULATIONS: AyushFormulation[] = [
  {
    id: "ayush-rx-1",
    name: "Maharasnadi Kwath / Kashayam",
    category: "Kashayam",
    dosage: "15ml with 45ml boiled warm water BD",
    anupana: "Warm Water",
    indication: "Vata Vyadhi, Cervicogenic headache, joint stiffness",
  },
  {
    id: "ayush-rx-2",
    name: "Tribhuvankirti Ras",
    category: "Vati/Gutika",
    dosage: "1 Vati (125mg) BD after food",
    anupana: "Honey or Ginger Juice",
    indication: "Jwara (Fever), Pratishyaya (Rhinitis), Kaphaja headache",
  },
  {
    id: "ayush-rx-3",
    name: "Sitopaladi Churna",
    category: "Churna",
    dosage: "3g TDS with Honey and Ghee",
    anupana: "Honey",
    indication: "Kasa (Cough), Shwasa (Breathlessness), Respiratory irritation",
  },
  {
    id: "ayush-rx-4",
    name: "Shankha Vati",
    category: "Vati/Gutika",
    dosage: "1-2 Vati BD after meals",
    anupana: "Lukewarm Water",
    indication: "Agnimandya (Indigestion), Amlapitta (Hyperacidity), Shula",
  },
  {
    id: "ayush-rx-5",
    name: "Dashamularishta",
    category: "Asava/Arishta",
    dosage: "20ml with equal water twice daily",
    anupana: "Water",
    indication: "Dhatukshaya, fatigue, post-febrile convalescence",
  },
  {
    id: "ayush-rx-6",
    name: "Ksheerabala 101 Avarthana",
    category: "Taila",
    dosage: "10 drops in warm milk at bedtime / Nasya 2 drops",
    anupana: "Warm Milk",
    indication: "Vata-Pittaja Shirashula (Migraine), Insomnia, Neuro-fatigue",
  },
];

export const AYUSH_SECTIONS: HistorySection[] = [
  {
    key: "ayush_prakriti",
    title: "Prakriti & Dosha Constitution",
    description: "Ayurvedic constitutional assessment (Vata - Pitta - Kapha).",
    icon: "Heart",
    questions: [
      {
        id: "prakriti_body_frame",
        question: "How would you describe your natural body frame and build?",
        type: "select",
        options: [
          "Thin, lean, prominent joints (Vata)",
          "Medium, athletic, moderate build (Pitta)",
          "Broad, sturdy, well-developed (Kapha)",
        ],
        required: true,
      },
      {
        id: "prakriti_skin_temp",
        question: "What is your typical skin texture and body warmth?",
        type: "select",
        options: [
          "Dry, rough, tends to feel cold (Vata)",
          "Warm, reddish, prone to sweating/heat (Pitta)",
          "Soft, smooth, cool, and oily (Kapha)",
        ],
        required: true,
      },
      {
        id: "prakriti_appetite",
        question: "How is your natural hunger and digestive pattern (Agni)?",
        type: "select",
        options: [
          "Variable & unpredictable hunger (Vishama Agni / Vata)",
          "Strong, intense, cannot tolerate skipping meals (Tikshna Agni / Pitta)",
          "Slow, steady, can easily skip meals (Manda Agni / Kapha)",
        ],
        required: true,
      },
      {
        id: "prakriti_sleep",
        question: "How is your sleep pattern?",
        type: "select",
        options: [
          "Light, interrupted, tends to wake up easily (Vata)",
          "Moderate, sound (6-7 hrs), waking refreshed (Pitta)",
          "Deep, heavy, hard to wake up early (Kapha)",
        ],
      },
    ],
  },
  {
    key: "ayush_dashavidha",
    title: "Dashavidha Pariksha (Clinical Examination)",
    description: "Assessment of Agni, Koshta, Bala, and Satva.",
    icon: "Activity",
    questions: [
      {
        id: "ayush_koshta",
        question: "How are your bowel habits (Koshta)?",
        type: "select",
        options: [
          "Hard, dry stools, prone to constipation (Krura Koshta)",
          "Soft, frequent, loose stools with mild laxatives (Mridu Koshta)",
          "Regular, normal daily evacuation (Madhyama Koshta)",
        ],
        required: true,
      },
      {
        id: "ayush_bala",
        question: "How is your physical stamina and energy level (Bala)?",
        type: "slider",
        min: 1,
        max: 10,
        description: "1 = Very low / exhausted, 10 = Excellent physical vigor",
      },
      {
        id: "ayush_diet_pattern",
        question: "Which tastes (Rasa) and food types do you naturally crave?",
        type: "multiselect",
        options: ["Sweet (Madhura)", "Sour (Amla)", "Salty (Lavana)", "Pungent/Spicy (Katu)", "Bitter (Tikta)", "Astringent (Kashaya)"],
      },
    ],
  },
];

export function calculatePrakriti(answers: Record<string, any>): PrakritiScores {
  let vata = 0;
  let pitta = 0;
  let kapha = 0;

  const check = (val: any) => {
    if (!val || typeof val !== "string") return;
    if (val.includes("Vata")) vata += 1;
    if (val.includes("Pitta")) pitta += 1;
    if (val.includes("Kapha")) kapha += 1;
  };

  check(answers.prakriti_body_frame);
  check(answers.prakriti_skin_temp);
  check(answers.prakriti_appetite);
  check(answers.prakriti_sleep);

  const total = vata + pitta + kapha || 3;
  const vataPct = Math.round((vata / total) * 100) || 45;
  const pittaPct = Math.round((pitta / total) * 100) || 35;
  const kaphaPct = 100 - (vataPct + pittaPct) || 20;

  let dominant = "Vata-Pitta";
  if (vataPct >= 50) dominant = "Vata Pradhana";
  else if (pittaPct >= 50) dominant = "Pitta Pradhana";
  else if (kaphaPct >= 50) dominant = "Kapha Pradhana";
  else if (vataPct > kaphaPct && pittaPct > kaphaPct) dominant = "Vata-Pitta Dwidoshaja";
  else if (pittaPct > vataPct && kaphaPct > vataPct) dominant = "Pitta-Kapha Dwidoshaja";
  else dominant = "Sama Doshaja (Balanced)";

  return {
    vata: vataPct,
    pitta: pittaPct,
    kapha: kaphaPct,
    dominantPrakriti: dominant,
  };
}
