export interface CourseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  optionValue: string;
  optionLabel: string;
}

export interface JourneyMilestone {
  label: string;
  score: number;
  sublabel: string;
  timelineLabel: string;
}

export interface ResultItem {
  id: string;
  metric: string;
  exam: string;
  studentName: string;
  batch?: string;
  shortLabel: string;
}

export interface CenterLocation {
  id: string;
  eyebrow: string;
  name: string;
  address: string;
  mapsUrl: string;
}

export interface FacultyProfile {
  name: string;
  role: string;
  mobileRole: string;
  headlineStart: string;
  headlineEmphasis: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
}

export interface SiteContent {
  brand: {
    name: string;
    emblemSrc: string;
    emblemAlt: string;
    phoneDisplay: string;
    phoneHref: string;
    whatsappHref: string;
    instagramHandle: string;
    instagramHref: string;
    websiteDisplay: string;
    websiteHref: string;
    footerAddresses: string;
  };
  navLinks: Array<{ label: string; href: string }>;
  hero: {
    eyebrowLeft: string;
    eyebrowRight: string;
    badge: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageSrc: string;
    mobileImageSrc: string;
    imageAlt: string;
  };
  marqueeExams: string[];
  coursesSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    description: string;
    items: CourseItem[];
  };
  journey: {
    eyebrow: string;
    startValue: number;
    endValue: number;
    deltaLabel: string;
    deltaMobileLabel: string;
    description: string;
    ctaLabel: string;
    // TODO: Replace disclaimer and placeholder mock progression once a verified student case study is approved.
    footnote: string;
    imageSrc: string;
    mobileImageSrc: string;
    imageAlt: string;
    milestones: JourneyMilestone[];
  };
  faculty: FacultyProfile;
  resultsSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    description: string;
    items: ResultItem[];
  };
  locationsSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    items: CenterLocation[];
  };
  callbackSection: {
    eyebrow: string;
    headlinePrefix: string;
    headlineEmphasis: string;
    description: string;
    submitLabel: string;
    successMessage: string;
  };
}

export const SITE_CONTENT: SiteContent = {
  brand: {
    name: "Apna College",
    emblemSrc: "/images/apna-college-emblem.png",
    emblemAlt: "Apna College circular maroon and gold emblem",
    phoneDisplay: "+91 878 857 2235",
    phoneHref: "tel:+918788572235",
    whatsappHref:
      "https://wa.me/918788572235?text=Hello%20EditoLabs%2C%20we%20saw%20your%20website%20demo%20and%20we%20are%20interested%20in%20working%20with%20you.",
    instagramHandle: "@apnacollege_coachingclasses",
    instagramHref: "https://instagram.com/apnacollege_coachingclasses",
    websiteDisplay: "apnacollege.com",
    websiteHref: "https://apnacollege.com",
    footerAddresses:
      "114, Kamat Tower, near KTC Bus Stand, Patto, Panaji & Sansha Legoi Complex, Highway, above Noberts Fitness Center, next to PMC Bank, Jupiter Colony, Porvorim,\u00A0Goa.",
  },
  navLinks: [
    { label: "Courses", href: "#courses" },
    { label: "Results", href: "#results" },
    { label: "Faculty", href: "#faculty" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrowLeft: "EST. PANAJI",
    eyebrowRight: "GOA",
    badge: "Batch 2027 open",
    headlinePrefix: "Your seat is",
    headlineEmphasis: "waiting.",
    subtitle:
      "Focused classroom coaching in Goa for IIMs, banking, government exams and Class\u00A07–12.",
    primaryCta: "Explore courses",
    secondaryCta: "Call +91 878 857 2235",
    imageSrc: "/images/hero-goa.jpg",
    mobileImageSrc: "/images/hero-goa-mobile.jpg",
    imageAlt:
      "Illustration of students climbing a staircase of books from coastal Goan red-tiled homes toward a glowing campus",
  },
  marqueeExams: [
    "IPMAT Indore",
    "IIM Bangalore UG",
    "CAT 2027",
    "IBPS",
    "GSSC",
    "CBSE",
    "Goa Board",
  ],
  coursesSection: {
    eyebrow: "BATCHES OPEN",
    headlinePrefix: "Pick your",
    headlineEmphasis: "path.",
    description:
      "Small, disciplined cohorts in Panaji and Porvorim built around concept-first teaching and individual\u00A0review.",
    items: [
      {
        id: "ipmat-cat",
        number: "01",
        title: "IPMAT & CAT",
        description:
          "Quant, VARC, and personal interview readiness for IIM Indore, IIM Bangalore UG, and top\u00A0B-schools.",
        optionValue: "ipmat-cat",
        optionLabel: "IPMAT / CAT / IIM UG",
      },
      {
        id: "banking",
        number: "02",
        title: "Banking",
        description:
          "Speed-accuracy drills and mock test analysis for IBPS PO, IBPS Clerk, and SBI\u00A0examinations.",
        optionValue: "banking",
        optionLabel: "Banking Exams (IBPS)",
      },
      {
        id: "gssc",
        number: "03",
        title: "Goa Govt Jobs",
        description:
          "Focused syllabus mastery, Goan current affairs, and reasoning practice for GSSC\u00A0recruitments.",
        optionValue: "gssc",
        optionLabel: "Goa Govt Jobs (GSSC)",
      },
      {
        id: "school",
        number: "04",
        title: "Class 7–12",
        description:
          "Strong conceptual foundations in Mathematics, Science, and Commerce for CBSE and Goa\u00A0Board.",
        optionValue: "school",
        optionLabel: "Class 7–12 CBSE / Goa Board",
      },
    ],
  },
  journey: {
    eyebrow: "ONE STUDENT. ONE STRATEGY.",
    // TODO: Replace 72 -> 86 -> 99 placeholder progression with verified student score progression.
    startValue: 72,
    endValue: 99,
    deltaLabel: "+27 points",
    deltaMobileLabel: "+27",
    description:
      "Concept-first teaching. Every question understood, not\u00A0memorized.",
    ctaLabel: "See cohort results",
    // TODO: Update footnote once real verified student details are added.
    footnote: "Representative score progression — student details on\u00A0request.",
    imageSrc: "/images/journey-books.jpg",
    mobileImageSrc: "/images/journey-books-mobile.jpg",
    imageAlt: "Student walking up a staircase of books toward warm golden light",
    milestones: [
      // TODO: Replace placeholder milestone scores with verified mock-to-final progression.
      { label: "Mock 1", score: 72, sublabel: "Mock 1", timelineLabel: "Month 1" },
      { label: "Mock 5", score: 86, sublabel: "Mock 5", timelineLabel: "Month 3" },
      { label: "Final", score: 99, sublabel: "Percentile", timelineLabel: "Exam day" },
    ],
  },
  faculty: {
    // TODO: Replace placeholder mentor name and credentials with verified faculty profile.
    name: "Raghav Kulkarni",
    // TODO: Add verified credentials, exam history, and years of experience when ready.
    role: "Lead Mentor & Career Counsellor • Panaji & Porvorim\u00A0Centers",
    // TODO: Add verified mobile credentials when ready.
    mobileRole: "Lead Mentor & Career Counsellor • Panaji &\u00A0Porvorim",
    headlineStart: "Taught by someone who has been",
    headlineEmphasis: "there.",
    bio: "No rotating visiting lecturers or pre-recorded video halls. You learn directly from mentors who have cleared the exams themselves, understand regional cut-off nuances, and guide students through one-on-one career counselling and every mock\u00A0review.",
    imageSrc: "/images/faculty-raghav.jpg",
    imageAlt: "Raghav Kulkarni in a maroon blazer inside an Apna College classroom",
  },
  resultsSection: {
    eyebrow: "RESULTS WALL",
    headlinePrefix: "Quiet",
    headlineEmphasis: "proof.",
    description:
      "Sample cohort milestones across IIM entrances, banking, GSSC, and board\u00A0examinations.",
    items: [
      // TODO: Replace placeholder student name, percentile, exam, and batch with real student result #1.
      {
        id: "res-1",
        metric: "99.14%ile",
        exam: "IPMAT INDORE",
        studentName: "Aarav Naik",
        batch: "Panaji Batch",
        shortLabel: "Aarav • IPMAT • Panaji",
      },
      // TODO: Replace placeholder student name, percentile, exam, and batch with real student result #2.
      {
        id: "res-2",
        metric: "98.60%ile",
        exam: "CAT QUANT & DI",
        studentName: "Tanvi Prabhu",
        batch: "Porvorim Batch",
        shortLabel: "Tanvi • CAT • Porvorim",
      },
      // TODO: Replace placeholder student name, selection, exam, and batch with real student result #3.
      {
        id: "res-3",
        metric: "IBPS PO",
        exam: "FINAL SELECTION",
        studentName: "Rohan Dessai",
        batch: "Panaji Batch",
        shortLabel: "Rohan • Bank • Panaji",
      },
      // TODO: Replace placeholder student name, rank, exam, and batch with real student result #4.
      {
        id: "res-4",
        metric: "Rank 04",
        exam: "GSSC MERIT LIST",
        studentName: "Sana Shaikh",
        batch: "Panaji Batch",
        shortLabel: "Sana • GSSC • Panaji",
      },
      // TODO: Replace placeholder student name, percentile, exam, and batch with real student result #5.
      {
        id: "res-5",
        metric: "97.80%ile",
        exam: "IIM BANGALORE UG",
        studentName: "Kabir Sawant",
        batch: "Porvorim Batch",
        shortLabel: "Kabir • IIM UG • Porvorim",
      },
      // TODO: Replace placeholder student name, score, exam, and batch with real student result #6.
      {
        id: "res-6",
        metric: "96.4%",
        exam: "CLASS 12 CBSE",
        studentName: "Meera Shirodkar",
        batch: "Panaji Batch",
        shortLabel: "Meera • CBSE • Panaji",
      },
    ],
  },
  locationsSection: {
    eyebrow: "VISIT US",
    headlinePrefix: "Two",
    headlineEmphasis: "centers",
    items: [
      {
        id: "patto",
        eyebrow: "HEADQUARTERS",
        name: "Patto, Panaji",
        address: "114, Kamat Tower, near KTC Bus Stand,\u00A0Panaji",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=114+Kamat+Tower+near+KTC+Bus+Stand+Patto+Panaji+Goa",
      },
      {
        id: "porvorim",
        eyebrow: "NORTH GOA",
        name: "Porvorim",
        address:
          "Sansha Legoi Complex, Highway, above Noberts Fitness Center, next to PMC Bank, Jupiter Colony,\u00A0Porvorim",
        mapsUrl:
          "https://www.google.com/maps/search/?api=1&query=Sansha+Legoi+Complex+Jupiter+Colony+Porvorim+Goa",
      },
    ],
  },
  callbackSection: {
    eyebrow: "BOOK A FREE DEMO",
    headlinePrefix: "Start where you",
    headlineEmphasis: "are.",
    description:
      "Leave your details for a 15-minute diagnostic conversation with our Panaji counseling\u00A0desk.",
    submitLabel: "Request a callback",
    successMessage:
      "Demo request noted. Since this preview has no backend yet, please call +91 878 857 2235 or tap WhatsApp to confirm your\u00A0slot.",
  },
};

// Dev-only stress-test fixtures for break-ui validation (never active in production builds)
export const WORST_CASE_CONTENT: SiteContent = {
  ...SITE_CONTENT,
  faculty: {
    ...SITE_CONTENT.faculty,
    name: "Dr. Chandrakant Vishwanathrao Deshpande-Sardessai",
    role: "Lead Quantitative Aptitude, Verbal Ability & Interview Strategy Mentor • Panaji & Porvorim",
    mobileRole:
      "Lead Quantitative Aptitude, Verbal Ability & Interview Strategy Mentor • Panaji & Porvorim",
  },
  resultsSection: {
    ...SITE_CONTENT.resultsSection,
    items: [
      {
        id: "worst-1",
        metric: "99.987%ile",
        exam: "IIM INDORE INTEGRATED PROGRAMME IN MANAGEMENT (IPMAT)",
        studentName: "Aishwarya-Lakshmi Prabhugaonkar-Naik",
        batch: "Patto Panaji Evening Weekend Cohort",
        shortLabel: "Aishwarya-Lakshmi • IPMAT • Panaji",
      },
      {
        id: "worst-2",
        metric: "100%",
        exam: "CLASS 12 CBSE",
        studentName: "Jo",
        batch: undefined,
        shortLabel: "Jo • CBSE",
      },
      {
        id: "worst-3",
        metric: "AIR 1,284",
        exam: "IBPS PROBATIONARY OFFICER FINAL MERIT",
        studentName: "Venkatasubramanian-Krishnamurthy",
        batch: "Porvorim",
        shortLabel: "Venkatasubramanian • IBPS PO",
      },
    ],
  },
};

export const EMPTY_RESULTS_CONTENT: SiteContent = {
  ...SITE_CONTENT,
  resultsSection: {
    ...SITE_CONTENT.resultsSection,
    items: [],
  },
};
