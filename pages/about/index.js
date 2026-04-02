import UserLayout from "@/components/user/UserLayout";
import Image from "next/image";
import { Eye, Flag } from "lucide-react";


const AboutUs = () => {

    return (
        <UserLayout>
            <section className="w-full bg-gray-50 px-4 py-16 md:px-8 lg:px-16">
                <div className="mx-auto max-w-7xl">

                    {/* Page Header */}
                    <div className="mb-14 text-center">
                        <h1 className="text-3xl font-extrabold uppercase tracking-widest text-green-800 md:text-4xl">
                            About
                        </h1>
                        <p className="mt-1 text-base font-semibold text-gray-700">
                            Dr. Anbarasi (BHMS.,MD.(AM))
                        </p>
                        <div className="mx-auto mt-3 h-1 w-12 rounded-full bg-orange-500" />
                    </div>

                    {/* Two-column layout */}
                    <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:gap-16">

                        {/* Left: Doctor Image Card */}
                        <div className="relative mx-auto w-full max-w-sm flex-shrink-0 lg:mx-0 lg:w-[420px]">
                            <div className="overflow-hidden rounded-3xl bg-teal-100">
                                <Image
                                    src="/images/doctor.jpeg" // Replace with actual doctor image
                                    alt="Dr. Anbarasi"
                                    width={420}
                                    height={520}
                                    className="h-[480px] w-full object-cover object-top"
                                />
                            </div>

                            {/* Name badge */}
                            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl bg-white/95 px-5 py-3 shadow-lg backdrop-blur-sm">
                                <div>
                                    <p className="text-sm font-extrabold text-gray-900">Dr. Anbarasi</p>
                                    <p className="text-xs text-gray-500">Chief Consultant</p>
                                </div>
                                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-500 shadow">
                                    <svg className="h-4 w-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Right: Content */}
                        <div className="flex-1">
                            <h2 className="text-2xl font-extrabold text-gray-900 md:text-3xl">
                                A Journey of Healing &amp; Excellence
                            </h2>

                            <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-600 md:text-base">
                                <p>
                                    With over{" "}
                                    <span className="font-bold text-green-700">14 years of clinical experience</span>,
                                    Dr. Anbarasi stands as a beacon of hope for patients seeking holistic recovery.
                                    She holds a BHMS degree, underscoring her deep-rooted knowledge in homeopathic
                                    medicine, complemented by an MD in Alternative Medicine.
                                </p>
                                <p>
                                    Her dedication to the field extends beyond clinical practice into rigorous research.
                                    Dr. Anbarasi has garnered international recognition for her groundbreaking work,
                                    particularly in the treatment of infertility. She has proudly presented her research
                                    papers and findings on infertility treatment at prestigious medical conferences in{" "}
                                    <span className="font-bold text-gray-900">Dubai, Singapore, and Malaysia</span>.
                                </p>
                                <p>
                                    Her approach combines the traditional wisdom of homeopathy with modern diagnostic
                                    insights, ensuring that every patient receives care that is not only effective but
                                    also compassionate and personalized.
                                </p>
                            </div>

                            {/* Vision & Mission Cards */}
                            <div className="mt-8 space-y-4">

                                {/* Vision */}
                                <div className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                    <div className="mt-0.5 flex-shrink-0">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-50">
                                            <Eye className="h-4 w-4 text-green-700" />
                                        </div>
                                    </div>
                                    <div className="border-l-4 border-green-600 pl-4">
                                        <p className="text-xs font-extrabold uppercase tracking-widest text-green-700">
                                            Our Vision
                                        </p>
                                        <p className="mt-1 text-sm leading-relaxed text-gray-500">
                                            Dr. Anbarasi envisions a healthcare landscape where safe, gentle, and effective
                                            homeopathic treatment is accessible to all, fostering a community free from
                                            chronic ailments through natural healing.
                                        </p>
                                    </div>
                                </div>

                                {/* Mission */}
                                <div className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                                    <div className="mt-0.5 flex-shrink-0">
                                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50">
                                            <Flag className="h-4 w-4 text-orange-500" />
                                        </div>
                                    </div>
                                    <div className="border-l-4 border-orange-500 pl-4">
                                        <p className="text-xs font-extrabold uppercase tracking-widest text-orange-500">
                                            Our Mission
                                        </p>
                                        <p className="mt-1 text-sm leading-relaxed text-gray-500">
                                            Her mission is to provide affordable, evidence-informed, and ethically delivered
                                            homeopathic care, prioritizing patient well-being and long-term health through
                                            dedicated research and compassionate service.
                                        </p>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </UserLayout>
    )

}

export default AboutUs;