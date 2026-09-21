"""
Module C: Structured Clinical History Summary Generator.
"""

from fastapi import APIRouter
from pydantic import BaseModel
from typing import Dict, Any, List, Optional
import os

router = APIRouter()

class SummaryRequest(BaseModel):
    patient_name: str = "Rahul Sharma"
    abha_id: str = "12-3456-7890-1234"
    age: str = "41"
    gender: str = "Male"
    answers: Dict[str, Any] = {}
    documents_count: int = 0

class SummaryResponse(BaseModel):
    soap_summary: Dict[str, str]
    narrative: str
    generated_at: str

@router.post("/summarize", response_model=SummaryResponse)
def summarize_history(payload: SummaryRequest):
    cc = payload.answers.get("cc_main", "Routine medical consultation")
    duration = payload.answers.get("cc_duration", "unspecified duration")
    severity = payload.answers.get("hpi_severity", 5)
    conditions = payload.answers.get("pmh_conditions", ["None reported"])
    if isinstance(conditions, list):
        conditions_str = ", ".join(conditions)
    else:
        conditions_str = str(conditions)

    soap = {
        "subjective": f"Patient presents with {cc} persisting for {duration}. Pain severity rated {severity}/10.",
        "objective": f"Past medical history significant for: {conditions_str}. {payload.documents_count} clinical document(s) reviewed.",
        "assessment": f"Evaluated for {cc}. Vital triage stable. Awaiting physician examination.",
        "plan": "Complete targeted physical examination, assess differential diagnoses, review investigations, and formulate therapeutic plan."
    }

    narrative = f"{payload.patient_name}, {payload.age}y {payload.gender} (ABHA: {payload.abha_id}). Chief complaint: {cc} ({duration}). Severity: {severity}/10. Past conditions: {conditions_str}."

    from datetime import datetime, timezone
    return SummaryResponse(
        soap_summary=soap,
        narrative=narrative,
        generated_at=datetime.now(timezone.utc).isoformat()
    )
