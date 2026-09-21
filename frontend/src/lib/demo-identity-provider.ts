export const DEMO_IDENTITIES = {
  '12-3456-7890-1234': 'patient1@example.com',
  '1234 5678 9012': 'patient1@example.com',
  '+919876543210': 'patient1@example.com',

  '23-4567-8901-2345': 'patient2@example.com',
  '2345 6789 0123': 'patient2@example.com',
  '+919876543211': 'patient2@example.com',

  '34-5678-9012-3456': 'patient3@example.com',
  '3456 7890 1234': 'patient3@example.com',
  '+919876543212': 'patient3@example.com',

  '45-6789-0123-4567': 'patient4@example.com',
  '4567 8901 2345': 'patient4@example.com',
  '+919876543213': 'patient4@example.com',

  '56-7890-1234-5678': 'patient5@example.com',
  '5678 9012 3456': 'patient5@example.com',
  '+919876543214': 'patient5@example.com',

  '67-8901-2345-6789': 'patient6@example.com',
  '6789 0123 4567': 'patient6@example.com',
  '+919876543215': 'patient6@example.com',

  '78-9012-3456-7890': 'patient7@example.com',
  '7890 1234 5678': 'patient7@example.com',
  '+919876543216': 'patient7@example.com',

  '89-0123-4567-8901': 'patient8@example.com',
  '8901 2345 6789': 'patient8@example.com',
  '+919876543217': 'patient8@example.com',
};

export const DEMO_PASSWORD = 'password123';

export interface DemoPatientProfile {
  name: string;
  age: string;
  gender: string;
  dob: string;
  abhaId: string;
  contact: string;
}

const PATIENT_PROFILES: Record<string, DemoPatientProfile> = {
  'patient1@example.com': { name: 'Rahul Sharma', age: '41', gender: 'Male', dob: '1985-05-15', abhaId: '12-3456-7890-1234', contact: '+919876543210' },
  'patient2@example.com': { name: 'Priya Patel', age: '36', gender: 'Female', dob: '1990-08-22', abhaId: '23-4567-8901-2345', contact: '+919876543211' },
  'patient3@example.com': { name: 'Amit Kumar', age: '48', gender: 'Male', dob: '1978-11-30', abhaId: '34-5678-9012-3456', contact: '+919876543212' },
  'patient4@example.com': { name: 'Neha Singh', age: '31', gender: 'Female', dob: '1995-02-14', abhaId: '45-6789-0123-4567', contact: '+919876543213' },
  'patient5@example.com': { name: 'Vikram Reddy', age: '44', gender: 'Male', dob: '1982-09-05', abhaId: '56-7890-1234-5678', contact: '+919876543214' },
  'patient6@example.com': { name: 'Anjali Desai', age: '38', gender: 'Female', dob: '1988-12-12', abhaId: '67-8901-2345-6789', contact: '+919876543215' },
  'patient7@example.com': { name: 'Suresh Nair', age: '51', gender: 'Male', dob: '1975-04-18', abhaId: '78-9012-3456-7890', contact: '+919876543216' },
  'patient8@example.com': { name: 'Deepa Iyer', age: '34', gender: 'Female', dob: '1992-07-25', abhaId: '89-0123-4567-8901', contact: '+919876543217' },
};

export function getDemoEmailForIdentifier(identifier: string): string | null {
  const cleanId = identifier.trim();
  return DEMO_IDENTITIES[cleanId as keyof typeof DEMO_IDENTITIES] || null;
}

export function getDemoPatientProfile(identifier: string): DemoPatientProfile | null {
  const email = getDemoEmailForIdentifier(identifier);
  if (!email) return null;
  return PATIENT_PROFILES[email] || null;
}


