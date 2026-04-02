

// ─── Hero Banner ───────────────────────────────────────────
export const heroBannerData = {
    heading: {
        line1: "Holistic",
        line2: "Counselling",
    },
    description:
        "Experience a comprehensive approach to mental well-being where we address the root causes of distress through personalized homeopathic care and expert guidance.",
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
        src: "/images/services/holisitc.jpg",
        alt: "Holistic counselling wellness",
    },
};

// ─── Services ──────────────────────────────────────────────
export const counsellingServices = [
    {
        slug: "integrative-approach",
        title: "Integrative approach",
        description:
            "Combining traditional wisdom with modern psychological insights.",
        icon: (
            // circle check icon
            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.5559 12.222L11.0003 14.6664L15.8891 9.77762M23.2224 12.222C23.2224 18.293 18.2935 23.2219 12.2225 23.2219C6.15153 23.2219 1.22266 18.293 1.22266 12.222C1.22266 6.15104 6.15153 1.22217 12.2225 1.22217C18.2935 1.22217 23.2224 6.15104 23.2224 12.222Z" stroke="#2E6B3F" stroke-width="2.44441" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        ),
    },
    {
        slug: "stress-management",
        title: "Stress management",
        description:
            "Effective techniques to reduce daily stressors and improve resilience.",
        icon: (
            // clock icon
            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.2225 7.33321V12.222L15.8891 15.8887M23.2224 12.222C23.2224 18.293 18.2935 23.2219 12.2225 23.2219C6.15153 23.2219 1.22266 18.293 1.22266 12.222C1.22266 6.15104 6.15153 1.22217 12.2225 1.22217C18.2935 1.22217 23.2224 6.15104 23.2224 12.222Z" stroke="#2E6B3F" stroke-width="2.44441" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        ),
    },
    {
        slug: "diet-lifestyle-counselling",
        title: "Diet and lifestyle Counselling",
        description:
            "Nutrition and habit adjustments tailored to your mental health needs.",
        icon: (
            // scales / balance icon
            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.22266 4.88879L4.88928 6.111M4.88928 6.111L1.22266 17.1109C3.39599 18.7403 6.38379 18.7403 8.55712 17.1109L4.88928 6.111ZM4.88928 6.111L12.2225 3.66658M12.2225 3.66658L19.5558 6.111M12.2225 3.66658V1.22217M12.2225 3.66658V23.2219M19.5558 6.111L23.2224 4.88879M19.5558 6.111L15.8891 17.1109C18.0625 18.7403 21.0503 18.7403 23.2236 17.1109L19.5558 6.111ZM12.2225 23.2219H8.5559M12.2225 23.2219H15.8891" stroke="#2E6B3F" stroke-width="2.44441" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        ),
    },
    {
        slug: "counselling-autistic-spectral-disease",
        title: "Counselling for Autistic spectral disease",
        description:
            "Specialized support strategies for neurodivergent individuals.",
        icon: (
            // heart outline icon
            <svg width="25" height="22" viewBox="0 0 25 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2.83357 2.83308C1.80212 3.86452 1.22266 5.26346 1.22266 6.72215C1.22266 8.18083 1.80212 9.57977 2.83357 10.6112L12.2226 20.0002L21.6116 10.6112C23.758 8.46478 23.758 4.97952 21.6116 2.83308C19.4651 0.686652 15.9799 0.686652 13.8334 2.83308L12.2226 4.44395L10.6117 2.83308C9.58026 1.80163 8.18132 1.22217 6.72264 1.22217C5.26395 1.22217 3.86501 1.80163 2.83357 2.83308Z" stroke="#2E6B3F" stroke-width="2.44441" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
        ),
    },
    {
        slug: "ocd-support",
        title: "OCD Support",
        description: "Therapeutic interventions for obsessive-compulsive patterns.",
        icon: (
            // lightning bolt icon
            <svg width="22" height="25" viewBox="0 0 22 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.2225 9.77762V1.22217L1.22266 14.6664H9.77811V23.2219L20.778 9.77762H12.2225Z" stroke="#2E6B3F" stroke-width="2.44441" stroke-linecap="round" stroke-linejoin="round" />
            </svg>


        ),
    },
    {
        slug: "schizophrenia",
        title: "Schizophrenia",
        description: "Supportive management for complex mental health conditions.",
        icon: (
            // flask / science icon
            <svg width="25" height="22" viewBox="0 0 25 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.518 15.1896C21.1768 14.8483 20.7422 14.6157 20.2689 14.521L17.3515 13.938C15.7525 13.6182 14.0924 13.8406 12.6338 14.5699L12.2452 14.763C10.7866 15.4923 9.12652 15.7147 7.52744 15.3949L5.16735 14.9231C4.36609 14.763 3.53783 15.0139 2.96005 15.5917M21.518 15.1896L16.8223 10.4938C16.3639 10.0355 16.1062 9.41388 16.1061 8.76563V2.44438L17.3283 1.22217H7.55066L8.77286 2.44438V8.76563C8.77273 9.41388 8.5151 10.0355 8.05665 10.4938L1.94561 16.6049C0.405633 18.1449 1.49584 20.7775 3.67382 20.7775H21.2039C23.3819 20.7775 24.4733 18.1449 22.9334 16.6049L21.518 15.1896Z" stroke="#2E6B3F" stroke-width="2.44441" stroke-linecap="round" stroke-linejoin="round" />
            </svg>

        ),
    },
];