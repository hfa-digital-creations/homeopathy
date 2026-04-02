import Link from "next/link";

const features = [
    {
        label: "Patient-Centric",
        icon: (
            <svg className="h-6 w-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-4a4 4 0 100-8 4 4 0 000 8zm6 0a3 3 0 100-6 3 3 0 000 6zM3 14a3 3 0 100-6 3 3 0 000 6z" />
            </svg>
        ),
    },
    {
        label: "Evidence Based",
        icon: (
            <svg className="h-6 w-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2v-4M9 21H5a2 2 0 01-2-2v-4m0 0h18" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 9v3m0 0v3m0-3h3m-3 0H9" />
            </svg>
        ),
    },
    {
        label: "Long-term Care",
        icon: (
            <svg className="h-6 w-6 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="9" strokeWidth={1.8} strokeLinecap="round" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8} d="M12 7v5l3 3" />
            </svg>
        ),
    },
];

const WhyChooseCTA = () => {
    return (
        <section className="w-full bg-[#f0ede6] px-4 py-16 md:px-8 lg:px-16">
            <div className="mx-auto max-w-3xl text-center">

                {/* Heading */}
                <h2 className="text-3xl font-extrabold text-green-800 md:text-4xl">
                    Why Choose Sai Ram Homeopathy?
                </h2>

                {/* Description */}
                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-gray-500 md:text-base">
                    Dedicated to providing evidence-based natural medicine with a professional
                    clinical focus. We ensure high-authority care for your permanent wellness journey.
                </p>

                {/* Feature Icons */}
                <div className="mt-10 flex items-start justify-center gap-10 md:gap-16">
                    {features.map((item) => (
                        <div key={item.label} className="flex flex-col items-center gap-3">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
                                {item.icon}
                            </div>
                            <span className="text-xs font-bold text-gray-800 md:text-sm">{item.label}</span>
                        </div>
                    ))}
                </div>

                {/* CTA Button */}
                <div className="mt-10">
                    <Link
                        href="#Book-appointment-cta"
                        className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-10 py-4 text-base font-bold text-white shadow-md transition-all duration-200 hover:bg-orange-600 active:scale-95"
                    >
                        Start Your Recovery
                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                    </Link>
                </div>

            </div>
        </section>
    );
};

export default WhyChooseCTA;