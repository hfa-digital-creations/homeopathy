import { Microscope, ShieldCheck, FileText, Sparkles, Brain, Users } from "lucide-react";


export const specializedservices = [
  {
    slug: "homeopathic-treatment",
    icon: <Microscope className="h-6 w-6 text-green-700" />,
    title: "Homeopathic Treatment",
    description:
      "Individualized remedies for acute and chronic diseases, including pediatric, geriatric, women's, and preventive healthcare.",
  },
  {
    slug: "immunity-prevention-care",
    icon: <ShieldCheck className="h-6 w-6 text-green-700" />,
    title: "Immunity & Prevention Care",
    description:
      "Immunity boosting, seasonal disease prevention programs, lifestyle modification guidance, and epidemic management through genus epidemicus.",
  },
  {
    slug: "diagnostic-support",
    icon: <FileText className="h-6 w-6 text-green-700" />,
    title: "Diagnostic Support",
    description:
      "Clinical examination, guidance for necessary lab investigations, and interpreting reports to support accurate homeopathic prescriptions.",
  },
  {
    slug: "supportive-rejuvenation-therapies",
    icon: <Sparkles className="h-6 w-6 text-green-700" />,
    title: "Supportive & Rejuvenation Therapies",
    description:
      "Shirodhara, Kizhi, Udvartana, Pizhichil, Katibasti, detox therapies, reflexology, and Gengi therapy for holistic rejuvenation.",
  },
  {
    slug: "holistic-counselling",
    icon: <Brain className="h-6 w-6 text-green-700" />,
    title: "Holistic Counselling",
    description:
      "Integrative counselling for stress management, diet and lifestyle guidance, autism spectrum, OCD, and schizophrenia support.",
  },
  {
    slug: "community-public-health",
    icon: <Users className="h-6 w-6 text-green-700" />,
    title: "Community & Public Health Services",
    description:
      "Free rural medical camps, health awareness programs, and school health checkups promoting community well-being.",
  },
];