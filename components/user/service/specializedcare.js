import Link from "next/link";
import { specializedservices } from "@/data/specializedcare";


const SpecializedCare = () => {
  return (
    <section id="services" className="w-full bg-gray-50 px-4 py-16 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
            Our Specialized Care
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-gray-500 md:text-base">
            We provide comprehensive homeopathic care using high-potency remedies and
            evidence-based protocols tailored to your unique biology.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specializedservices.map((item) => (
            <div
              key={item.slug}
              className="flex flex-col rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-shadow duration-200 hover:shadow-md"
            >
              {/* Icon */}
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-50">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-base font-extrabold text-gray-900 md:text-lg">
                {item.title}
              </h3>

              {/* Description */}
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500">
                {item.description}
              </p>

              {/* Learn More */}
              <Link
                href={`/services/${item.slug}`}
                className="mt-6 flex items-center gap-1.5 text-sm font-bold text-green-700 transition-colors hover:text-green-800"
              >
                Learn More
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SpecializedCare;