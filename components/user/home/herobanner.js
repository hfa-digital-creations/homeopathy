import Image from "next/image";

const HeroBanner = () => {
    return (
        <section className="relative mx-auto mb-5 w-full max-w-7xl overflow-hidden rounded-2xl">
            {/* Banner Image */}
            <div className="relative h-[300px] w-full sm:h-[420px] md:h-[520px] lg:h-[600px]">
                <Image
                    src="/images/banner.png"
                    alt="Dr. Sai Ram at OB-GYN Conference"
                    fill
                    priority
                    className="rounded-2xl object-cover object-[30%_top]"
                />

                {/* Dark gradient overlay */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* World-Class Care Badge */}
                <div className="absolute left-4 top-4">
                    <div className="flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-gray-800 shadow-md backdrop-blur-sm">
                        <svg
                            className="h-4 w-4 text-blue-500"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 
                3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 
                3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 
                1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 
                00-.806 1.946 3.42 3.42 0 01-3.138 3.138 
                3.42 3.42 0 00-1.946.806 3.42 3.42 0 
                01-4.438 0 3.42 3.42 0 00-1.946-.806 
                3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 
                00-.806-1.946 3.42 3.42 0 010-4.438 
                3.42 3.42 0 00.806-1.946 3.42 3.42 0 
                013.138-3.138z"
                            />
                        </svg>
                        World-Class Care
                    </div>
                </div>

                {/* Bottom Content */}
                <div className="absolute bottom-0 left-0 right-0 flex flex-col gap-4 px-5 pb-6 pt-10 sm:flex-row sm:items-end sm:justify-between sm:px-6 sm:py-6">
                    <div>
                        {/* <h1 className="text-2xl font-extrabold leading-tight text-white drop-shadow-lg sm:text-3xl md:text-4xl lg:text-5xl">
                            Natural Healing, Proven Results.
                        </h1> */}

                        <p className="mt-2 max-w-xl text-xs text-white/90 drop-shadow sm:text-sm md:text-base">
                            Trusted by thousands for chronic patients. Experience safe and
                            effective treatment with Dr. Anbarasi.
                        </p>
                    </div>

                    <a
                        href="#Book-appointment-cta"
                        className="w-fit flex-shrink-0 whitespace-nowrap rounded-full bg-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:bg-orange-600 hover:shadow-xl active:scale-95 md:text-base"
                    >
                        Book Appointment
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HeroBanner;
