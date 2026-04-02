/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { treatments } from "@/data/treatmentlistdata";

const TreatmentsList = () => {
    return (
        <section className="w-full bg-gray-50 px-4 py-14 md:px-8 lg:px-16">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10">
                    <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
                        Our Specialized Treatments
                    </h2>
                    <div className="mt-2 h-1 w-12 rounded-full bg-orange-500" />
                    <p className="mt-4 max-w-xl text-sm text-gray-500 md:text-base">
                        Our clinic provides evidence-based natural medicine with a professional clinical focus.
                        Each treatment plan is customized to the patient&apos;s unique physiological and emotional profile.
                    </p>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {treatments.map((item) => (
                        <div
                            key={item.slug}
                            className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow duration-200 hover:shadow-md"
                        >
                            {/* Image */}
                            <div className="relative h-[15rem] w-full flex-shrink-0 overflow-hidden bg-gray-100">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-full w-full scale-100 object-cover"
                                />

                                {/* Icon badge */}
                                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-green-700 shadow">
                                    {item.icon}
                                </div>
                            </div>

                            {/* Body */}
                            <div className="flex flex-1 flex-col p-5">
                                <h3 className="text-base font-extrabold text-green-700">{item.title}</h3>
                                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500">
                                    {item.description}
                                </p>

                                {/* Footer */}
                                <div className="mt-5 flex items-center justify-between">
                                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                                        {item.tag}
                                    </span>
                                    <Link
                                        href={`/treatments/${item.slug}`}
                                        className="flex items-center gap-1 text-xs font-bold text-orange-500 transition-colors hover:text-orange-600"
                                    >
                                        Details
                                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default TreatmentsList;