export const heroBannerData = {
    heading: {
        line1: "Endocrine",
        line2: "Disorders",

    },
    description:
        "Restoring hormonal harmony through safe, natural, and personalized homeopathic care. Experience a holistic approach to metabolic wellness.",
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
        src: "/images/treatments/tube.jpg",
        alt: "Advanced tube illustration",
    },
};


export const endocrineConditions = [
  {
    slug: "diabetes-mellitus-type-1",
    title: "Diabetes mellitus type 1",
    description: "Holistic sugar management support",
    icon: (
      // droplet icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3C12 3 6 9.5 6 14a6 6 0 0012 0C18 9.5 12 3 12 3z" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9.5 15a3.5 3.5 0 005 0" stroke="#2E6B3F" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    slug: "under-active-thyroid",
    title: "Under active thyroid",
    description: "Addressing Hypothyroidism naturally",
    icon: (
      // ECG heart monitor icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#2E6B3F" strokeWidth="1.8"/>
        <path d="M7 12h2l1.5-3 2 6 1.5-3H17" stroke="#2E6B3F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 17.5c0 0-1-.8-1-1.5s.45-1 1-1 1 .3 1 1-.9 1.5-1 1.5z" fill="#2E6B3F"/>
      </svg>
    ),
  },
  {
    slug: "insomnia",
    title: "Insomnia",
    description: "Restoring natural sleep patterns",
    icon: (
      // crescent moon icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M21 12.79A9 9 0 1111.21 3a7 7 0 109.79 9.79z" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    slug: "pcod",
    title: "Pcod",
    description: "Managing hormonal cystic ovaries",
    icon: (
      // female symbol icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="9" r="5" stroke="#2E6B3F" strokeWidth="1.8"/>
        <path d="M12 14v7" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M9 18h6" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    slug: "infertility-male",
    title: "Infertility male",
    description: "Constitutional reproductive care",
    icon: (
      // male symbol icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="10" cy="14" r="5" stroke="#2E6B3F" strokeWidth="1.8"/>
        <path d="M19 5l-5 5" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M15 5h4v4" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
  },
  {
    slug: "infertility-female",
    title: "Infertility female",
    description: "Supportive therapy for conception",
    icon: (
      // two people / couple icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="8" cy="6" r="2.5" stroke="#2E6B3F" strokeWidth="1.8"/>
        <circle cx="16" cy="6" r="2.5" stroke="#2E6B3F" strokeWidth="1.8"/>
        <path d="M3 20v-2a5 5 0 0110 0v2" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round"/>
        <path d="M13 20v-2a5 5 0 0110 0v2" stroke="#2E6B3F" strokeWidth="1.8" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    slug: "prostatitis",
    title: "Prostatitis",
    description: "Relief from inflammation and discomfort",
    icon: (
      // medical ID / clipboard icon
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="4" width="16" height="17" rx="2" stroke="#2E6B3F" strokeWidth="1.8"/>
        <path d="M9 4v3h6V4" stroke="#2E6B3F" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 11v4M10 13h4" stroke="#2E6B3F" strokeWidth="1.7" strokeLinecap="round"/>
      </svg>
    ),
  },
];