import Image from "next/image";
import Link from "next/link";

const ServicesBanner = () => {
  return (
    <section className="relative h-[30rem] w-full overflow-hidden bg-green-700">
      {/* Background image - right side */}
      <div className="absolute inset-y-0 right-0 w-2/3">
        <Image
          src="/images/services-banner.png"
          alt="Sai Ram Homeopathy Clinic"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Left fade overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-700 via-green-700/70 to-green-700/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-start justify-center px-8 py-12 md:px-32 md:py-16 lg:max-w-[60%]">
        {/* Heading */}
        <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl lg:text-6xl">
          Services &amp; <span className="text-green-300">Care</span>
        </h1>

        {/* Description */}
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 md:text-base">
          Experience holistic healing and personalized homeopathic care tailored to your unique
          health needs at Sai Ram Homeopathy Clinic. We combine traditional wisdom with modern
          diagnostics for your total well-being.
        </p>

        {/* CTA Buttons */}
        <div className="mt-8 flex flex-wrap gap-4">
          <a
            href="#services"
            className="flex items-center gap-2 rounded-full bg-orange-500 px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-orange-600 active:scale-95"
          >
            View Our Services
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
            </svg>
          </a>

          <Link
            href="#Book-appointment-cta"
            className="flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-green-800 shadow-md transition-all duration-200 hover:bg-gray-100 active:scale-95"
          >
            Make an Appointment
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ServicesBanner;