/**
 * Multilingual Internationalization (i18n) Engine.
 * Supports English (en), Hindi (hi), Tamil (ta), and Telugu (te).
 */

export type LanguageCode = "en" | "hi" | "ta" | "te";

export interface LanguageOption {
  code: LanguageCode;
  label: string;
  nativeLabel: string;
  ttsLang: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: "en", label: "English", nativeLabel: "English", ttsLang: "en-IN" },
  { code: "hi", label: "Hindi", nativeLabel: "हिन्दी", ttsLang: "hi-IN" },
  { code: "ta", label: "Tamil", nativeLabel: "தமிழ்", ttsLang: "ta-IN" },
  { code: "te", label: "Telugu", nativeLabel: "తెలుగు", ttsLang: "te-IN" },
];

export const TRANSLATIONS: Record<LanguageCode, Record<string, string>> = {
  en: {
    app_title: "MediKiosk AI",
    tagline: "Smart Patient Check-in & Clinical Triage",
    start_checkin: "Start Patient Check-in",
    kiosk: "Kiosk",
    doctor: "Doctor",
    admin: "Admin",
    secure_badge: "DPDP Secured",
    proceed_to_consent: "Proceed to Consent",
    give_consent: "Give Consent & Continue",
    next_section: "Next Section",
    complete_history: "Complete History",
    continue_documents: "Continue to Documents",
    continue_summary: "Continue to Summary",
    fill_demo: "Fill Demo",
    skip_section: "Skip this section",
    voice_assist: "Listen",
    voice_dictate: "Speak to type",
    general_opd: "General OPD",
    ayush_opd: "AYUSH / Integrative",
    chief_complaint: "Chief Complaint",
    medical_history: "Medical History",
    allergies: "Allergies",
    medications: "Medications",
    documents: "Documents",
    summary: "Doctor-Ready Summary",
    print: "Print Summary",
    start_new: "Start New Consultation",
    accessibility: "Accessibility",
    nurse_call: "Emergency Nurse Call",
  },
  hi: {
    app_title: "मेडीकियोस्क एआई",
    tagline: "स्मार्ट मरीज पंजीकरण और क्लिनिकल ट्राइएज",
    start_checkin: "मरीज पंजीकरण शुरू करें",
    kiosk: "कियोस्क",
    doctor: "चिकित्सक",
    admin: "प्रशासन",
    secure_badge: "डीपीडीपी सुरक्षित",
    proceed_to_consent: "सहमति के लिए आगे बढ़ें",
    give_consent: "सहमति दें और आगे बढ़ें",
    next_section: "अगला भाग",
    complete_history: "इतिहास पूरा करें",
    continue_documents: "दस्तावेज़ पर आगे बढ़ें",
    continue_summary: "सारांश पर आगे बढ़ें",
    fill_demo: "डेमो भरें",
    skip_section: "इस भाग को छोड़ें",
    voice_assist: "सुनें",
    voice_dictate: "बोलकर लिखें",
    general_opd: "सामान्य ओपीडी",
    ayush_opd: "आयुष / एकीकृत स्वास्थ्य",
    chief_complaint: "मुख्य शिकायत",
    medical_history: "चिकित्सा इतिहास",
    allergies: "एलर्जी",
    medications: "दवाएं",
    documents: "दस्तावेज़",
    summary: "डॉक्टर के लिए सारांश",
    print: "प्रिंट सारांश",
    start_new: "नया परामर्श शुरू करें",
    accessibility: "सुलभता",
    nurse_call: "आपातकालीन नर्स सहायता",
  },
  ta: {
    app_title: "மெடிகியோஸ்க் AI",
    tagline: "நோயாளி பதிவு மற்றும் மருத்துவ பரிசோதனை",
    start_checkin: "பதிவைத் தொடங்குங்கள்",
    kiosk: "கியோஸ்க்",
    doctor: "மருத்துவர்",
    admin: "நிர்வாகம்",
    secure_badge: "DPDP பாதுகாக்கப்பட்டது",
    proceed_to_consent: "சம்மதத்திற்கு செல்லவும்",
    give_consent: "சம்மதம் வழங்கி தொடரவும்",
    next_section: "அடுத்த பகுதி",
    complete_history: "வரலாறை முடிக்கவும்",
    continue_documents: "ஆவணங்களுக்கு தொடரவும்",
    continue_summary: "சுருக்கத்திற்கு தொடரவும்",
    fill_demo: "டெமோ நிரப்பவும்",
    skip_section: "இப்பகுதியைத் தவிர்க்கவும்",
    voice_assist: "கேளுங்கள்",
    voice_dictate: "பேசி உள்ளிடவும்",
    general_opd: "பொது மருத்துவம்",
    ayush_opd: "ஆயுஷ் / ஒருங்கிணைந்த",
    chief_complaint: "முதன்மை புகார்",
    medical_history: "மருத்துவ வரலாறு",
    allergies: "ஒவ்வாமைகள்",
    medications: "மருந்துகள்",
    documents: "ஆவணங்கள்",
    summary: "மருத்துவ சுருக்கம்",
    print: "அச்சிடுக",
    start_new: "புதிய ஆலோசனை",
    accessibility: "அணுகல்தன்மை",
    nurse_call: "அவசர செவிலியர் உதவி",
  },
  te: {
    app_title: "మెడికియోస్క్ AI",
    tagline: "స్మార్ట్ రోగి రిజిస్ట్రేషన్ మరియు క్లినికల్ ట్రయాజ్",
    start_checkin: "రిజిస్ట్రేషన్ ప్రారంభించండి",
    kiosk: "కియోస్క్",
    doctor: "డాక్టర్",
    admin: "అడ్మిన్",
    secure_badge: "DPDP సురక్షితం",
    proceed_to_consent: "సమ్మతికి వెళ్లండి",
    give_consent: "సమ్మతి ఇచ్చి కొనసాగించండి",
    next_section: "తదుపరి విభాగం",
    complete_history: "చరిత్రను పూర్తి చేయండి",
    continue_documents: "పత్రాలకు కొనసాగించండి",
    continue_summary: "సారాంశానికి కొనసాగించండి",
    fill_demo: "డెమో నింపండి",
    skip_section: "ఈ విభాగాన్ని దాటవేయండి",
    voice_assist: "వినండి",
    voice_dictate: "మాట్లాడి టైప్ చేయండి",
    general_opd: "జనరల్ OPD",
    ayush_opd: "ఆయుష్ / సమగ్ర",
    chief_complaint: "ప్రధాన సమస్య",
    medical_history: "వైద్య చరిత్ర",
    allergies: "అలెర్జీలు",
    medications: "మందులు",
    documents: "పత్రాలు",
    summary: "డాక్టర్ సారాంశం",
    print: "ప్రింట్ చేయండి",
    start_new: "కొత్త సంప్రదింపు",
    accessibility: "సౌలభ్యం",
    nurse_call: "ఎమర్జెన్సీ నర్స్ కాల్",
  },
};

const LANG_STORAGE_KEY = "medikiosk_language";

export function getCurrentLanguage(): LanguageCode {
  if (typeof window === "undefined") return "en";
  const stored = localStorage.getItem(LANG_STORAGE_KEY);
  if (stored && (stored === "en" || stored === "hi" || stored === "ta" || stored === "te")) {
    return stored as LanguageCode;
  }
  return "en";
}

export function setLanguage(lang: LanguageCode): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    window.dispatchEvent(new Event("languagechange"));
  }
}

export function t(key: string, lang?: LanguageCode): string {
  const current = lang || getCurrentLanguage();
  return TRANSLATIONS[current]?.[key] || TRANSLATIONS.en[key] || key;
}
