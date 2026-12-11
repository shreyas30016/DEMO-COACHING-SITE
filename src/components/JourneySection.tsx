import { getImageProps } from "next/image";
import type { SiteContent } from "@/data/content";
import { ArrowRightIcon } from "./Icons";

interface JourneySectionProps {
  journey: SiteContent["journey"];
}

function scoreToY(score: number): number {
  const clamped = Math.max(66, Math.min(102, score));
  return Math.round(336 - (clamped - 70) * 7.2);
}

export function JourneySection({ journey }: JourneySectionProps) {
  const first = journey.milestones[0] ?? {
    label: "Mock 1",
    score: journey.startValue,
    sublabel: "Mock 1",
    timelineLabel: "Month 1",
  };
  const middle = journey.milestones[1] ?? {
    label: "Mock 5",
    score: 86,
    sublabel: "Mock 5",
    timelineLabel: "Month 3",
  };
  const final = journey.milestones[2] ?? {
    label: "Final",
    score: journey.endValue,
    sublabel: "Percentile",
    timelineLabel: "Exam day",
  };

  const y1 = scoreToY(first.score);
  const y2 = scoreToY(middle.score);
  const y3 = scoreToY(final.score);

  const curveD = `M 114 ${y1} C 195 ${Math.round(
    (y1 + y2) / 2 + 12
  )}, 235 ${Math.round((y1 + y2) / 2 - 14)}, 312 ${y2} C 390 ${Math.round(
    (y2 + y3) / 2 + 10
  )}, 445 ${Math.round((y2 + y3) / 2 - 12)}, 504 ${y3}`;
  const areaD = `${curveD} L 504 336 L 114 336 Z`;

  const commonImg = {
    alt: journey.imageAlt,
    fill: true,
    loading: "lazy" as const,
    sizes: "100vw",
  };
  const {
    props: { srcSet: desktopSrcSet, ...desktopRest },
  } = getImageProps({ ...commonImg, src: journey.imageSrc });
  const {
    props: { srcSet: mobileSrcSet },
  } = getImageProps({ ...commonImg, src: journey.mobileImageSrc });

  return (
    <section
      id="journey"
      className="journey-section scroll-mt-20 md:scroll-mt-24 relative bg-hero-dark text-on-hero-dark py-16 lg:py-24 overflow-hidden"
    >
      <picture className="pointer-events-none">
        <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
        <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
        <img
          {...desktopRest}
          alt={journey.imageAlt}
          className="object-cover object-center md:object-right opacity-45 md:opacity-90 pointer-events-none"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 md:hidden"
        style={{
          background:
            "linear-gradient(180deg, rgba(26, 8, 16, 0.90) 0%, rgba(26, 8, 16, 0.72) 50%, rgba(26, 8, 16, 0.92) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="hidden md:block absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(26, 8, 16, 0.94) 0%, rgba(26, 8, 16, 0.72) 55%, rgba(26, 8, 16, 0.35) 100%)",
        }}
      />

      {/* Ambient gold glow layer that gently breathes (opacity 0.6 <-> 1, 6s loop) */}
      <div
        aria-hidden="true"
        className="journey-bg-glow pointer-events-none absolute inset-0 opacity-80"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 74% 52%, rgba(217, 164, 65, 0.14) 0%, rgba(217, 164, 65, 0.04) 48%, transparent 75%)",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 md:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column */}
        <div className="lg:col-span-5 flex flex-col items-start gap-6 lg:gap-8">
          <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-gold">
            {journey.eyebrow}
          </span>

          <h2 className="font-display text-[38px] leading-[1.08] sm:text-5xl lg:text-[78px] lg:leading-[1.04] font-semibold tracking-[-1.2px] text-on-hero-dark tabular-nums">
            <span className="block overflow-hidden">
              <span className="journey-headline-line inline-block">
                From {journey.startValue}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
              <span className="journey-headline-line inline-block">
                <em className="italic font-normal text-muted-cream">to</em>{" "}
                <span
                  className="journey-counter text-gold inline-block"
                  data-start={journey.startValue}
                  data-end={journey.endValue}
                >
                  {journey.endValue}
                </span>
                <span className="text-gold">.</span>
              </span>
            </span>
          </h2>

          <p className="font-body text-[17px] md:text-lg leading-[26px] font-medium text-on-hero-dark max-w-md text-pretty">
            {journey.description}
          </p>

          {/* Mobile Stacked Score Cards */}
          <div className="w-full flex flex-col gap-3 md:hidden">
            <div className="journey-mobile-card rounded-2xl bg-surface-maroon-deep/65 backdrop-blur-md border border-gold/25 px-5 py-4 flex items-center justify-between gap-4">
              <span className="font-body text-base text-muted-cream">
                {first.label}
              </span>
              <span className="font-headline text-[28px] leading-none text-on-hero-dark tabular-nums">
                {first.score}
              </span>
            </div>

            <div className="journey-mobile-card rounded-2xl bg-surface-maroon-deep/75 backdrop-blur-md border border-gold/30 px-5 py-4 flex items-center justify-between gap-4">
              <span className="font-body text-base text-muted-cream">
                {middle.label}
              </span>
              <span className="font-headline text-[28px] leading-none text-on-hero-dark tabular-nums">
                {middle.score}
              </span>
            </div>

            <div className="journey-mobile-card journey-mobile-front relative overflow-hidden rounded-3xl bg-surface-maroon-container/90 backdrop-blur-xl border border-gold/60 p-6 shadow-2xl flex items-center justify-between gap-4">
              <span
                aria-hidden="true"
                className="journey-mobile-front-glow pointer-events-none absolute inset-0 rounded-3xl border border-gold/70 opacity-40"
              />
              <div className="relative z-10 flex flex-col gap-2">
                <span className="font-label text-xs font-semibold tracking-[1.8px] uppercase text-gold">
                  {final.label}
                </span>
                <span className="inline-flex items-center self-start rounded-full bg-gold text-on-gold px-4 py-1 font-label text-sm font-semibold tabular-nums">
                  {journey.deltaMobileLabel}
                </span>
              </div>
              <span
                className="journey-counter-mobile relative z-10 font-display text-5xl font-semibold text-gold tabular-nums leading-none"
                data-start={journey.startValue}
                data-end={journey.endValue}
              >
                {final.score}
              </span>
            </div>
          </div>

          <div className="w-full md:w-auto flex flex-col items-start gap-3 pt-1">
            <a
              href="#results"
              className="btn-gold w-full md:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-gold text-on-gold px-8 py-3 font-label text-sm font-semibold tracking-[0.2px] shadow-lg transition-[transform,opacity] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold focus-visible:ring-offset-2 focus-visible:ring-offset-hero-dark"
            >
              <span>{journey.ctaLabel}</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <p className="font-body text-sm text-muted-cream/85 text-pretty">
              {journey.footnote}
            </p>
          </div>
        </div>

        {/* Right Column — Desktop/Tablet Glass Rising Chart */}
        <div className="hidden md:block lg:col-span-7 relative">
          <div className="relative rounded-[32px] bg-surface-maroon-deep/65 backdrop-blur-xl border border-gold/30 p-7 lg:p-10 shadow-2xl overflow-hidden flex flex-col justify-between gap-4">
            <div className="relative w-full aspect-[600/410]">
              <svg
                viewBox="0 0 600 410"
                preserveAspectRatio="xMidYMid meet"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-full h-full overflow-visible"
                role="img"
                aria-label={`Student percentile progression chart from ${first.label} at ${first.score} to ${middle.label} at ${middle.score} to ${final.label} at ${final.score} (${journey.deltaLabel})`}
              >
                <defs>
                  <linearGradient id="goldAreaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#D9A441" stopOpacity="0.26" />
                    <stop offset="100%" stopColor="#D9A441" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {[
                  { label: "100", y: 120 },
                  { label: "90", y: 192 },
                  { label: "80", y: 264 },
                  { label: "70", y: 336 },
                ].map((tick) => (
                  <g key={tick.label}>
                    <line
                      x1="48"
                      y1={tick.y}
                      x2="576"
                      y2={tick.y}
                      stroke="#F6EBDD"
                      strokeOpacity="0.14"
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y={tick.y + 4}
                      fill="#E6D9CA"
                      fillOpacity="0.85"
                      fontSize="13"
                      fontFamily="var(--font-inter), sans-serif"
                      style={{ fontVariantNumeric: "tabular-nums" }}
                    >
                      {tick.label}
                    </text>
                  </g>
                ))}

                <g className="journey-chart-span">
                  <line
                    x1="552"
                    y1={y3}
                    x2="552"
                    y2={y1}
                    stroke="#D9A441"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                  />
                  <line
                    x1="544"
                    y1={y3}
                    x2="560"
                    y2={y3}
                    stroke="#D9A441"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                  <line
                    x1="544"
                    y1={y1}
                    x2="560"
                    y2={y1}
                    stroke="#D9A441"
                    strokeOpacity="0.55"
                    strokeWidth="1.5"
                  />
                </g>

                <path
                  className="journey-chart-area"
                  d={areaD}
                  fill="url(#goldAreaGrad)"
                />

                <path
                  className="journey-chart-glow-line"
                  d={curveD}
                  stroke="#D9A441"
                  strokeOpacity="0.22"
                  strokeWidth="14"
                  strokeLinecap="round"
                />

                <path
                  className="journey-chart-line"
                  d={curveD}
                  stroke="#D9A441"
                  strokeWidth="6"
                  strokeLinecap="round"
                />

                <circle
                  className="journey-dot-1"
                  cx="114"
                  cy={y1}
                  r="8"
                  fill="#D9A441"
                  stroke="#1A0810"
                  strokeWidth="3"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />
                <circle
                  className="journey-dot-2"
                  cx="312"
                  cy={y2}
                  r="10"
                  fill="#D9A441"
                  stroke="#1A0810"
                  strokeWidth="3"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />
                <circle
                  className="journey-final-pulse"
                  cx="504"
                  cy={y3}
                  r="24"
                  fill="#D9A441"
                  fillOpacity="0.24"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />
                <circle
                  className="journey-dot-3"
                  cx="504"
                  cy={y3}
                  r="14"
                  fill="#D9A441"
                  stroke="#1A0810"
                  strokeWidth="3.5"
                  style={{ transformBox: "fill-box", transformOrigin: "center" }}
                />

                <g className="journey-label-1" textAnchor="middle">
                  <text
                    x="114"
                    y={y1 - 40}
                    fill="#F6EBDD"
                    fontSize="28"
                    fontWeight="700"
                    fontFamily="var(--font-playfair), Georgia, serif"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {first.score}
                  </text>
                  <text
                    x="114"
                    y={y1 - 20}
                    fill="#E6D9CA"
                    fontSize="14"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    {first.sublabel}
                  </text>
                </g>

                <g className="journey-label-2" textAnchor="middle">
                  <text
                    x="312"
                    y={y2 - 42}
                    fill="#F6EBDD"
                    fontSize="28"
                    fontWeight="700"
                    fontFamily="var(--font-playfair), Georgia, serif"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {middle.score}
                  </text>
                  <text
                    x="312"
                    y={y2 - 22}
                    fill="#E6D9CA"
                    fontSize="14"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    {middle.sublabel}
                  </text>
                </g>

                <g className="journey-label-3" textAnchor="middle">
                  <text
                    x="504"
                    y={y3 - 48}
                    fill="#D9A441"
                    fontSize="36"
                    fontWeight="600"
                    fontFamily="var(--font-playfair), Georgia, serif"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {final.score}
                  </text>
                  <text
                    x="504"
                    y={y3 - 26}
                    fill="#F6EBDD"
                    fontSize="14"
                    fontFamily="var(--font-inter), sans-serif"
                  >
                    {final.sublabel}
                  </text>
                </g>

                <g className="journey-delta-badge">
                  <rect
                    x="356"
                    y="252"
                    width="116"
                    height="32"
                    rx="16"
                    fill="#D9A441"
                  />
                  <text
                    x="414"
                    y="273"
                    textAnchor="middle"
                    fill="#271900"
                    fontSize="14"
                    fontWeight="600"
                    fontFamily="var(--font-inter), sans-serif"
                    style={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {journey.deltaLabel}
                  </text>
                </g>
              </svg>
            </div>

            <div
              aria-hidden="true"
              className="relative w-full pt-4 border-t border-gold/15 flex items-center justify-between pl-12 pr-8"
            >
              <span className="font-body text-sm text-muted-cream/90">
                {first.timelineLabel}
              </span>
              <span className="font-body text-sm text-muted-cream/90">
                {middle.timelineLabel}
              </span>
              <span className="font-body text-sm text-gold font-medium">
                {final.timelineLabel}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
