

// ─── Hero Banner ───────────────────────────────────────────
export const heroBannerData = {
  heading: {
    line1: "Diagnostic",
    line2: "Support",
  },
  description:
    "Precision in diagnosis is the foundation of effective homeopathic healing. We provide comprehensive clinical assessments for personalized care.",
  badges: [
    {
      id: 1,
      icon: "certified",
      label: "ISO Certified Clinic",
    },
    {
      id: 2,
      icon: "shield",
      label: "100% Natural Remedy",
    },
  ],
  image: {
    src: "/images/services/diagnostic-support.jpg",
    alt: "Diagnostic support microscope",
  },
};

// ─── Services ──────────────────────────────────────────────
export const diagnosticServices = [
  {
    slug: "clinical-examination",
    title: "Clinical examination",
    description:
      "Strengthening the body's vital force to resist infections naturally.",
    icon: (
      // medical briefcase / kit icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="7" width="18" height="14" rx="2" stroke="#2E6B3F" strokeWidth="1.8" />
        <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2" stroke="#2E6B3F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 11v4M10 13h4" stroke="#2E6B3F" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    slug: "advising-lab-investigations",
    title: "Advising lab investigations when needed",
    description: "Scientific approach to validating clinical findings.",
    icon: (
      // test tube / flask icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M9 3h6" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M10 3v7L6 17a3 3 0 005.2 3h1.6A3 3 0 0018 17l-4-7V3" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M7.5 15h9" stroke="#2E6B3F" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    slug: "interpreting-reports-homeopathic-prescription",
    title: "Interpreting reports in relation to homeopathic prescription",
    description: "Mapping medical data to specific homeopathic remedies.",
    icon: (
      // document / report icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 3H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V9l-6-6z" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 3v6h6" stroke="#2E6B3F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 13h6M9 17h4" stroke="#2E6B3F" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
];