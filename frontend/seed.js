import { createClient } from '@supabase/supabase-js';

// Setup Supabase Client
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://sdkahrdiitncnjkebjup.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sb_publishable_bZt88VL8PDY8u03TCEy1Ig_8fUFo0lL';
const supabase = createClient(supabaseUrl, supabaseAnonKey);

const demoPatients = [
  {
    email: 'patient1@medikiosk.demo',
    password: 'password123',
    fullName: 'Rahul Sharma',
    dob: '1985-05-15',
    gender: 'Male',
    contactNumber: '+919876543210',
    abhaId: '12-3456-7890-1234',
    aadhaar: '1234 5678 9012',
  },
  {
    email: 'patient2@medikiosk.demo',
    password: 'password123',
    fullName: 'Priya Patel',
    dob: '1990-08-22',
    gender: 'Female',
    contactNumber: '+919876543211',
    abhaId: '23-4567-8901-2345',
    aadhaar: '2345 6789 0123',
  },
  {
    email: 'patient3@medikiosk.demo',
    password: 'password123',
    fullName: 'Amit Kumar',
    dob: '1978-11-30',
    gender: 'Male',
    contactNumber: '+919876543212',
    abhaId: '34-5678-9012-3456',
    aadhaar: '3456 7890 1234',
  },
  {
    email: 'patient4@medikiosk.demo',
    password: 'password123',
    fullName: 'Neha Singh',
    dob: '1995-02-14',
    gender: 'Female',
    contactNumber: '+919876543213',
    abhaId: '45-6789-0123-4567',
    aadhaar: '4567 8901 2345',
  },
  {
    email: 'patient5@medikiosk.demo',
    password: 'password123',
    fullName: 'Vikram Reddy',
    dob: '1982-09-05',
    gender: 'Male',
    contactNumber: '+919876543214',
    abhaId: '56-7890-1234-5678',
    aadhaar: '5678 9012 3456',
  },
  {
    email: 'patient6@medikiosk.demo',
    password: 'password123',
    fullName: 'Anjali Desai',
    dob: '1988-12-12',
    gender: 'Female',
    contactNumber: '+919876543215',
    abhaId: '67-8901-2345-6789',
    aadhaar: '6789 0123 4567',
  },
  {
    email: 'patient7@medikiosk.demo',
    password: 'password123',
    fullName: 'Suresh Nair',
    dob: '1975-04-18',
    gender: 'Male',
    contactNumber: '+919876543216',
    abhaId: '78-9012-3456-7890',
    aadhaar: '7890 1234 5678',
  },
  {
    email: 'patient8@medikiosk.demo',
    password: 'password123',
    fullName: 'Deepa Iyer',
    dob: '1992-07-25',
    gender: 'Female',
    contactNumber: '+919876543217',
    abhaId: '89-0123-4567-8901',
    aadhaar: '8901 2345 6789',
  }
];

async function seed() {
  console.log('Starting seed process...');

  for (const patient of demoPatients) {
    console.log(`Processing ${patient.fullName}...`);
    
    // 1. Sign up user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: patient.email,
      password: patient.password,
    });

    if (authError) {
      console.error(`Error signing up ${patient.fullName}:`, authError.message);
      // Might already exist, try to sign in
      const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
        email: patient.email,
        password: patient.password,
      });
      if (signInError) {
         console.error(`Could not sign in either:`, signInError.message);
         continue;
      }
      authData.user = signInData.user;
    }

    if (!authData.user) continue;

    const userId = authData.user.id;

    // Wait briefly for triggers if any, though we don't have triggers set up in our schema.sql
    // So we manually insert into profiles and patients.

    // 2. Insert into profiles
    const { error: profileError } = await supabase
      .from('profiles')
      .upsert({ id: userId, role: 'patient', full_name: patient.fullName });

    if (profileError) {
        console.error(`Error inserting profile for ${patient.fullName}:`, profileError.message);
    }

    // 3. Insert into patients
    const { error: patientError } = await supabase
      .from('patients')
      .upsert({
        id: userId,
        abha_id: patient.abhaId,
        dob: patient.dob,
        gender: patient.gender,
        contact_number: patient.contactNumber,
        language: 'en'
      });

    if (patientError) {
        console.error(`Error inserting patient for ${patient.fullName}:`, patientError.message);
    }

    // 4. Insert Identity Mappings
    const mappings = [
      { patient_id: userId, identifier_type: 'abha', identifier_value: patient.abhaId },
      { patient_id: userId, identifier_type: 'aadhaar', identifier_value: patient.aadhaar },
      { patient_id: userId, identifier_type: 'mobile', identifier_value: patient.contactNumber }
    ];

    for (const mapping of mappings) {
      const { error: mappingError } = await supabase
        .from('identity_mappings')
        .insert(mapping);
      if (mappingError && !mappingError.message.includes('duplicate key')) {
          console.error(`Error inserting mapping for ${patient.fullName}:`, mappingError.message);
      }
    }

    // 5. Insert some dummy medical records
    const { error: recordError } = await supabase
      .from('medical_records')
      .insert({
        patient_id: userId,
        record_type: 'Past History',
        details: { note: 'Routine checkup normal', vitals: { bp: '120/80', hr: 72 } },
        record_date: '2025-01-15'
      });
      
    if (recordError) {
       console.error(`Error inserting medical record for ${patient.fullName}:`, recordError.message);
    }

    console.log(`Successfully seeded data for ${patient.fullName}`);
  }

  console.log('Seeding complete.');
}

seed();
