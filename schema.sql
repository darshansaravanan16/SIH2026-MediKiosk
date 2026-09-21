-- MediKiosk AI Supabase Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Enum for roles
CREATE TYPE user_role AS ENUM ('patient', 'doctor', 'ayush', 'admin');

-- 1. Profiles
CREATE TABLE profiles (
    id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
    role user_role NOT NULL DEFAULT 'patient',
    full_name TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Patients
CREATE TABLE patients (
    id UUID REFERENCES profiles(id) ON DELETE CASCADE PRIMARY KEY,
    abha_id TEXT UNIQUE,
    dob DATE,
    gender TEXT,
    contact_number TEXT,
    language TEXT DEFAULT 'en'
);

-- 3. Identity Mappings (for Demo ABHA/Aadhaar/Mobile)
CREATE TABLE identity_mappings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    identifier_type TEXT NOT NULL, -- 'abha', 'aadhaar', 'mobile'
    identifier_value TEXT NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 4. Healthcare Professionals
CREATE TABLE healthcare_professionals (
    id UUID REFERENCES profiles(id) ON DELETE CASCADE PRIMARY KEY,
    specialty TEXT,
    license_number TEXT UNIQUE
);

-- 5. Consent Records (DPDP Compliant)
CREATE TABLE consent_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    consent_granted BOOLEAN NOT NULL DEFAULT false,
    granted_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    expires_at TIMESTAMP WITH TIME ZONE,
    ip_address TEXT,
    user_agent TEXT
);

-- 6. Consultations
CREATE TABLE consultations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    doctor_id UUID REFERENCES healthcare_professionals(id),
    status TEXT NOT NULL DEFAULT 'queued', -- 'queued', 'in_progress', 'completed'
    department TEXT NOT NULL DEFAULT 'general', -- 'general', 'ayush'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 7. Consultation History Answers
CREATE TABLE consultation_history_answers (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    consultation_id UUID REFERENCES consultations(id) ON DELETE CASCADE,
    section TEXT NOT NULL, -- 'chief_complaint', 'hpi', 'past_medical', 'ayush_dashavidha', etc.
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    structured_data JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 8. Documents
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    consultation_id UUID REFERENCES consultations(id),
    storage_path TEXT NOT NULL,
    document_type TEXT, -- 'prescription', 'lab_report', 'discharge_summary'
    uploaded_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 9. OCR Results
CREATE TABLE ocr_results (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    document_id UUID REFERENCES documents(id) ON DELETE CASCADE,
    extracted_data JSONB, -- diagnoses, medications, dosages, etc.
    status TEXT NOT NULL DEFAULT 'processing', -- 'processing', 'completed', 'failed'
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 10. Clinical Summaries
CREATE TABLE clinical_summaries (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    consultation_id UUID REFERENCES consultations(id) ON DELETE CASCADE,
    content JSONB NOT NULL, -- structured summary fields
    generated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    last_edited_by UUID REFERENCES profiles(id),
    last_edited_at TIMESTAMP WITH TIME ZONE
);

-- 11. AI Suggested Conditions (Module E)
CREATE TABLE ai_suggested_conditions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    consultation_id UUID REFERENCES consultations(id) ON DELETE CASCADE,
    conditions JSONB, -- top-3 conditions with confidence
    doctor_confirmed_condition TEXT, -- NOT auto-populated
    status TEXT NOT NULL DEFAULT 'generated',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 12. Medical Records (Historical)
CREATE TABLE medical_records (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
    record_type TEXT,
    details JSONB,
    record_date DATE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 13. Audit Logs
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    event_type TEXT NOT NULL, -- 'PATIENT_IDENTIFIED', 'CONSENT_GRANTED', etc.
    user_id UUID REFERENCES profiles(id),
    details JSONB,
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Row Level Security (RLS) Baseline (To be hardened in Phase 11)

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE identity_mappings ENABLE ROW LEVEL SECURITY;
ALTER TABLE healthcare_professionals ENABLE ROW LEVEL SECURITY;
ALTER TABLE consent_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultations ENABLE ROW LEVEL SECURITY;
ALTER TABLE consultation_history_answers ENABLE ROW LEVEL SECURITY;
ALTER TABLE documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE ocr_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinical_summaries ENABLE ROW LEVEL SECURITY;
ALTER TABLE ai_suggested_conditions ENABLE ROW LEVEL SECURITY;
ALTER TABLE medical_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;

-- Patients can read their own profiles, Doctors/Admins can read all
CREATE POLICY "Patients view own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

-- (More comprehensive RLS policies will be added specifically per role)
