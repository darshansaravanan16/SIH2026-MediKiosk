-- Enable pgcrypto if not already enabled
CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- 1. Insert into auth.users (to bypass email sign-up rate limits)
INSERT INTO auth.users (
  id, instance_id, aud, role, email, encrypted_password, 
  email_confirmed_at, raw_app_meta_data, raw_user_meta_data, 
  created_at, updated_at
) VALUES 
  ('a1000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'patient1@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Rahul Sharma"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000002', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'patient2@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Priya Patel"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000003', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'patient3@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Amit Kumar"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000004', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'patient4@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Neha Singh"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000005', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'patient5@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Vikram Reddy"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000006', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'patient6@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Anjali Desai"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000007', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'patient7@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Suresh Nair"}', now(), now()),
  ('a1000000-0000-0000-0000-000000000008', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'patient8@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Deepa Iyer"}', now(), now()),
  
  -- Add a Doctor
  ('d2000000-0000-0000-0000-000000000001', '00000000-0000-0000-0000-000000000000', 'authenticated', 'authenticated', 'doctor1@example.com', crypt('password123', gen_salt('bf')), now(), '{"provider":"email","providers":["email"]}', '{"full_name":"Dr. Sanjay Gupta"}', now(), now());

-- 2. Insert into profiles
INSERT INTO profiles (id, role, full_name) VALUES 
  ('a1000000-0000-0000-0000-000000000001', 'patient', 'Rahul Sharma'),
  ('a1000000-0000-0000-0000-000000000002', 'patient', 'Priya Patel'),
  ('a1000000-0000-0000-0000-000000000003', 'patient', 'Amit Kumar'),
  ('a1000000-0000-0000-0000-000000000004', 'patient', 'Neha Singh'),
  ('a1000000-0000-0000-0000-000000000005', 'patient', 'Vikram Reddy'),
  ('a1000000-0000-0000-0000-000000000006', 'patient', 'Anjali Desai'),
  ('a1000000-0000-0000-0000-000000000007', 'patient', 'Suresh Nair'),
  ('a1000000-0000-0000-0000-000000000008', 'patient', 'Deepa Iyer'),
  ('d2000000-0000-0000-0000-000000000001', 'doctor', 'Dr. Sanjay Gupta');

-- 3. Insert into patients
INSERT INTO patients (id, abha_id, dob, gender, contact_number, language) VALUES 
  ('a1000000-0000-0000-0000-000000000001', '12-3456-7890-1234', '1985-05-15', 'Male', '+919876543210', 'en'),
  ('a1000000-0000-0000-0000-000000000002', '23-4567-8901-2345', '1990-08-22', 'Female', '+919876543211', 'en'),
  ('a1000000-0000-0000-0000-000000000003', '34-5678-9012-3456', '1978-11-30', 'Male', '+919876543212', 'en'),
  ('a1000000-0000-0000-0000-000000000004', '45-6789-0123-4567', '1995-02-14', 'Female', '+919876543213', 'en'),
  ('a1000000-0000-0000-0000-000000000005', '56-7890-1234-5678', '1982-09-05', 'Male', '+919876543214', 'en'),
  ('a1000000-0000-0000-0000-000000000006', '67-8901-2345-6789', '1988-12-12', 'Female', '+919876543215', 'en'),
  ('a1000000-0000-0000-0000-000000000007', '78-9012-3456-7890', '1975-04-18', 'Male', '+919876543216', 'en'),
  ('a1000000-0000-0000-0000-000000000008', '89-0123-4567-8901', '1992-07-25', 'Female', '+919876543217', 'en');

-- 4. Insert into healthcare_professionals
INSERT INTO healthcare_professionals (id, specialty, license_number) VALUES 
  ('d2000000-0000-0000-0000-000000000001', 'General Medicine', 'MCI-123456');

-- 5. Insert Identity Mappings
INSERT INTO identity_mappings (patient_id, identifier_type, identifier_value) VALUES 
  ('a1000000-0000-0000-0000-000000000001', 'abha', '12-3456-7890-1234'),
  ('a1000000-0000-0000-0000-000000000001', 'aadhaar', '1234 5678 9012'),
  ('a1000000-0000-0000-0000-000000000001', 'mobile', '+919876543210'),
  ('a1000000-0000-0000-0000-000000000002', 'abha', '23-4567-8901-2345'),
  ('a1000000-0000-0000-0000-000000000002', 'aadhaar', '2345 6789 0123'),
  ('a1000000-0000-0000-0000-000000000002', 'mobile', '+919876543211'),
  ('a1000000-0000-0000-0000-000000000003', 'abha', '34-5678-9012-3456'),
  ('a1000000-0000-0000-0000-000000000003', 'aadhaar', '3456 7890 1234'),
  ('a1000000-0000-0000-0000-000000000003', 'mobile', '+919876543212'),
  ('a1000000-0000-0000-0000-000000000004', 'abha', '45-6789-0123-4567'),
  ('a1000000-0000-0000-0000-000000000004', 'aadhaar', '4567 8901 2345'),
  ('a1000000-0000-0000-0000-000000000004', 'mobile', '+919876543213');

-- 6. Insert Medical Records (Historical)
INSERT INTO medical_records (patient_id, record_type, details, record_date) VALUES 
  ('a1000000-0000-0000-0000-000000000001', 'Past History', '{"note": "Hypertension diagnosed 2 years ago", "medication": "Amlodipine 5mg"}', '2024-01-15'),
  ('a1000000-0000-0000-0000-000000000002', 'Past History', '{"note": "No significant past medical history"}', '2025-05-10');
