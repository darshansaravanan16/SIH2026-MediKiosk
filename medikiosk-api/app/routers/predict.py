"""
Module E: AI-suggested probable conditions / differential diagnoses.
Uses Google Generative AI (Gemini) when API key is available,
with a robust medical heuristic fallback.
"""

from fastapi import APIRouter
from pydantic import BaseModel
from typing import List, Optional
import os
import json
import joblib
import pandas as pd
from pathlib import Path

router = APIRouter()

MODEL_DIR = Path(__file__).parent.parent / "models"
try:
    rf_model = joblib.load(MODEL_DIR / "rf_model.joblib")
    mlb = joblib.load(MODEL_DIR / "mlb.joblib")
    print("Random Forest models loaded successfully.")
except Exception as e:
    print(f"Warning: Could not load local ML models: {e}")
    rf_model = None
    mlb = None

class SymptomPayload(BaseModel):
    age: Optional[str] = "40"
    gender: Optional[str] = "Unknown"
    chief_complaint: str
    duration: Optional[str] = ""
    severity: Optional[int] = 5
    associated_symptoms: Optional[List[str]] = []
    past_conditions: Optional[List[str]] = []

class PredictedCondition(BaseModel):
    name: str
    confidence: int
    icd10: str
    severity_level: str
    rationale: str
    recommended_tests: List[str]
    red_flags: List[str]

class PredictionResponse(BaseModel):
    consultation_id: Optional[str] = None
    conditions: List[PredictedCondition]
    engine: str  # "gemini-1.5-flash" or "clinical-rule-engine"
    disclaimer: str = "AI-generated diagnostic suggestions for clinical decision support. Final diagnosis must be confirmed by a licensed medical practitioner."


def rule_based_differential(payload: SymptomPayload) -> List[PredictedCondition]:
    """Resilient clinical heuristic when external AI API is unavailable."""
    cc = (payload.chief_complaint or "").lower()
    assoc = [s.lower() for s in (payload.associated_symptoms or [])]
    
    if any(w in cc for w in ["headache", "head", "migraine"]):
        return [
            PredictedCondition(
                name="Tension-Type Headache",
                confidence=84,
                icd10="G44.2",
                severity_level="moderate",
                rationale="Persistent non-pulsatile or pressing bilateral discomfort commonly exacerbated by physical fatigue, stress, or eye strain.",
                recommended_tests=["Blood Pressure Monitoring", "Refraction / Eye Examination", "Stress / Sleep Assessment"],
                red_flags=["Sudden thunderclap onset", "Neck stiffness with fever", "Neurological focal deficits"]
            ),
            PredictedCondition(
                name="Migraine without Aura",
                confidence=68,
                icd10="G43.0",
                severity_level="moderate",
                rationale="Unilateral or throbbing headache often associated with sensory sensitivity (photophobia/phonophobia) or nausea.",
                recommended_tests=["Neurological examination", "Trigger diary tracking"],
                red_flags=["Visual loss", "Papilledema", "Motor weakness"]
            ),
            PredictedCondition(
                name="Secondary Headache (Hypertensive / Cervicogenic)",
                confidence=45,
                icd10="G44.8",
                severity_level="mild",
                rationale="Referred pain originating from cervical musculoskeletal strain or elevated systemic blood pressure.",
                recommended_tests=["Ambulatory BP Monitoring", "Cervical spine radiograph"],
                red_flags=["Diastolic BP > 120 mmHg", "Confusion", "Chest pain"]
            )
        ]
    
    if any(w in cc for w in ["fever", "cough", "cold", "throat", "chills"]):
        return [
            PredictedCondition(
                name="Acute Upper Respiratory Tract Infection (URTI)",
                confidence=88,
                icd10="J06.9",
                severity_level="mild",
                rationale="Short duration febrile illness with cough and upper airway irritation typical of viral etiology.",
                recommended_tests=["Complete Blood Count (CBC)", "Throat Swab / Rapid Antigen", "Pulse Oximetry"],
                red_flags=["SpO2 < 94%", "Persistent high fever > 102°F for 3+ days", "Stridor / Dyspnea"]
            ),
            PredictedCondition(
                name="Acute Bronchitis",
                confidence=62,
                icd10="J20.9",
                severity_level="moderate",
                rationale="Lower respiratory inflammation presenting with productive cough and generalized fatigue.",
                recommended_tests=["Chest X-Ray (PA View)", "Sputum examination if purulent"],
                red_flags=["Hemoptysis", "Pleuritic chest pain", "Severe tachypnea"]
            ),
            PredictedCondition(
                name="Viral Influenza (Flu-like Syndrome)",
                confidence=55,
                icd10="J11.1",
                severity_level="moderate",
                rationale="Rapid systemic presentation with pronounced myalgia, fatigue, and fluctuating pyrexia.",
                recommended_tests=["Influenza Viral Panel", "Serum CRP"],
                red_flags=["Altered sensorium", "Severe dehydration", "Cyanosis"]
            )
        ]

    # Default fallback
    return [
        PredictedCondition(
            name="Symptomatic Undifferentiated Presentation",
            confidence=72,
            icd10="R68.89",
            severity_level="moderate",
            rationale=f"Reported symptoms ({payload.chief_complaint}) warrant direct clinical evaluation and baseline investigations.",
            recommended_tests=["Complete Blood Count (CBC)", "Basic Metabolic Panel", "Vital signs triage"],
            red_flags=["Acute severe pain (score > 8)", "Syncope / collapse", "Respiratory distress"]
        )
    ]


@router.post("/predict", response_model=PredictionResponse)
def predict_conditions(payload: SymptomPayload):
    api_key = os.getenv("GEMINI_API_KEY")
    
    # Try Gemini if API key is present
    if api_key and not api_key.startswith("AQ."):  # standard Gemini key
        try:
            import google.generativeai as genai
            genai.configure(api_key=api_key)
            model = genai.GenerativeModel("gemini-1.5-flash")
            
            prompt = f"""
            You are a clinical diagnostic support engine for a hospital kiosk.
            Patient Profile:
            - Age: {payload.age}
            - Gender: {payload.gender}
            - Chief Complaint: {payload.chief_complaint}
            - Duration: {payload.duration}
            - Discomfort Severity: {payload.severity}/10
            - Associated Symptoms: {", ".join(payload.associated_symptoms or [])}
            - Known Conditions: {", ".join(payload.past_conditions or [])}

            Generate the top 3 differential diagnosis conditions in pure JSON format matching this schema:
            [
              {{
                "name": "Condition Name",
                "confidence": 85,
                "icd10": "Code",
                "severity_level": "mild|moderate|high",
                "rationale": "Brief 1-sentence clinical explanation",
                "recommended_tests": ["Test 1", "Test 2"],
                "red_flags": ["Red flag 1", "Red flag 2"]
              }}
            ]
            Do not include markdown backticks or commentary. Only raw JSON.
            """
            
            resp = model.generate_content(prompt)
            clean_text = resp.text.strip().replace("```json", "").replace("```", "")
            raw_conditions = json.loads(clean_text)
            conditions = [PredictedCondition(**c) for c in raw_conditions]
            return PredictionResponse(conditions=conditions, engine="gemini-1.5-flash")
        except Exception:
            pass  # Fall through to next engine
            
    # Try local Random Forest model
    if rf_model is not None and mlb is not None:
        try:
            symptoms = payload.associated_symptoms or []
            if payload.chief_complaint:
                symptoms.append(payload.chief_complaint)
            
            # Format symptoms to match MLB
            X = mlb.transform([symptoms])
            
            pred = rf_model.predict(X)[0]
            probs = rf_model.predict_proba(X)[0]
            conf = int(max(probs) * 100)
            
            condition = PredictedCondition(
                name=str(pred),
                confidence=conf,
                icd10="Pending",
                severity_level="moderate",
                rationale="Predicted by local custom Random Forest model.",
                recommended_tests=["Follow up with physician"],
                red_flags=[]
            )
            return PredictionResponse(conditions=[condition], engine="random-forest")
        except Exception as e:
            print(f"RF Inference Error: {e}")
            pass # Fall through to rule engine

    # Fast, deterministic clinical rule engine
    conditions = rule_based_differential(payload)
    return PredictionResponse(conditions=conditions, engine="clinical-rule-engine")
