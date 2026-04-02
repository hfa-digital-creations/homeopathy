import Image from "next/image";

const testimonials = [
    {
        quote:
            "The chronic asthma I suffered from for 10 years was remarkably controlled within 6 months. Sai Ram clinic truly changed my perspective on healthcare.",
        name: "Arjun Sharma",
        role: "Chronic Asthma Patient",
        avatar: "/images/arjun.jpg",
    },
    {
        quote:
            "Gentle treatment for my 3-year-old's skin allergies. No side effects and visible improvement in weeks. Highly recommend their pediatric care.",
        name: "Priya Mehta",
        role: "Mother of Pediatric Patient",
        avatar: "/images/priya.jpg",
    },
    {
        quote:
            "Exceptional care and deep diagnostic skills. They treat the person, not just the disease. The staff is professional and supportive.",
        name: "Vikram Singh",
        role: "Constitutional Therapy",
        avatar: "/images/vikram.jpg",
    },
];

const Testimonials = () => {
    return (
        <section className="w-full bg-white px-4 py-16 md:px-8 lg:px-16">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-12 text-center">
                    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-orange-500">
                        Real Stories
                    </p>
                    <h2 className="text-3xl font-extrabold text-gray-900 md:text-4xl">
                        Healing Journeys Shared by Our Patients
                    </h2>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {testimonials.map((item, i) => (
                        <div
                            key={i}
                            className="flex flex-col justify-between rounded-2xl bg-green-50 p-7"
                        >
                            {/* Quote mark */}
                            <div>
                                <span className="text-4xl font-extrabold leading-none text-green-400">&ldquo;</span>
                                <p className="text-sm leading-relaxed text-gray-600">
                                    {item.quote}
                                </p>
                                <span className="text-4xl font-extrabold leading-none text-green-400">&rdquo;</span>

                            </div>

                            {/* Author */}
                            <div className="mt-8 flex items-center gap-3">
                                <div className="relative h-11 w-11 flex-shrink-0 overflow-hidden rounded-full bg-gray-200">
                                    <Image
                                        src={item.avatar}
                                        alt={item.name}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-gray-900">{item.name}</p>
                                    <p className="text-xs font-semibold text-green-700">{item.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default Testimonials;