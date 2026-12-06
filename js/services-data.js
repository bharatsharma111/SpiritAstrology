/**
 * Consultation Services Data (Bilingual: English & Hindi)
 * Strict adherence to scope:
 * - No guaranteed outcomes, compatibility promises, prices, or invented rituals.
 * - Clear indicator for whether optional birth details are relevant.
 */
window.ASTRO_SERVICES = [
  {
    id: "kundali",
    slug: "kundali",
    needsBirthDetails: true,
    iconId: "kundali",
    title: {
      en: "Kundali Analysis",
      hi: "कुंडली विश्लेषण"
    },
    shortDesc: {
      en: "Personalised Janam Kundli analysis by date and time of birth—complete birth chart analysis and practical Vedic astrology remedies.",
      hi: "जन्म तिथि और समय के अनुसार व्यक्तिगत जन्म कुंडली विश्लेषण—संपूर्ण कुंडली अध्ययन एवं व्यावहारिक वैदिक उपाय।"
    },
    detailDesc: {
      en: "A traditional horoscope reading online rooted in Sanskrit Jyotish principles. Share your date, time, and place of birth for personalised Janam Kundli analysis by date and time of birth, planetary positions, and practical Vedic astrology remedies. Once received, Abinash Sharma will personally contact you to coordinate your phone or video call consultation.",
      hi: "संस्कृत ज्योतिष के पारंपरिक सिद्धांतों पर आधारित कुंडली विश्लेषण परामर्श। आप अपने प्रश्नों के साथ जन्म तिथि, जन्म समय और जन्म स्थान का विवरण साझा कर सकते हैं। अनुरोध प्राप्त होने के बाद अबिनाश शर्मा स्वयं आपसे संपर्क कर परामर्श का समय तय करेंगे।"
    },
    highlights: {
      en: [
        "Submit your birth details (optional in the initial request) and questions",
        "Respectful, calm discussion based on your birth chart",
        "Personal follow-up to schedule a mutually convenient consultation time"
      ],
      hi: [
        "प्रारंभिक अनुरोध में अपने प्रश्न और जन्म विवरण (वैकल्पिक) साझा करें",
        "जन्म-कुंडली के आधार पर शांत, स्पष्ट और मर्यादित चर्चा",
        "सुविधाजनक समय तय करने के लिए व्यक्तिगत रूप से संपर्क"
      ]
    },
    preparationNote: {
      en: "Date, time, and place of birth are helpful for preparing your Kundali before the discussion. If you do not have exact details at hand, you may still submit your request.",
      hi: "चर्चा से पूर्व कुंडली तैयार करने के लिए जन्म तिथि, समय और स्थान उपयोगी होते हैं। यदि सटीक विवरण अभी उपलब्ध नहीं है, तब भी आप अनुरोध भेज सकते हैं।"
    }
  },
  {
    id: "vastu",
    slug: "vastu",
    needsBirthDetails: false,
    iconId: "vastu",
    title: {
      en: "Vastu Consultation",
      hi: "वास्तु परामर्श"
    },
    shortDesc: {
      en: "Guidance related to Vastu principles and the layout or arrangement of a home, workplace, or property.",
      hi: "घर, कार्यस्थल या किसी संपत्ति की संरचना और व्यवस्था से संबंधित वास्तु परामर्श।"
    },
    detailDesc: {
      en: "Thoughtful Vastu consultation for residential homes, offices, shops, or plots. Share a brief overview of your property or questions in the request form, and Abinash Sharma will contact you personally to discuss directions, layout details, and consultation timing.",
      hi: "निवास स्थान, कार्यालय, दुकान या भूखंड के लिए पारंपरिक वास्तु सिद्धांतों पर आधारित परामर्श। अनुरोध फ़ॉर्म में अपनी संपत्ति या जिज्ञासा का संक्षिप्त विवरण लिखें; अबिनाश शर्मा आपसे संपर्क कर दिशा, नक्शे और परामर्श के समय पर चर्चा करेंगे।"
    },
    highlights: {
      en: [
        "Covers homes, workplaces, and commercial or residential properties",
        "Focuses on layout, directional balance, and spatial arrangement",
        "Floor plans or property details can be shared after initial contact"
      ],
      hi: [
        "घर, कार्यस्थल तथा आवासीय या व्यावसायिक संपत्तियों के लिए उपयोगी",
        "दिशा संतुलन, संरचना और स्थान की व्यवस्था पर केंद्रित मार्गदर्शन",
        "प्राथमिक संपर्क के बाद नक्शा या संपत्ति विवरण साझा किया जा सकता है"
      ]
    },
    preparationNote: {
      en: "Birth details are not required for Vastu consultation. Knowing the basic facing direction or having a rough layout ready for your follow-up call is helpful.",
      hi: "वास्तु परामर्श के लिए जन्म विवरण आवश्यक नहीं है। फ़ॉलो-अप कॉल के दौरान संपत्ति की मुख्य दिशा या सामान्य नक्शा उपलब्ध रखना उपयोगी रहेगा।"
    }
  },
  {
    id: "hastrekha",
    slug: "hastrekha",
    needsBirthDetails: false,
    iconId: "hastrekha",
    title: {
      en: "Hastrekha / Palmistry",
      hi: "हस्तरेखा परामर्श"
    },
    shortDesc: {
      en: "Palm-reading consultation where you can describe your query and share relevant details once contacted.",
      hi: "हस्तरेखा आधारित परामर्श, जिसमें आप अपनी जिज्ञासा लिख सकते हैं और संपर्क होने पर आवश्यक जानकारी साझा कर सकते हैं।"
    },
    detailDesc: {
      en: "Traditional Hastrekha (palmistry) consultation for seekers wishing to understand palm lines and markings in a calm, respectful manner. Simply describe your area of inquiry when submitting your request; any required palm photographs or details can be shared directly after Abinash Sharma contacts you.",
      hi: "हस्तरेखाओं और चिह्नों को सहज व मर्यादित ढंग से समझने के लिए पारंपरिक हस्तरेखा परामर्श। आप अनुरोध में अपनी जिज्ञासा का वर्णन करें; संपर्क होने के बाद आवश्यक जानकारी या हथेली का विवरण सीधे साझा किया जा सकता है।"
    },
    highlights: {
      en: [
        "No need to upload files or photos on this request form",
        "Describe your questions briefly in Hindi or English",
        "Share relevant details directly after personal follow-up"
      ],
      hi: [
        "इस अनुरोध फ़ॉर्म में कोई फ़ोटो या फ़ाइल अपलोड करने की आवश्यकता नहीं",
        "हिंदी या अंग्रेजी में अपनी जिज्ञासा संक्षेप में लिखें",
        "व्यक्तिगत संपर्क के बाद संबंधित जानकारी सीधे साझा करें"
      ]
    },
    preparationNote: {
      en: "Birth details are not necessary for Hastrekha consultation. You only need to share your name, mobile number, and brief query.",
      hi: "हस्तरेखा परामर्श के लिए जन्म विवरण आवश्यक नहीं है। केवल अपना नाम, मोबाइल नंबर और संक्षिप्त प्रश्न दर्ज करना पर्याप्त है।"
    }
  },
  {
    id: "marriage",
    slug: "marriage",
    needsBirthDetails: true,
    iconId: "marriage",
    title: {
      en: "Marriage-related Consultation",
      hi: "विवाह संबंधी परामर्श"
    },
    shortDesc: {
      en: "Accurate Kundli matching and marriage prediction by date of birth—respectful Kundli matching for marriage without false promises.",
      hi: "विवाह से जुड़े प्रश्नों के लिए पारंपरिक ज्योतिषीय परामर्श एवं कुंडली मिलान—बिना किसी भ्रामक दावे के मर्यादित मार्गदर्शन।"
    },
    detailDesc: {
      en: "A dignified online astrology consultation for individuals and families seeking Kundli matching for marriage or marriage timing insight. We offer accurate Kundli matching and marriage prediction by date of birth based on classical Jyotish principles, without claiming guaranteed outcomes.",
      hi: "विवाह संबंधी प्रश्नों या समय से जुड़ी जिज्ञासाओं पर ज्योतिषीय दृष्टिकोण चाहने वाले व्यक्तियों और परिवारों के लिए मर्यादित परामर्श। हम बिना किसी निश्चित परिणाम या अनुकूलता की गारंटी का दावा किए संतुलित पारंपरिक दृष्टिकोण प्रदान करते हैं।"
    },
    highlights: {
      en: [
        "Respectful family-oriented consultation in Hindi or English",
        "Optional birth details help prepare relevant chart observations",
        "Honest, traditional guidance with zero exaggerated claims"
      ],
      hi: [
        "हिंदी या अंग्रेजी में परिवार-अनुकूल और सम्मानजनक परामर्श",
        "वैकल्पिक जन्म विवरण कुंडली अवलोकन तैयार करने में सहायक",
        "बिना किसी अतिशयोक्तिपूर्ण दावे के ईमानदार पारंपरिक मार्गदर्शन"
      ]
    },
    preparationNote: {
      en: "Optional birth date, time, and birthplace can be included if available. Additional details, if needed, can be discussed after Abinash Sharma contacts you.",
      hi: "यदि उपलब्ध हो, तो जन्म तिथि, समय और जन्म स्थान वैकल्पिक रूप से दर्ज किए जा सकते हैं। आवश्यकता होने पर अन्य विवरण संपर्क के बाद साझा किए जा सकते हैं।"
    }
  },
  {
    id: "karmakand",
    slug: "karmakand",
    needsBirthDetails: false,
    iconId: "karmakand",
    title: {
      en: "Karmakand / Puja Services",
      hi: "कर्मकांड / पूजा सेवाएँ"
    },
    shortDesc: {
      en: "Information and consultation regarding traditional puja and karmakand observances tailored to your inquiry.",
      hi: "पारंपरिक पूजा और कर्मकांड से जुड़ी जानकारी तथा मार्गदर्शन के लिए परामर्श।"
    },
    detailDesc: {
      en: "Consultation and guidance regarding traditional Vedic puja and karmakand observances rooted in Sanskrit scripture. Share your question or occasion in the message field, and Abinash Sharma will personally reach out to discuss appropriate guidance and next steps.",
      hi: "संस्कृत शास्त्रों पर आधारित पारंपरिक पूजा और कर्मकांड से संबंधित जानकारी एवं परामर्श। आप संदेश में अपना प्रसंग या प्रश्न लिख सकते हैं; अबिनाश शर्मा स्वयं आपसे संपर्क कर उचित मार्गदर्शन और आगे की प्रक्रिया पर चर्चा करेंगे।"
    },
    highlights: {
      en: [
        "Guided by formal Sanskrit (Acharya) academic training",
        "Discuss your specific occasion or question directly with Abinash Sharma",
        "Clear conversation regarding procedures after personal contact"
      ],
      hi: [
        "संस्कृत (आचार्य) के विधिवत अध्ययन पर आधारित मार्गदर्शन",
        "अपने विशेष प्रसंग या प्रश्न पर अबिनाश शर्मा से सीधी चर्चा",
        "व्यक्तिगत संपर्क के बाद विधि-विधान से संबंधित स्पष्ट बातचीत"
      ]
    },
    preparationNote: {
      en: "Birth details are not needed to request a Karmakand / Puja consultation. Simply mention your inquiry in the message box.",
      hi: "कर्मकांड / पूजा परामर्श के अनुरोध के लिए जन्म विवरण की आवश्यकता नहीं है। संदेश बॉक्स में केवल अपनी जिज्ञासा लिखें।"
    }
  },
  {
    id: "career",
    slug: "career",
    needsBirthDetails: true,
    iconId: "career",
    title: {
      en: "Career Guidance",
      hi: "करियर मार्गदर्शन"
    },
    shortDesc: {
      en: "Career and business guidance by Janam Kundli—thoughtful career prediction by date of birth offered calmly without guarantees.",
      hi: "करियर और कार्यक्षेत्र से जुड़े प्रश्नों के लिए जन्म कुंडली आधारित शांत मार्गदर्शन—बिना किसी परिणाम की गारंटी के।"
    },
    detailDesc: {
      en: "Thoughtful career and business guidance by Janam Kundli for students, professionals, and entrepreneurs reflecting on work transitions or study paths. Career prediction by date of birth is offered honestly and respectfully without guaranteeing jobs, promotions, or specific results.",
      hi: "विद्यार्थियों, पेशेवरों और कार्यक्षेत्र में दिशा या बदलाव पर विचार कर रहे व्यक्तियों के लिए ज्योतिष-आधारित शांत दृष्टिकोण। नौकरी, पदोन्नति या किसी निश्चित परिणाम की गारंटी दिए बिना सम्मानजनक और व्यावहारिक मार्गदर्शन प्रदान किया जाता है।"
    },
    highlights: {
      en: [
        "Discuss career questions, work decisions, or study direction",
        "Optional birth details support chart-based perspective",
        "Grounded, non-fear-based guidance in Hindi or English"
      ],
      hi: [
        "करियर के प्रश्नों, कार्य निर्णय या अध्ययन की दिशा पर चर्चा",
        "वैकल्पिक जन्म विवरण कुंडली आधारित विश्लेषण में सहायक",
        "भय-मुक्त, संतुलित मार्गदर्शन हिंदी या अंग्रेजी दोनों में"
      ]
    },
    preparationNote: {
      en: "Including your birth date, time, and place (optional) helps provide context for chart-based career reflection.",
      hi: "जन्म तिथि, समय और स्थान (वैकल्पिक) देने से करियर से जुड़े ज्योतिषीय अवलोकन में सहायता मिलती है।"
    }
  }
];

/**
 * Consultation Pricing Packages (Using ONLY the 6 existing services above)
 * Synced directly with Supabase `consultations.service_type` and `public.services`.
 */
window.ASTRO_PACKAGES = [
  {
    id: "Single Service Consultation - ₹299",
    slug: "single-service",
    priceInr: 299,
    priceDisplay: "₹299",
    isPopular: false,
    needsBirthDetails: true,
    title: {
      en: "Single Service Consultation",
      hi: "एकल सेवा परामर्श"
    },
    optionLabel: {
      en: "Single Service Consultation - ₹299",
      hi: "एकल सेवा परामर्श (Single Service Consultation) - ₹299"
    },
    subtitle: {
      en: "Focused 1-on-1 Consultation on Any 1 Service",
      hi: "किसी 1 विशिष्ट सेवा पर व्यक्तिगत परामर्श"
    },
    desc: {
      en: "Focused 1-on-1 phone or video call consultation on any 1 specific service from our existing service list (Kundali Analysis, Vastu Consultation, Hastrekha / Palmistry, Marriage-related Consultation, Karmakand / Puja Services, or Career Guidance) plus practical Vedic astrology remedies.",
      hi: "हमारी मौजूदा 6 सेवाओं (कुंडली विश्लेषण, वास्तु, हस्तरेखा, विवाह संबंधी परामर्श, कर्मकांड / पूजा या करियर मार्गदर्शन) में से किसी एक पर केंद्रित 1-ऑन-1 परामर्श और व्यावहारिक वैदिक मार्गदर्शन।"
    },
    features: {
      en: [
        "Choose any 1 of our 6 traditional services",
        "1-on-1 consultation on phone or video call",
        "Practical guidance & Vedic astrology remedies",
        "Bilingual support in Hindi or English"
      ],
      hi: [
        "हमारी 6 सेवाओं में से कोई 1 सेवा चुनें",
        "फ़ोन या वीडियो कॉल पर 1-ऑन-1 परामर्श",
        "व्यावहारिक मार्गदर्शन एवं वैदिक उपाय",
        "हिंदी या अंग्रेजी दोनों भाषाओं में सुविधा"
      ]
    },
    cta: {
      en: "Book Single Service — ₹299",
      hi: "एकल सेवा बुक करें — ₹299"
    }
  },
  {
    id: "Complete Janam Kundli Reading - ₹499",
    slug: "complete-janam-kundli",
    priceInr: 499,
    priceDisplay: "₹499",
    isPopular: true,
    needsBirthDetails: true,
    badge: {
      en: "Most Popular",
      hi: "सबसे लोकप्रिय"
    },
    title: {
      en: "Complete Janam Kundli Reading",
      hi: "संपूर्ण जन्म कुंडली पठन"
    },
    optionLabel: {
      en: "Complete Janam Kundli Reading - ₹499",
      hi: "संपूर्ण जन्म कुंडली पठन (Complete Janam Kundli Reading) - ₹499"
    },
    subtitle: {
      en: "Full Birth Chart Analysis & Life Guidance",
      hi: "संपूर्ण जन्म-कुंडली विश्लेषण एवं जीवन मार्गदर्शन"
    },
    desc: {
      en: "Personalised Janam Kundli analysis by date and time of birth—covering full birth chart analysis, planetary positions, marriage and career perspective, life guidance, and practical Vedic astrology remedies.",
      hi: "जन्म तिथि, समय और स्थान के आधार पर संपूर्ण जन्म कुंडली विश्लेषण—ग्रह स्थिति, जीवन मार्गदर्शन, विवाह व करियर दृष्टि और व्यावहारिक वैदिक उपाय।"
    },
    features: {
      en: [
        "Full Janam Kundli & birth chart analysis",
        "Planetary positions & dasha overview",
        "Life guidance across career & marriage questions",
        "Practical Vedic astrology remedies included"
      ],
      hi: [
        "संपूर्ण जन्म कुंडली एवं ग्रह-स्थिति विश्लेषण",
        "दशा और प्रमुख योगों की स्पष्ट व्याख्या",
        "करियर व विवाह संबंधी प्रश्नों पर मार्गदर्शन",
        "संतुलित और व्यावहारिक वैदिक उपाय"
      ]
    },
    cta: {
      en: "Book Kundli Reading — ₹499",
      hi: "कुंडली पठन बुक करें — ₹499"
    }
  },
  {
    id: "All-in-One Complete Consultation - ₹999",
    slug: "all-in-one",
    priceInr: 999,
    priceDisplay: "₹999",
    isPopular: false,
    needsBirthDetails: true,
    title: {
      en: "All-in-One Complete Consultation",
      hi: "ऑल-इन-वन संपूर्ण परामर्श"
    },
    optionLabel: {
      en: "All-in-One Complete Consultation - ₹999",
      hi: "ऑल-इन-वन संपूर्ण परामर्श (All-in-One) - ₹999"
    },
    subtitle: {
      en: "All 6 Existing Website Services Covered",
      hi: "वेबसाइट की सभी 6 सेवाएँ एक साथ"
    },
    desc: {
      en: "Comprehensive consultation covering Janam Kundli Analysis, Vastu Consultation, Hastrekha / Palmistry, Marriage-related Consultation, Karmakand / Puja Services, and Career Guidance together in one complete session.",
      hi: "एक ही विस्तृत सत्र में वेबसाइट की सभी 6 सेवाएँ—कुंडली विश्लेषण, वास्तु परामर्श, हस्तरेखा, विवाह संबंधी परामर्श, कर्मकांड / पूजा और करियर मार्गदर्शन।"
    },
    features: {
      en: [
        "Includes Kundali Analysis & Marriage Consultation",
        "Includes Vastu Consultation & Hastrekha / Palmistry",
        "Includes Career Guidance & Karmakand / Puja Services",
        "Complete Vedic astrology remedies & priority follow-up"
      ],
      hi: [
        "कुंडली विश्लेषण एवं विवाह संबंधी परामर्श शामिल",
        "वास्तु परामर्श एवं हस्तरेखा परामर्श शामिल",
        "करियर मार्गदर्शन एवं कर्मकांड / पूजा मार्गदर्शन शामिल",
        "संपूर्ण वैदिक उपाय एवं व्यक्तिगत फ़ॉलो-अप"
      ]
    },
    cta: {
      en: "Book All-in-One — ₹999",
      hi: "ऑल-इन-वन बुक करें — ₹999"
    }
  }
];
