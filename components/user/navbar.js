import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

/* ───────── Treatments dropdown ───────── */
const treatmentLinks = [
  { label: "Orthopaedic Treatment", href: "/treatments/orthopaedic-treatment" },
  { label: "Endocrine Disorders", href: "/treatments/endocrine-disorders" },
  { label: "Respiratory Treatment", href: "/treatments/respiratory-treatment" },
  { label: "Gastro Treatment", href: "/treatments/gastro-treatment" },
  { label: "Skin Conditions Treated", href: "/treatments/skin-conditions-treated" },
  { label: "Hair Conditions Treated", href: "/treatments/hair-conditions-treated" },
  { label: "Infertility", href: "/treatments/infertility-treatment" },
];

/* ───────── Services dropdown ───────── */
const serviceLinks = [
  { label: "Homeopathic Treatment", href: "/services/homeopathic-treatment" },
  { label: "Immunity & Prevention Care", href: "/services/immunity-prevention-care" },
  { label: "Diagnostic Support", href: "/services/diagnostic-support" },
  { label: "Supportive & Rejuvenation Therapies", href: "/services/supportive-rejuvenation-therapies" },
  { label: "Holistic Counselling", href: "/services/holistic-counselling" },
  { label: "Community & Public Health Services", href: "/services/community-public-health" },
];

/* ───────── Icons ───────── */
const ChevronDown = ({ open }) => (
  <svg
    className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2.5}
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
  </svg>
);

const PhoneIcon = () => (
  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round"
      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
    />
  </svg>
);

/* ───────── Navbar ───────── */
const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);
  const [treatmentOpen, setTreatmentOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);

  const [mobileTreatOpen, setMobileTreatOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);

  const [scrolled, setScrolled] = useState(false);

  const treatRef = useRef(null);
  const serviceRef = useRef(null);

  /* Scroll shadow */
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Close dropdown when clicking outside */
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (treatRef.current && !treatRef.current.contains(e.target))
        setTreatmentOpen(false);

      if (serviceRef.current && !serviceRef.current.contains(e.target))
        setServiceOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 bg-white ${scrolled ? "shadow-md" : "shadow-sm"}`}>
        <div className="mx-auto max-w-7xl px-4">
          <div className="flex h-20 items-center justify-between">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <Image src="/images/logo.png" alt="Clinic" width={140} height={50} />
              <div className="h-10 w-px bg-amber-600" />
              <Image src="/images/ayush-logo.png" alt="Ayush" width={120} height={50} />
            </Link>

            {/* Desktop Menu */}
            <div className="hidden items-center gap-6 xl:flex">

              <Link href="/" className="text-sm font-medium text-gray-700 hover:text-green-700">
                Home
              </Link>

              {/* Treatments */}
              <div ref={treatRef} className="relative flex items-center gap-1">

                <Link
                  href="/treatments"
                  className="text-sm font-medium text-gray-700 hover:text-green-700"
                >
                  Treatments
                </Link>

                <button onClick={() => setTreatmentOpen(!treatmentOpen)}>
                  <ChevronDown open={treatmentOpen} />
                </button>

                {treatmentOpen && (
                  <div className="absolute top-full mt-3 w-72 rounded-xl border bg-white shadow-xl">
                    {treatmentLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2 text-sm hover:bg-green-50"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Services */}
              <div ref={serviceRef} className="relative flex items-center gap-1">

                <Link
                  href="/services"
                  className="text-sm font-medium text-gray-700 hover:text-green-700"
                >
                  Services & Care
                </Link>

                <button onClick={() => setServiceOpen(!serviceOpen)}>
                  <ChevronDown open={serviceOpen} />
                </button>

                {serviceOpen && (
                  <div className="absolute top-full mt-3 w-72 rounded-xl border bg-white shadow-xl">
                    {serviceLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block px-4 py-2 text-sm hover:bg-green-50"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/blogs" className="text-sm font-medium text-gray-700 hover:text-green-700">
                Blogs
              </Link>

              <Link href="/gallery" className="text-sm font-medium text-gray-700 hover:text-green-700">
                Gallery
              </Link>

              <Link href="/about" className="text-sm font-medium text-gray-700 hover:text-green-700">
                About Us
              </Link>

              <Link href="/contact" className="text-sm font-medium text-gray-700 hover:text-green-700">
                Contact
              </Link>

              <a
                href="tel:+919363859005"
                className="flex items-center gap-2 rounded-full bg-green-800 px-5 py-2.5 text-white hover:bg-green-700"
              >
                <PhoneIcon />
                +91 93638 59005
              </a>

            </div>

            {/* Hamburger */}
            <button
              className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-700 hover:bg-gray-100 xl:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              ☰
            </button>

          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed left-0 right-0 top-20 z-40 bg-white xl:hidden">

          <div className="flex flex-col px-4 py-4">

            <Link href="/" className="py-3 text-gray-700" onClick={closeMenu}>
              Home
            </Link>

            {/* Treatments */}
            <button
              onClick={() => setMobileTreatOpen(!mobileTreatOpen)}
              className="flex items-center justify-between py-3 text-gray-700"
            >
              Treatments
              <ChevronDown open={mobileTreatOpen} />
            </button>

            {mobileTreatOpen &&
              treatmentLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-2 pl-4 text-sm text-gray-600"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}

            {/* Services */}
            <button
              onClick={() => setMobileServiceOpen(!mobileServiceOpen)}
              className="flex items-center justify-between py-3 text-gray-700"
            >
              Services & Care
              <ChevronDown open={mobileServiceOpen} />
            </button>

            {mobileServiceOpen &&
              serviceLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="py-2 pl-4 text-sm text-gray-600"
                  onClick={closeMenu}
                >
                  {item.label}
                </Link>
              ))}

            <Link href="/blogs" className="py-3 text-gray-700" onClick={closeMenu}>
              Blogs
            </Link>

            <Link href="/gallery" className="py-3 text-gray-700" onClick={closeMenu}>
              Gallery
            </Link>

            <Link href="/about" className="py-3 text-gray-700" onClick={closeMenu}>
              About Us
            </Link>

            <Link href="/contact" className="py-3 text-gray-700" onClick={closeMenu}>
              Contact
            </Link>

            <a
              href="tel:+919363859005"
              className="mt-3 flex items-center justify-center gap-2 rounded-full bg-green-800 px-5 py-3 text-white"
            >
              <PhoneIcon />
              +91 93638 59005
            </a>

          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;