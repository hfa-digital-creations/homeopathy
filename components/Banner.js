/* eslint-disable @next/next/no-img-element */
import Image from "next/image";

const CertifiedIcon = () => (
  <svg
    className="h-4 w-4 shrink-0"
    style={{ color: "#8BC34A" }}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
    />
  </svg>
);

const ShieldIcon = () => (
  <svg
    className="h-4 w-4 shrink-0"
    style={{ color: "#8BC34A" }}
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
    />
  </svg>
);

const iconMap = {
  certified: <CertifiedIcon />,
  shield: <ShieldIcon />,
};

// ─────────────────────────────────────────────────────────────
// TreatmentHeroBanner — Reusable
//
// Props:
//   data: {
//     heading: {
//       line1: string,
//       line2: string,
//       inline: boolean  ← true (default) = same line | false = new line
//     },
//     description: string,
//     badges: [{ id, icon: "certified"|"shield", label }],
//     image: { src: string, alt: string }
//   }
//
// Examples:
//   Same line  → { line1: "Advanced Gastro", line2: "Treatment" }
//   New line   → { line1: "Endocrine", line2: "Disorders", inline: false }
// ─────────────────────────────────────────────────────────────
const Banner = ({ data }) => {
  const { heading, description, badges, image } = data;

  // inline: true by default, only breaks to new line when explicitly false
  const isInline = heading.inline !== false;

  return (
    <section className="relative h-[35rem] w-full overflow-hidden bg-[#2E6B3F]">

      {/* Background image — right side */}
      <div className="absolute inset-y-0 right-0 w-1/2">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          className="object-cover object-center"
          priority
        />
        {/* Left fade — blends image into green */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#2E6B3F] via-[#2E6B3F]/60 to-transparent" />
      </div>

      {/* Right dark vignette */}
      <div className="from-black/55 absolute inset-y-0 right-0 w-1/4 bg-gradient-to-l to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-start justify-center px-8 py-12 md:px-32 md:py-16 lg:max-w-[60%]">

        {/* Heading */}
        <h1 className="text-4xl font-black leading-tight tracking-tight text-white md:text-5xl lg:text-[3.25rem]">
          {isInline ? (
            // "Advanced Gastro Treatment" — line2 stays on same line
            <>
              {heading.line1}{" "}
              <span style={{ color: "#8BC34A" }}>{heading.line2}</span>
            </>
          ) : (
            // "Endocrine" then "Disorders" on new line
            <>
              {heading.line1}
              <br />
              <span style={{ color: "#8BC34A" }}>{heading.line2}</span>
            </>
          )}
        </h1>

        {/* Description */}
        <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/80 md:text-base">
          {description}
        </p>

        {/* Badges */}
        <div className="mt-7 flex flex-wrap gap-3">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className="flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm"
            >
              {iconMap[badge.icon]}
              {badge.label}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Banner;