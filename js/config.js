/**
 * Website Configuration — Abinash Sharma Consultation Portal
 * ---------------------------------------------------------------------------
 * Update these settings before deploying to production.
 * IMPORTANT: Never place private database secret keys, service_role keys,
 * or admin passwords inside this frontend file.
 */
window.ASTRO_CONFIG = {
  // Brand & Astrologer identity (verified factual details only)
  brand: {
    nameEn: "Spirit Astrology",
    bylineEn: "by Abinash Sharma",
    fullNameEn: "Spirit Astrology by Abinash Sharma",
    nameHi: "स्पिरिट एस्ट्रोलॉजी",
    bylineHi: "अबिनाश शर्मा द्वारा",
    fullNameHi: "स्पिरिट एस्ट्रोलॉजी — अबिनाश शर्मा",
    // Optional custom logo image path (e.g. "assets/logo.png").
    // Leave blank ("") to use the built-in luminous golden zodiac/mandala emblem.
    customLogoUrl: ""
  },

  astrologer: {
    nameEn: "Abinash Sharma",
    nameHi: "अबिनाश शर्मा",
    qualificationEn: "Master of Arts in Sanskrit (Acharya)",
    qualificationHi: "संस्कृत में स्नातकोत्तर (आचार्य)",
    experienceYears: 3
  },

  // Owner Contact Information
  // Leave blank ("") until verified contact details are provided by the owner.
  // Fields left empty will NOT be rendered on the website.
  contact: {
    phoneDisplay: "",      // e.g. "+91 98XXXXXXXX"
    phoneHref: "",         // e.g. "+9198XXXXXXXX"
    whatsappNumber: "",    // Digits only with country code, e.g. "9198XXXXXXXX"
    email: "",             // e.g. "contact@example.com"
    locationEn: "",        // e.g. "Varanasi, Uttar Pradesh"
    locationHi: ""         // e.g. "वाराणसी, उत्तर प्रदेश"
  },

  /**
   * Backend / Database Integration Mode:
   * - "unconfigured" : Honest default when no backend is connected yet.
   *                    Validates input and prepares request summary locally
   *                    without claiming server storage or notifications.
   * - "supabase"     : Uses Supabase REST API (public anon key + RLS) and
   *                    Supabase Auth for the owner admin portal.
   * - "rest-api"     : Uses a custom backend API endpoint (e.g. Node/Express,
   *                    Netlify Functions, or PHP + MySQL).
   */
  backend: {
    mode: "supabase", // "unconfigured" | "supabase" | "rest-api"

    // Option A: Supabase (values default to window.SUPABASE_CONFIG in js/supabase-config.js)
    supabaseUrl: "",
    supabaseAnonKey: "",

    // Option B: Custom REST API endpoint
    apiBaseUrl: ""        // e.g. "/api" or "https://yourdomain.com/api"
  },

  defaultLanguage: "en"
};
