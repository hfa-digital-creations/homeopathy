
// ─── Hero Banner ───────────────────────────────────────────
export const heroBannerData = {
    heading: {
        line1: "Homeopathic",
        line2: "Treatment",
    },
    description:
        "Experience premium, authority-driven medical care tailored to your unique health needs. We combine traditional wisdom with modern clinical excellence.",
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
        src: "/images/services/homeopathic-clinic.jpg", // Replace with actual image
        alt: "Homeopathic treatment clinic room",
    },
};

// ─── Conditions ────────────────────────────────────────────
export const homeopathicConditions = [
    {
        slug: "constitutional-care",
        title: "Constitutional Care",
        description:
            "Holistic long-term health strategies focusing on your unique body constitution.",
        icon: (
            // pill / capsule icon
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.5 20.5L20.5 10.5C20.9673 10.0421 21.3391 9.49606 21.5941 8.89352C21.849 8.29099 21.982 7.64389 21.9853 6.98965C21.9886 6.33541 21.8622 5.687 21.6133 5.08192C21.3645 4.47684 20.9982 3.92709 20.5355 3.46447C20.0729 3.00184 19.5232 2.63552 18.9181 2.38668C18.313 2.13783 17.6646 2.01141 17.0104 2.01471C16.3561 2.01802 15.709 2.15098 15.1065 2.40593C14.5039 2.66087 13.9579 3.03273 13.5 3.5L3.5 13.5C3.03273 13.9579 2.66087 14.5039 2.40593 15.1065C2.15098 15.709 2.01802 16.3561 2.01471 17.0104C2.01141 17.6646 2.13783 18.313 2.38668 18.9181C2.63552 19.5232 3.00184 20.0729 3.46447 20.5355C3.92709 20.9982 4.47684 21.3645 5.08192 21.6133C5.687 21.8622 6.33541 21.9886 6.98965 21.9853C7.64389 21.982 8.29099 21.849 8.89352 21.5941C9.49606 21.3391 10.0421 20.9673 10.5 20.5Z" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M8.5 8.5L15.5 15.5" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        ),
    },
    {
        slug: "acute-treatment",
        title: "Acute Treatment",
        description:
            "Rapid relief for sudden onset illnesses with safe, side-effect free remedies.",
        icon: (
            // heart with pulse icon
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M19 14C20.49 12.54 22 10.79 22 8.5C22 7.04131 21.4205 5.64236 20.3891 4.61091C19.3576 3.57946 17.9587 3 16.5 3C14.74 3 13.5 3.5 12 5C10.5 3.5 9.26 3 7.5 3C6.04131 3 4.64236 3.57946 3.61091 4.61091C2.57946 5.64236 2 7.04131 2 8.5C2 10.8 3.5 12.55 5 14L12 21L19 14Z" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M3.21973 12H9.49973L9.99973 11L11.9997 15.5L13.9997 8.5L15.4997 12H20.7697" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        ),
    },
    {
        slug: "chronic-management",
        title: "Chronic Management",
        description:
            "Specialized deep-acting protocols for persistent health challenges.",
        icon: (
            // person with arrows / therapy icon
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 16L11.5 17.5" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M14 8L12.5 6.5" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M15.0004 2C13.2024 3.998 12.4824 5.995 12.1934 7.993" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M16.5 10.5L17.5 11.5" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M17.0004 6.00038L14.1094 3.10938" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M2 15C8.667 9 15.333 15 22 9" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M20 9L20.891 9.891" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M3.10938 14.1094L4.00038 15.0004" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M6.5 12.5L7.5 13.5" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M7 18L9.891 20.891" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M9 21.9998C10.798 20.0018 11.518 18.0048 11.807 16.0068" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        ),
    },
    {
        slug: "pediatric-care",
        title: "Pediatric Care",
        description:
            "Gentle care for children using non-invasive natural treatment paths.",
        icon: (
            // two people / parent-child icon
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M22 20.9999V18.9999C21.9993 18.1136 21.7044 17.2527 21.1614 16.5522C20.6184 15.8517 19.8581 15.3515 19 15.1299" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M16 3.12988C16.8604 3.35018 17.623 3.85058 18.1676 4.55219C18.7122 5.2538 19.0078 6.11671 19.0078 7.00488C19.0078 7.89305 18.7122 8.75596 18.1676 9.45757C17.623 10.1592 16.8604 10.6596 16 10.8799" stroke="#2E6B3F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        ),
    },
];