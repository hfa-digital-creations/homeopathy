import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";

const Footer = () => {

  const quickLinks = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Blogs", href: "/blogs" },
    { label: "Gallery", href: "/gallery" },
    { label: "Contact Us", href: "/contact" },
  ];

  const treatments = [
    { label: "Orthopaedic Treatment", href: "/treatments/orthopaedic-treatment" },
    { label: "Endocrine Disorders", href: "/treatments/endocrine-disorders" },
    { label: "Respiratory Treatment", href: "/treatments/respiratory-treatment" },
    { label: "Gastro Treatment", href: "/treatments/gastro-treatment" },
    { label: "Skin Conditions Treated", href: "/treatments/skin-conditions-treated" },
    { label: "Hair Conditions Treated", href: "/treatments/hair-conditions-treated" },
    { label: "Conditions Treated", href: "/treatments/conditions-treated" },
  ];

  const services = [
    { label: "Homeopathic Treatment", href: "/services/homeopathic-treatment" },
    { label: "Immunity & Prevention Care", href: "/services/immunity-prevention-care" },
    { label: "Diagnostic Support", href: "/services/diagnostic-support" },
    { label: "Supportive & Rejuvenation Therapies", href: "/services/supportive-rejuvenation-therapies" },
    { label: "Holistic Counselling", href: "/services/holistic-counselling" },
    { label: "Community & Public Health Services", href: "/services/community-public-health-services" },
  ];

  const socialLinks = [
    { icon: Instagram, href: "https://www.instagram.com/dr_anbarasi_homeo?igsh=anhpeGdxM3p5eDdz", label: "Instagram" },
    { icon: Youtube, href: "https://youtube.com/@doctoranbarasi?si=jvTYP6XWvWHTbSDB", label: "Youtube" },
  ];

  return (
    <footer className="bg-green-900 text-white">

      {/* ── Main grid ── */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-5">

          {/* ── Brand column (spans 2 on lg) ── */}
          <div className="flex flex-col gap-5 lg:col-span-2">

            {/* Logos */}
            <div className="inline-flex w-fit items-center gap-2 rounded-xl bg-white p-3">
              <Image
                src="/images/logo.png"
                alt="Sai Ram Homeo Clinic"
                width={90} height={38}
                className="object-contain"
              />
              <div className="h-8 w-px bg-amber-500" />
              <Image
                src="/images/ayush-logo.png"
                alt="Ayush Wellness Center"
                width={80} height={38}
                className="object-contain"
              />
            </div>

            <p className="max-w-xs text-sm leading-relaxed text-green-100">
              Dedicated to restoring health naturally. Sai Ram Homeopathy Clinic
              offers world-class holistic treatment for chronic and acute diseases.
            </p>

            {/* Contact details */}
            <ul className="flex flex-col gap-3 text-sm text-green-200">
              <li className="flex items-start gap-2">
                {/* Map pin */}
                <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>
                  No.89, 5/78, Ground Floor, Plot-1, Near ANS Dhivyam Jewellery,
                  Swarnapuri Annex, Omalur Main Road, Salem – 636 004
                </span>
              </li>
              <li className="flex items-center gap-2">
                {/* WhatsApp Icon */}
                <svg
                  className="h-4 w-4 flex-shrink-0 text-green-500"
                  viewBox="0 0 32 32"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M16.04 2C8.83 2 3 7.82 3 15.02c0 2.65.77 5.13 2.1 7.22L3 30l7.97-2.09a13 13 0 005.07 1.01h.01c7.21 0 13.04-5.82 13.04-13.02C29.09 7.82 23.26 2 16.04 2zm0 23.7c-1.97 0-3.9-.53-5.59-1.53l-.4-.24-4.73 1.24 1.26-4.61-.26-.42a10.77 10.77 0 01-1.64-5.68c0-5.97 4.86-10.82 10.85-10.82 2.9 0 5.62 1.12 7.66 3.16a10.77 10.77 0 013.19 7.66c-.01 5.97-4.87 10.82-10.84 10.82zm5.95-8.07c-.33-.17-1.96-.97-2.27-1.08-.31-.11-.54-.17-.77.17-.23.33-.88 1.08-1.08 1.3-.2.22-.4.25-.74.08-.33-.17-1.41-.52-2.68-1.66-.99-.88-1.66-1.97-1.86-2.3-.19-.33-.02-.51.15-.68.15-.15.33-.4.5-.6.17-.2.22-.34.33-.57.11-.23.06-.43-.03-.6-.08-.17-.77-1.86-1.05-2.55-.27-.65-.54-.56-.74-.57h-.63c-.23 0-.6.08-.92.43-.31.34-1.21 1.18-1.21 2.88s1.24 3.34 1.41 3.57c.17.23 2.43 3.71 5.9 5.2.83.36 1.47.58 1.97.74.83.27 1.59.23 2.19.14.67-.1 1.96-.8 2.24-1.57.28-.77.28-1.43.19-1.57-.08-.14-.31-.23-.65-.4z" />
                </svg>
                <a className="transition-colors hover:text-white">
                  +91 93638 59005
                </a>
              </li>
              <li className="flex items-center gap-2">
                {/* Phone */}
                <svg className="h-4 w-4 flex-shrink-0 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a className="transition-colors hover:text-white">
                  +91 99405 39069
                </a>
              </li>
              <li className="flex items-center gap-2">
                {/* Mail */}
                <svg className="h-4 w-4 flex-shrink-0 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:sairamhomeoclinic@gmail.com" className="transition-colors hover:text-white">
                  sairamhomeoclinic@gmail.com
                </a>
              </li>
            </ul>

            {/* Social icons */}
            <div className="flex gap-3">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-green-700 transition hover:bg-green-500"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* ── Quick Links ── */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-green-300">
              Quick Links
            </h3>
            <ul className="flex flex-col gap-2.5">
              {quickLinks.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-sm text-green-200 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Treatments ── */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-green-300">
              Treatments
            </h3>
            <ul className="flex flex-col gap-2.5">
              {treatments.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-sm text-green-200 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Services ── */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-green-300">
              Services & Care
            </h3>
            <ul className="flex list-none flex-col gap-2.5">
              {services.map(({ label, href }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="flex items-center gap-2 text-sm text-green-200 transition-colors hover:text-white"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-green-800">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-5 sm:flex-row sm:px-6">
          <p className="text-sm text-green-400">
            © {new Date().getFullYear()} Sai Ram Homeopathy Clinic. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="text-sm text-green-400 transition-colors hover:text-white">Privacy Policy</Link>
            <Link href="/terms-of-service" className="text-sm text-green-400 transition-colors hover:text-white">Terms of Service</Link>
          </div>
        </div>
      </div>

    </footer>
  );
};

export default Footer;