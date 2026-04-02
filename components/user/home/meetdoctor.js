import Image from "next/image";

const MeetDoctor = () => {
  return (
    <section className="w-full bg-white px-4 py-16 md:px-8 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-10 rounded-3xl bg-green-700 p-8 md:flex-row md:p-12">
          
          {/* Left: Doctor Image */}
          <div className="relative w-64 flex-shrink-0 md:w-72">
            <div className="overflow-hidden rounded-2xl border-4 border-white/20 shadow-xl">
              <Image
                src="/images/doctor.jpeg" // Replace with actual doctor image
                alt="Dr. Anbarasi"
                width={300}
                height={380}
                className="h-80 w-full object-cover md:h-96"
              />
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-4 -right-4 flex h-20 w-20 flex-col items-center justify-center rounded-full bg-white text-center shadow-lg">
              <span className="text-base font-extrabold leading-tight text-gray-900">15+</span>
              <span className="text-xs leading-tight text-gray-500">Years<br />Experience</span>
            </div>
          </div>

          {/* Right: Content */}
          <div className="flex-1 text-white">
            <h2 className="mb-4 text-2xl font-extrabold md:text-3xl">Meet Dr. Anbarasi</h2>

            {/* Quote */}
            <p className="mb-6 border-l-4 border-white/40 pl-4 text-sm italic leading-relaxed text-white/80 md:text-base">
              &quot;Healing is not just about removing symptoms; it&apos;s about restoring the vital force within.
              My mission is to guide you towards a state of complete physical, mental, and social
              well-being through the gentle art of Homeopathy.&quot;
            </p>

            {/* Credentials */}
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-white/90">
                <span className="bg-white/15 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422A12.083 12.083 0 0121 13c0 5-3.5 9.5-9 11-5.5-1.5-9-6-9-11a12.083 12.083 0 012.84-7.578L12 14z" />
                  </svg>
                </span>
                BHMS (Bachelor of Homeopathic Medicine and Surgery)
              </li>
              <li className="flex items-center gap-3 text-sm text-white/90">
                <span className="bg-white/15 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </span>
                Specialized in Infertility and Autoimmune disorders
              </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default MeetDoctor;