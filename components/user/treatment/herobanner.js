import Image from "next/image";

const TreatmentBanner = () => {
  return (
    <section className="relative h-[30rem] w-full overflow-hidden bg-green-700">
      {/* Background image - right side */}
      <div className="absolute inset-y-0 right-0 w-1/2">
        <Image
          src="/images/treatment-banner.png"
          alt="Homeopathic remedies"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Left fade overlay to blend image into green bg */}
        <div className="absolute inset-0 bg-gradient-to-r from-green-700 via-green-700/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-start justify-center px-8 py-12 md:px-32 md:py-16 lg:max-w-[60%]">
        {/* Heading */}
        <h1 className="text-4xl font-extrabold leading-tight text-white md:text-5xl">
          Advanced Homeopathic
          <br />
          <span className="text-green-300">Clinical Solutions</span>
        </h1>

        {/* Description */}
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 md:text-base">
          Experience holistic healing with our high-authority, structured clinical
          approach for long-term wellness. We treat the individual, not just the symptoms.
        </p>

        {/* Badges */}
        <div className="mt-7 flex flex-wrap gap-3">
          <div className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">
            <svg className="h-4 w-4 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
            ISO Certified Clinic
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm">
            <svg className="h-4 w-4 text-green-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            100% Natural Remedy
          </div>
        </div>
      </div>
    </section>
  );
};

export default TreatmentBanner;