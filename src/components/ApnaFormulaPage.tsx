"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Image, { getImageProps } from "next/image";
import { useRef, useState, type CSSProperties } from "react";
import type { SiteContent } from "@/data/content";
import { CallbackForm } from "./CallbackForm";
import {
  ArrowOutwardIcon,
  ArrowRightIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./Icons";
import { JourneySection } from "./JourneySection";
import { Navbar } from "./Navbar";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
}

interface ApnaFormulaPageProps {
  content: SiteContent;
}

const HERO_DUST_PARTICLES = [
  { left: "14%", bottom: "12%", size: 3, duration: "13s", delay: "-2s", driftX: "14px", opacity: 0.28 },
  { left: "23%", bottom: "18%", size: 2, duration: "16s", delay: "-7s", driftX: "-10px", opacity: 0.22 },
  { left: "34%", bottom: "8%", size: 3, duration: "14s", delay: "-4s", driftX: "18px", opacity: 0.3 },
  { left: "42%", bottom: "22%", size: 2, duration: "18s", delay: "-11s", driftX: "-12px", opacity: 0.2 },
  { left: "51%", bottom: "10%", size: 4, duration: "15s", delay: "-1s", driftX: "10px", opacity: 0.26 },
  { left: "58%", bottom: "28%", size: 2, duration: "12s", delay: "-6s", driftX: "16px", opacity: 0.24 },
  { left: "64%", bottom: "14%", size: 3, duration: "17s", delay: "-9s", driftX: "-14px", opacity: 0.32 },
  { left: "71%", bottom: "24%", size: 3, duration: "14s", delay: "-3s", driftX: "12px", opacity: 0.3 },
  { left: "76%", bottom: "10%", size: 2, duration: "16s", delay: "-12s", driftX: "-8px", opacity: 0.24 },
  { left: "82%", bottom: "20%", size: 4, duration: "13.5s", delay: "-5s", driftX: "15px", opacity: 0.28 },
  { left: "88%", bottom: "16%", size: 2, duration: "15.5s", delay: "-8s", driftX: "-11px", opacity: 0.22 },
  { left: "92%", bottom: "30%", size: 3, duration: "14.5s", delay: "-10s", driftX: "9px", opacity: 0.25 },
];

function parseNumericMetric(raw: string): {
  prefix: string;
  target: number;
  decimals: number;
  padZero: boolean;
  suffix: string;
} | null {
  const match = raw.match(/^([^0-9]*)(\d+(?:\.\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, numStr, suffix] = match;
  const target = Number(numStr);
  if (!Number.isFinite(target)) return null;
  const dotIdx = numStr.indexOf(".");
  const decimals = dotIdx >= 0 ? numStr.length - dotIdx - 1 : 0;
  const padZero = dotIdx < 0 && numStr.length >= 2 && numStr.startsWith("0");
  return { prefix, target, decimals, padZero, suffix };
}

export function ApnaFormulaPage({ content }: ApnaFormulaPageProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const heroHeadlineRef = useRef<HTMLHeadingElement>(null);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [preselectedFromCard, setPreselectedFromCard] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [stickyBarVisible, setStickyBarVisible] = useState(false);

  const heroCommonImg = {
    alt: content.hero.imageAlt,
    fill: true,
    priority: true,
    sizes: "100vw",
  };
  const {
    props: { srcSet: heroDesktopSrcSet, ...heroDesktopRest },
  } = getImageProps({ ...heroCommonImg, src: content.hero.imageSrc });
  const {
    props: { srcSet: heroMobileSrcSet },
  } = getImageProps({ ...heroCommonImg, src: content.hero.mobileImageSrc });

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Reduced motion: clear pre-paint hidden classes and show final values immediately
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(
          [
            ".navbar-init",
            ".hero-headline-init",
            ".hero-sub-init",
            ".hero-bg-scale-init",
            ".journey-mobile-card",
            ".faculty-underline",
          ],
          { clearProps: "all" }
        );
        setStickyBarVisible(true);
      });

      // Motion enabled (all viewports)
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const splits: SplitText[] = [];

        // 1. NAVBAR FADE DOWN (0.6s once on mount)
        gsap.fromTo(
          ".navbar-init",
          { y: -12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform",
          }
        );

        // 2. HERO ENTRANCE
        const heroTl = gsap.timeline({
          defaults: { ease: "power3.out" },
        });

        heroTl.fromTo(
          ".hero-bg-scale-init",
          { scale: 1.1 },
          { scale: 1, duration: 1.2, ease: "power3.out", clearProps: "transform" },
          0
        );

        if (heroHeadlineRef.current) {
          gsap.set(heroHeadlineRef.current, { opacity: 1 });

          const heroSplit = SplitText.create(heroHeadlineRef.current, {
            type: "words",
            mask: "words",
            wordsClass: "hero-word",
          });
          splits.push(heroSplit);

          const words = heroSplit.words;
          const leadWords = words.slice(0, -1);
          const goldWord = words[words.length - 1];

          if (leadWords.length > 0) {
            heroTl.from(
              leadWords,
              {
                yPercent: 105,
                opacity: 0,
                duration: 0.6,
                stagger: 0.08,
                clearProps: "transform,opacity",
              },
              0
            );
          }

          if (goldWord) {
            heroTl.from(
              goldWord,
              {
                yPercent: 108,
                opacity: 0,
                duration: 0.68,
                clearProps: "transform,opacity",
              },
              0.22
            );
          }
        }

        heroTl.fromTo(
          ".hero-gold-glow",
          { opacity: 0.25 },
          { opacity: 1, duration: 0.65, ease: "power2.out" },
          0.26
        );

        heroTl.fromTo(
          ".hero-sub-init",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
          },
          0.14
        );

        // 3. SYSTEM-WIDE SECTION HEADLINE MASK REVEALS (Courses, Faculty, Results, Locations, Callback)
        const headlines = gsap.utils.toArray<HTMLElement>(".reveal-headline");
        headlines.forEach((headline) => {
          const isFaculty = headline.classList.contains("faculty-headline");
          const split = SplitText.create(headline, {
            type: "words",
            mask: "words",
            wordsClass: "hero-word",
            ignore: isFaculty ? ".faculty-underline" : undefined,
          });
          splits.push(split);

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: headline,
              start: "top 85%",
              once: true,
            },
          });

          tl.from(split.words, {
            yPercent: 105,
            opacity: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: "power3.out",
            clearProps: "transform,opacity",
          });

          if (isFaculty) {
            const underline = headline.querySelector<HTMLElement>(
              ".faculty-underline"
            );
            if (underline) {
              tl.fromTo(
                underline,
                { scaleX: 0 },
                {
                  scaleX: 1,
                  duration: 0.55,
                  ease: "power3.out",
                },
                "-=0.22"
              );
            }
          }
        });

        // 4. COURSES: staggered card slide-up on outer reveal wrapper (prevents CSS hover transition conflict)
        gsap.from(".course-card-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.68,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#courses",
            start: "top 85%",
            once: true,
          },
        });

        // 5. JOURNEY: headline lines + 72 -> 99 count-up + viewport-gated glow loops
        const journeyEl =
          rootRef.current?.querySelector<HTMLElement>(".journey-section");
        if (journeyEl) {
          const desktopCounter =
            journeyEl.querySelector<HTMLElement>(".journey-counter");
          const mobileCounter = journeyEl.querySelector<HTMLElement>(
            ".journey-counter-mobile"
          );
          const startVal = Number(desktopCounter?.dataset.start ?? 72);
          const endVal = Number(desktopCounter?.dataset.end ?? 99);
          const counterState = { value: startVal };

          const journeyHeadingTl = gsap.timeline({
            scrollTrigger: {
              trigger: journeyEl,
              start: "top 85%",
              once: true,
            },
          });

          journeyHeadingTl.from(
            ".journey-headline-line",
            {
              yPercent: 105,
              opacity: 0,
              duration: 0.68,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0
          );

          journeyHeadingTl.to(
            counterState,
            {
              value: endVal,
              duration: 2,
              ease: "power2.out",
              onUpdate: () => {
                const rounded = String(Math.round(counterState.value));
                if (desktopCounter) desktopCounter.textContent = rounded;
                if (mobileCounter) mobileCounter.textContent = rounded;
              },
              onComplete: () => {
                if (desktopCounter) desktopCounter.textContent = String(endVal);
                if (mobileCounter) mobileCounter.textContent = String(endVal);
              },
            },
            0
          );

          const bgGlow = journeyEl.querySelector<HTMLElement>(".journey-bg-glow");
          const bgGlowTween = bgGlow
            ? gsap.fromTo(
                bgGlow,
                { opacity: 0.6 },
                {
                  opacity: 1,
                  duration: 3,
                  repeat: -1,
                  yoyo: true,
                  paused: true,
                  ease: "power2.inOut",
                }
              )
            : null;

          const pulseRing = journeyEl.querySelector<SVGCircleElement>(
            ".journey-final-pulse"
          );
          const pulseTween = pulseRing
            ? gsap.to(pulseRing, {
                scale: 1.36,
                opacity: 0.08,
                duration: 1.8,
                repeat: -1,
                yoyo: true,
                paused: true,
                ease: "power2.inOut",
                transformOrigin: "center center",
              })
            : null;

          const mobileFrontGlow = journeyEl.querySelector<HTMLElement>(
            ".journey-mobile-front-glow"
          );
          const mobileGlowTween = mobileFrontGlow
            ? gsap.fromTo(
                mobileFrontGlow,
                { opacity: 0.3 },
                {
                  opacity: 0.85,
                  duration: 2.4,
                  repeat: -1,
                  yoyo: true,
                  paused: true,
                  ease: "power2.inOut",
                }
              )
            : null;

          ScrollTrigger.create({
            trigger: journeyEl,
            start: "top bottom",
            end: "bottom top",
            onEnter: () => {
              bgGlowTween?.play();
              pulseTween?.play();
              mobileGlowTween?.play();
            },
            onEnterBack: () => {
              bgGlowTween?.play();
              pulseTween?.play();
              mobileGlowTween?.play();
            },
            onLeave: () => {
              bgGlowTween?.pause();
              pulseTween?.pause();
              mobileGlowTween?.pause();
            },
            onLeaveBack: () => {
              bgGlowTween?.pause();
              pulseTween?.pause();
              mobileGlowTween?.pause();
            },
          });
        }

        // 6. FACULTY: photo card bottom-to-top clip-path reveal
        gsap.from(".faculty-photo-card", {
          clipPath: "inset(100% 0% 0% 0%)",
          y: 22,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          clearProps: "clipPath,transform,opacity",
          scrollTrigger: {
            trigger: "#faculty",
            start: "top 85%",
            once: true,
          },
        });

        // 7. RESULTS: staggered card fade-up + 0 -> value count-up (1.5s, once)
        const resultsTl = gsap.timeline({
          scrollTrigger: {
            trigger: "#results",
            start: "top 85%",
            once: true,
          },
        });

        resultsTl.from(
          ".result-card",
          {
            y: 24,
            opacity: 0,
            duration: 0.65,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity",
          },
          0
        );

        const metricEls = gsap.utils.toArray<HTMLElement>(".result-metric");
        metricEls.forEach((el, idx) => {
          const original = el.dataset.value ?? el.textContent ?? "";
          const parsed = parseNumericMetric(original);
          if (!parsed) return;

          const state = { val: 0 };
          resultsTl.to(
            state,
            {
              val: parsed.target,
              duration: 1.5,
              ease: "power2.out",
              onUpdate: () => {
                let formatted =
                  parsed.decimals > 0
                    ? state.val.toFixed(parsed.decimals)
                    : String(Math.round(state.val));
                if (parsed.padZero && formatted.length < 2) {
                  formatted = `0${formatted}`;
                }
                el.textContent = `${parsed.prefix}${formatted}${parsed.suffix}`;
              },
              onComplete: () => {
                el.textContent = original;
              },
            },
            idx * 0.06
          );
        });

        // 8. CALLBACK FORM: staggered field entrances
        gsap.from(".callback-field", {
          y: 18,
          opacity: 0,
          duration: 0.6,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "#contact",
            start: "top 85%",
            once: true,
          },
        });

        // 9. FOOTER: gentle fade up once
        gsap.from(".site-footer-inner", {
          y: 18,
          opacity: 0,
          duration: 0.65,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: "footer",
            start: "top 92%",
            once: true,
          },
        });

        return () => {
          splits.forEach((s) => s.revert());
        };
      });

      // Desktop-only (>=768px): Hero parallax + Journey SVG chart draw + Locations L/R slide
      mm.add("(prefers-reduced-motion: no-preference) and (min-width: 768px)", () => {
        gsap.fromTo(
          ".hero-bg-parallax",
          { yPercent: 0 },
          {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: ".hero-section",
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          }
        );

        const journeyEl =
          rootRef.current?.querySelector<HTMLElement>(".journey-section");
        if (journeyEl) {
          const chartLine = journeyEl.querySelector<SVGPathElement>(
            ".journey-chart-line"
          );
          const glowLine = journeyEl.querySelector<SVGPathElement>(
            ".journey-chart-glow-line"
          );
          const lineLen = chartLine ? chartLine.getTotalLength() : 0;

          if (chartLine && lineLen > 0) {
            gsap.set(chartLine, {
              strokeDasharray: lineLen,
              strokeDashoffset: lineLen,
            });
          }
          if (glowLine && lineLen > 0) {
            gsap.set(glowLine, {
              strokeDasharray: lineLen,
              strokeDashoffset: lineLen,
            });
          }

          const chartTl = gsap.timeline({
            scrollTrigger: {
              trigger: journeyEl,
              start: "top 85%",
              once: true,
            },
          });

          if (chartLine && lineLen > 0) {
            chartTl.to(
              [chartLine, glowLine].filter(Boolean),
              {
                strokeDashoffset: 0,
                duration: 1.85,
                ease: "power2.out",
              },
              0.1
            );
          }

          chartTl.from(
            ".journey-chart-area",
            {
              opacity: 0,
              duration: 0.9,
              ease: "power2.out",
              clearProps: "opacity",
            },
            0.45
          );

          chartTl.from(
            [".journey-dot-1", ".journey-label-1"],
            {
              scale: 0.72,
              opacity: 0,
              duration: 0.42,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.15
          );

          chartTl.from(
            [".journey-dot-2", ".journey-label-2"],
            {
              scale: 0.72,
              opacity: 0,
              duration: 0.45,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            0.98
          );

          chartTl.from(
            [".journey-dot-3", ".journey-label-3", ".journey-final-pulse"],
            {
              scale: 0.72,
              opacity: 0,
              duration: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            1.72
          );

          chartTl.from(
            [".journey-chart-span", ".journey-delta-badge"],
            {
              y: 8,
              opacity: 0,
              duration: 0.5,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            1.92
          );
        }

        // Locations slide in from left & right on desktop (skip if already revealed prior to resize)
        const locSection =
          rootRef.current?.querySelector<HTMLElement>("#locations");
        if (locSection && locSection.dataset.revealed !== "true") {
          gsap.from(".location-card", {
            x: (i: number) => (i === 0 ? -36 : 36),
            opacity: 0,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#locations",
              start: "top 85%",
              once: true,
            },
            onComplete: () => {
              locSection.dataset.revealed = "true";
            },
          });
        }
      });

      // Mobile-only (<768px): Journey fanned stack + Locations fade-up + Sticky bar show/hide
      mm.add("(prefers-reduced-motion: no-preference) and (max-width: 767px)", () => {
        const journeyEl =
          rootRef.current?.querySelector<HTMLElement>(".journey-section");
        if (journeyEl && journeyEl.dataset.mobileRevealed !== "true") {
          gsap.set(".journey-mobile-card", {
            y: (i: number) => 20 + i * 8,
            rotation: (i: number) => (i === 0 ? -2.5 : i === 1 ? 2 : -1.5),
            scale: 0.96,
            opacity: 0,
          });

          gsap.to(".journey-mobile-card", {
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.72,
            stagger: 0.12,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: journeyEl,
              start: "top 85%",
              once: true,
            },
            onComplete: () => {
              journeyEl.dataset.mobileRevealed = "true";
            },
          });
        }

        const locSection =
          rootRef.current?.querySelector<HTMLElement>("#locations");
        if (locSection && locSection.dataset.revealed !== "true") {
          gsap.from(".location-card", {
            y: 22,
            opacity: 0,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#locations",
              start: "top 85%",
              once: true,
            },
            onComplete: () => {
              locSection.dataset.revealed = "true";
            },
          });
        }

        // Sticky bar: appears past hero, hides when scrolling down fast, shows when scrolling up
        ScrollTrigger.create({
          trigger: ".hero-section",
          start: "bottom 75%",
          end: "max",
          onEnter: () => setStickyBarVisible(true),
          onLeaveBack: () => setStickyBarVisible(false),
          onUpdate: (self) => {
            if (!self.isActive) return;
            const velocity = self.getVelocity();
            if (self.direction === 1 && velocity > 320) {
              setStickyBarVisible(false);
            } else if (self.direction === -1) {
              setStickyBarVisible(true);
            }
          },
        });
      });

      ScrollTrigger.refresh();

      return () => {
        mm.revert();
      };
    },
    { scope: rootRef }
  );

  return (
    <div ref={rootRef} className="group/page min-h-dvh flex flex-col bg-warm-cream">
      {/* 1. Navbar */}
      <Navbar brand={content.brand} navLinks={content.navLinks} />

      <main id="main-content" className="flex-1 flex flex-col">
        {/* 2. Hero Section */}
        <section
          id="hero"
          className="hero-section scroll-mt-20 md:scroll-mt-24 relative bg-hero-dark text-on-hero-dark overflow-hidden min-h-svh flex items-end"
        >
          <div className="hero-bg-parallax absolute -inset-y-12 inset-x-0 pointer-events-none">
            <div className="hero-bg-scale-init relative w-full h-full">
              <picture className="pointer-events-none">
                <source media="(min-width: 768px)" srcSet={heroDesktopSrcSet} />
                <source media="(max-width: 767px)" srcSet={heroMobileSrcSet} />
                <img
                  {...heroDesktopRest}
                  alt={content.hero.imageAlt}
                  className="object-cover object-center"
                />
              </picture>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-hero-dark/95 via-hero-dark/70 to-hero-dark/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-hero-dark/92 via-hero-dark/25 to-hero-dark/40"
          />

          {/* Floating gold dust particles (CSS GPU-composited, desktop only) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute inset-0 overflow-hidden pointer-events-none z-10"
          >
            {HERO_DUST_PARTICLES.map((p, idx) => (
              <span
                key={idx}
                className="hero-dust-dot absolute rounded-full bg-gold"
                style={
                  {
                    left: p.left,
                    bottom: p.bottom,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    animationDuration: p.duration,
                    animationDelay: p.delay,
                    "--dust-drift-x": p.driftX,
                    "--dust-opacity": p.opacity,
                  } as CSSProperties
                }
              />
            ))}
          </div>

          {/* Circular batch badge */}
          <div className="hero-sub-init absolute top-[84px] right-5 md:top-[108px] md:right-10 lg:right-16 z-20 h-20 w-20 md:h-28 md:w-28 rounded-full border border-outline-gold/70 bg-hero-dark/85 backdrop-blur-sm flex items-center justify-center text-center p-2 md:p-4 shadow-2xl">
            <span
              aria-hidden="true"
              className="hero-badge-spin pointer-events-none absolute inset-1.5 rounded-full border border-dashed border-gold/45"
            />
            <span className="relative z-10 font-label text-[11px] leading-[15px] font-semibold uppercase tracking-[1.4px] md:tracking-[2.2px] text-gold">
              {content.hero.badge}
            </span>
          </div>

          <div className="relative z-10 max-w-7xl w-full mx-auto px-5 md:px-10 lg:px-16 pt-36 pb-24 md:pt-40 md:pb-24 flex flex-col gap-6 md:gap-7">
            <div className="hero-sub-init flex items-center gap-3">
              <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-gold">
                {content.hero.eyebrowLeft}
              </span>
              <span className="h-px w-8 bg-gold/60" aria-hidden="true" />
              <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-muted-cream">
                {content.hero.eyebrowRight}
              </span>
            </div>

            <h1
              ref={heroHeadlineRef}
              className="hero-headline-init font-display text-[44px] leading-[1.08] sm:text-6xl lg:text-[88px] lg:leading-[92px] font-semibold tracking-[-1px] lg:tracking-[-1.5px] text-on-hero-dark max-w-3xl"
            >
              {content.hero.headlinePrefix}{" "}
              <em
                className="hero-gold-glow italic text-gold"
                style={{
                  filter: "drop-shadow(0 0 18px rgba(217, 164, 65, 0.32))",
                }}
              >
                {content.hero.headlineEmphasis}
              </em>
            </h1>

            <p className="hero-sub-init font-body text-base md:text-lg leading-[26px] text-muted-cream max-w-xl text-pretty">
              {content.hero.subtitle}
            </p>

            <div className="hero-sub-init flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 sm:gap-4 pt-1">
              <a
                href="#courses"
                className="btn-gold w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center rounded-full bg-gold text-on-gold px-8 py-3 font-label text-sm font-semibold tracking-[0.2px] shadow-lg transition-[transform,opacity] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold focus-visible:ring-offset-2 focus-visible:ring-offset-hero-dark"
              >
                {content.hero.primaryCta}
              </a>

              <a
                href={content.brand.phoneHref}
                className="btn-outline-gold w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-outline-gold/70 bg-hero-dark/75 text-on-hero-dark px-8 py-3 font-label text-sm font-medium tracking-[0.2px] tabular-nums transition-[transform,background-color] duration-150 ease-out active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold focus-visible:ring-offset-2 focus-visible:ring-offset-hero-dark"
              >
                <PhoneIcon className="h-4 w-4 text-gold shrink-0" />
                <span>{content.hero.secondaryCta}</span>
              </a>
            </div>
          </div>
        </section>

        {/* 3. Marquee Strip */}
        <section
          aria-label="Programs covered"
          data-paused={marqueePaused ? "true" : "false"}
          className="marquee-strip relative bg-deep-maroon text-on-deep-maroon border-y border-outline-gold/25 py-3.5 overflow-hidden flex items-center"
        >
          <div className="flex-1 overflow-hidden">
            <div className="marquee-track items-center whitespace-nowrap">
              <div className="flex items-center gap-6 md:gap-8 px-4 font-label text-xs md:text-[11px] font-semibold tracking-[2.2px] uppercase text-on-deep-maroon">
                {content.marqueeExams.map((exam) => (
                  <span
                    key={exam}
                    className="inline-flex items-center gap-6 md:gap-8"
                  >
                    <span>{exam}</span>
                    <span className="text-gold" aria-hidden="true">
                      •
                    </span>
                  </span>
                ))}
              </div>
              <div
                className="marquee-dup flex items-center gap-6 md:gap-8 px-4 font-label text-xs md:text-[11px] font-semibold tracking-[2.2px] uppercase text-on-deep-maroon"
                aria-hidden="true"
              >
                {content.marqueeExams.map((exam) => (
                  <span
                    key={`dup-${exam}`}
                    className="inline-flex items-center gap-6 md:gap-8"
                  >
                    <span>{exam}</span>
                    <span className="text-gold">•</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            aria-pressed={marqueePaused}
            aria-label={
              marqueePaused
                ? "Resume scrolling exam ticker"
                : "Pause scrolling exam ticker"
            }
            onClick={() => setMarqueePaused((p) => !p)}
            className="shrink-0 mr-3 md:mr-6 min-h-[36px] min-w-[36px] rounded-full border border-outline-gold/45 bg-surface-maroon-deep/85 px-3 font-label text-[11px] font-medium text-warm-cream hover:border-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {marqueePaused ? "Play" : "Pause"}
          </button>
        </section>

        {/* 4. Courses Section */}
        <section
          id="courses"
          className="scroll-mt-20 md:scroll-mt-24 bg-warm-cream text-on-warm-cream py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 flex flex-col gap-10 lg:gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-deep-maroon">
                  {content.coursesSection.eyebrow}
                </span>
                <h2 className="reveal-headline font-display text-[36px] leading-[1.1] md:text-5xl lg:text-[64px] lg:leading-[72px] font-medium tracking-[-0.5px] lg:tracking-[-1px] text-on-warm-cream">
                  {content.coursesSection.headlinePrefix}{" "}
                  <em className="italic text-deep-maroon">
                    {content.coursesSection.headlineEmphasis}
                  </em>
                </h2>
              </div>
              <p className="font-body text-sm md:text-base leading-[24px] text-muted-ink max-w-sm text-pretty">
                {content.coursesSection.description}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-stretch">
              {content.coursesSection.items.map((course) => (
                <div key={course.id} className="course-card-reveal h-full">
                  <a
                    href="#contact"
                    aria-label={`${course.title} — request a callback`}
                    onClick={() => {
                      setSelectedCourse(course.optionValue);
                      setPreselectedFromCard(true);
                    }}
                    className="course-card group h-full rounded-[24px] md:rounded-[32px] bg-surface-cream-low text-on-surface-cream-low p-6 md:p-10 lg:p-12 shadow-[0_24px_48px_-16px_rgba(26,8,16,0.12)] border border-outline-warm/20 flex flex-col justify-between gap-8 md:gap-12 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-maroon focus-visible:ring-offset-2 focus-visible:ring-offset-warm-cream"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="course-number font-headline text-4xl md:text-5xl font-medium text-deep-maroon tabular-nums leading-none transition-colors duration-300 ease-out">
                        {course.number}
                      </span>
                      <ArrowRightIcon className="interactive-arrow h-6 w-6 text-deep-maroon shrink-0 transition-transform duration-300 ease-out" />
                    </div>
                    <div className="flex flex-col gap-2 min-w-0">
                      <h3 className="font-headline text-2xl md:text-[28px] md:leading-[36px] font-medium text-on-surface-cream-low break-words">
                        {course.title}
                      </h3>
                      <p className="font-body text-base md:text-[15px] leading-[24px] text-muted-ink text-pretty">
                        {course.description}
                      </p>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Dark Journey Section */}
        <JourneySection journey={content.journey} />

        {/* 6. Faculty Section */}
        <section
          id="faculty"
          className="scroll-mt-20 md:scroll-mt-24 bg-warm-cream text-on-warm-cream py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <article className="faculty-photo-card rounded-[24px] md:rounded-[32px] bg-surface-cream-low text-on-surface-cream-low p-4 md:p-6 shadow-[0_24px_48px_-16px_rgba(26,8,16,0.14)] border border-outline-warm/20 flex flex-col gap-5">
                <div className="relative overflow-hidden rounded-[20px] md:rounded-[24px] aspect-[3/4] bg-hero-dark">
                  <Image
                    src={content.faculty.imageSrc}
                    alt={content.faculty.imageAlt}
                    fill
                    loading="lazy"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="hidden lg:flex px-2 pb-1 flex-col gap-1 min-w-0">
                  <h3 className="font-headline text-[22px] leading-[30px] font-medium text-on-surface-cream-low break-words">
                    {content.faculty.name}
                  </h3>
                  <p className="font-body text-sm leading-[22px] text-muted-ink text-pretty">
                    {content.faculty.role}
                  </p>
                </div>
              </article>
            </div>

            <div className="lg:col-span-7 flex flex-col gap-5 lg:gap-8 lg:pl-10 min-w-0">
              <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-deep-maroon">
                MENTORSHIP
              </span>
              <h2 className="reveal-headline faculty-headline font-display text-[36px] leading-[1.1] md:text-5xl lg:text-[64px] lg:leading-[72px] font-medium tracking-[-0.5px] lg:tracking-[-1px] text-on-warm-cream">
                {content.faculty.headlineStart}{" "}
                <em className="relative inline-block italic text-deep-maroon">
                  {content.faculty.headlineEmphasis}
                  <span
                    aria-hidden="true"
                    className="faculty-underline pointer-events-none absolute left-0 right-0 -bottom-1 h-[3px] rounded-full bg-gold origin-left"
                  />
                </em>
              </h2>
              <p className="font-body text-base md:text-lg leading-[26px] text-muted-ink max-w-[62ch] text-pretty">
                {content.faculty.bio}
              </p>
              <div className="lg:hidden pt-1 flex flex-col gap-1 min-w-0">
                <h3 className="font-headline text-[22px] leading-[30px] font-medium text-on-warm-cream break-words">
                  {content.faculty.name}
                </h3>
                <p className="font-body text-base text-muted-ink text-pretty">
                  {content.faculty.mobileRole}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Results Wall */}
        <section
          id="results"
          className="scroll-mt-20 md:scroll-mt-24 bg-deep-maroon text-on-deep-maroon py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 flex flex-col gap-10 lg:gap-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-gold">
                  {content.resultsSection.eyebrow}
                </span>
                <h2 className="reveal-headline font-display text-[36px] leading-[1.1] md:text-5xl lg:text-[64px] lg:leading-[72px] font-medium tracking-[-0.5px] lg:tracking-[-1px] text-on-deep-maroon">
                  {content.resultsSection.headlinePrefix}{" "}
                  <em className="italic text-gold">
                    {content.resultsSection.headlineEmphasis}
                  </em>
                </h2>
              </div>
              <p className="font-body text-sm md:text-base leading-[24px] text-muted-cream max-w-sm text-pretty">
                {content.resultsSection.description}
              </p>
            </div>

            {content.resultsSection.items.length > 0 ? (
              <div className="grid grid-cols-1 min-[370px]:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6 items-stretch">
                {content.resultsSection.items.map((item) => (
                  <article
                    key={item.id}
                    className="result-card h-full rounded-[20px] md:rounded-[24px] bg-surface-maroon-container text-on-surface-maroon-container p-4 sm:p-5 md:p-8 border border-outline-gold/25 shadow-lg flex flex-col justify-between gap-3 sm:gap-4 min-w-0"
                  >
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <h3
                        className="result-metric font-headline text-2xl sm:text-3xl md:text-4xl font-medium text-gold tabular-nums break-words"
                        data-value={item.metric}
                      >
                        {item.metric}
                      </h3>
                      <p className="font-label text-[11px] font-semibold tracking-[1.8px] md:tracking-[2.2px] uppercase text-muted-cream break-words">
                        {item.exam}
                      </p>
                    </div>
                    <p className="font-body text-sm text-on-surface-maroon-container break-words">
                      {[item.studentName, item.batch].filter(Boolean).join(" — ")}
                    </p>
                  </article>
                ))}
              </div>
            ) : (
              <p className="font-body text-base text-muted-cream">
                Verified cohort results are updated after each exam cycle.
              </p>
            )}
          </div>
        </section>

        {/* 8. Locations Section */}
        <section
          id="locations"
          className="scroll-mt-20 md:scroll-mt-24 bg-warm-cream text-on-warm-cream py-16 lg:py-24 overflow-x-clip"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 flex flex-col gap-10 lg:gap-12">
            <div className="flex flex-col gap-3">
              <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-deep-maroon">
                {content.locationsSection.eyebrow}
              </span>
              <h2 className="reveal-headline font-display text-[36px] leading-[1.1] md:text-5xl lg:text-[64px] lg:leading-[72px] font-medium tracking-[-0.5px] lg:tracking-[-1px] text-on-warm-cream">
                {content.locationsSection.headlinePrefix}{" "}
                <em className="italic text-deep-maroon">
                  {content.locationsSection.headlineEmphasis}
                </em>{" "}
                in Goa.
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 items-stretch">
              {content.locationsSection.items.map((loc) => (
                <article
                  key={loc.id}
                  className="location-card h-full rounded-[24px] md:rounded-[32px] bg-surface-cream-low text-on-surface-cream-low p-6 md:p-10 lg:p-12 shadow-[0_24px_48px_-16px_rgba(26,8,16,0.12)] border border-outline-warm/20 flex flex-col justify-between gap-6 min-w-0"
                >
                  <div className="flex flex-col gap-2 min-w-0">
                    <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-deep-maroon">
                      {loc.eyebrow}
                    </span>
                    <h3 className="font-headline text-[28px] md:text-4xl font-medium text-on-surface-cream-low">
                      {loc.name}
                    </h3>
                    <p className="font-body text-base leading-[26px] text-muted-ink pt-1 text-pretty">
                      {loc.address}
                    </p>
                  </div>
                  <div>
                    <a
                      href={loc.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Get directions to ${content.brand.name} ${loc.name}`}
                      className="directions-link btn-outline-maroon w-full md:w-auto min-h-[48px] md:min-h-[44px] inline-flex items-center justify-center md:justify-start gap-2 rounded-full md:rounded-lg border border-deep-maroon/30 md:border-transparent px-5 md:px-3 md:-mx-3 font-label text-sm font-semibold text-deep-maroon hover:opacity-85 transition-[opacity,background-color] duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-deep-maroon focus-visible:ring-offset-2 focus-visible:ring-offset-warm-cream"
                    >
                      <span>Get directions</span>
                      <ArrowOutwardIcon className="directions-arrow h-4 w-4 shrink-0 transition-transform duration-300 ease-out" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. Callback Form Section */}
        <section
          id="contact"
          className="scroll-mt-20 md:scroll-mt-24 bg-deep-maroon text-on-deep-maroon py-16 lg:py-24"
        >
          <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-gold">
                {content.callbackSection.eyebrow}
              </span>
              <h2 className="reveal-headline font-display text-[36px] leading-[1.1] md:text-5xl lg:text-[64px] lg:leading-[72px] font-medium tracking-[-0.5px] lg:tracking-[-1px] text-on-deep-maroon">
                {content.callbackSection.headlinePrefix}{" "}
                <em className="italic text-gold">
                  {content.callbackSection.headlineEmphasis}
                </em>
              </h2>
              <p className="font-body text-base leading-[26px] text-muted-cream max-w-md text-pretty">
                {content.callbackSection.description}
              </p>

              <div className="hidden md:flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={content.brand.phoneHref}
                  className="inline-flex items-center gap-2 font-label text-sm font-medium text-gold hover:underline min-h-[44px] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  <PhoneIcon className="h-4 w-4 shrink-0" />
                  <span>{content.brand.phoneDisplay}</span>
                </a>
                <span aria-hidden="true" className="text-gold/50">
                  •
                </span>
                <a
                  href={content.brand.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-label text-sm font-medium text-warm-cream hover:text-gold hover:underline min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-gold" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 w-full">
              <CallbackForm
                courses={content.coursesSection.items}
                submitLabel={content.callbackSection.submitLabel}
                successMessage={content.callbackSection.successMessage}
                selectedCourse={selectedCourse}
                onCourseChange={(val) => {
                  setSelectedCourse(val);
                  if (!val) setPreselectedFromCard(false);
                }}
                phoneDisplay={content.brand.phoneDisplay}
                phoneHref={content.brand.phoneHref}
                whatsappHref={content.brand.whatsappHref}
                preselectedFromCourseCard={preselectedFromCard}
              />
            </div>
          </div>
        </section>
      </main>

      {/* 10. Footer */}
      <footer className="bg-hero-dark text-on-hero-dark border-t border-outline-gold/15 pt-14 pb-28 md:py-16">
        <div className="site-footer-inner max-w-7xl mx-auto px-5 md:px-10 lg:px-16 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start text-center md:text-left">
          <div className="md:col-span-5 flex flex-col items-center md:items-start gap-3">
            <div className="flex items-center gap-3">
              <Image
                src={content.brand.emblemSrc}
                alt={content.brand.emblemAlt}
                width={36}
                height={36}
                priority
                className="h-9 w-9 rounded-full object-cover shrink-0"
              />
              <span className="font-headline text-[22px] font-medium text-on-hero-dark">
                {content.brand.name}
              </span>
            </div>
            <p className="font-body text-sm leading-[22px] text-muted-cream max-w-sm text-pretty">
              {content.brand.footerAddresses}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col items-center md:items-start gap-1">
            <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-gold pb-1">
              PHONE
            </span>
            <a
              href={content.brand.phoneHref}
              className="font-body text-base md:text-sm text-gold md:text-on-hero-dark hover:text-gold transition-colors duration-150 tabular-nums min-h-[48px] md:min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold rounded"
            >
              {content.brand.phoneDisplay}
            </a>
            <a
              href={content.brand.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-base md:text-sm text-muted-cream hover:text-gold transition-colors duration-150 min-h-[48px] md:min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold rounded"
            >
              WhatsApp desk
            </a>
          </div>

          <div className="md:col-span-4 flex flex-col items-center md:items-start gap-1">
            <span className="font-label text-[11px] font-semibold tracking-[2.2px] uppercase text-gold pb-1">
              CONNECT
            </span>
            <a
              href={content.brand.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-base md:text-sm text-on-hero-dark hover:text-gold transition-colors duration-150 min-h-[48px] md:min-h-[44px] inline-flex items-center break-all sm:break-normal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold rounded"
            >
              {content.brand.instagramHandle}
            </a>
            <a
              href={content.brand.websiteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-body text-base md:text-sm text-muted-cream hover:text-gold transition-colors duration-150 min-h-[48px] md:min-h-[44px] inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold rounded"
            >
              {content.brand.websiteDisplay}
            </a>
          </div>
        </div>
      </footer>

      {/* 11. Mobile Only Sticky Bottom Bar */}
      <div
        className={`md:hidden fixed bottom-0 inset-x-0 z-50 bg-hero-dark/92 backdrop-blur-md border-t border-outline-gold/25 px-4 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] transition-[transform,opacity] duration-300 ease-out group-has-[input:focus,select:focus]/page:translate-y-full group-has-[input:focus,select:focus]/page:pointer-events-none ${
          stickyBarVisible
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="grid grid-cols-2 gap-3 w-full">
          <a
            href={content.brand.phoneHref}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-gold text-on-gold font-label text-sm font-semibold shadow-sm active:scale-[0.97] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold focus-visible:ring-offset-2 focus-visible:ring-offset-hero-dark"
          >
            <PhoneIcon className="h-4 w-4 shrink-0" />
            <span>Call now</span>
          </a>
          <a
            href={content.brand.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-warm-cream text-on-warm-cream font-label text-sm font-semibold shadow-sm active:scale-[0.97] transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gold focus-visible:ring-offset-2 focus-visible:ring-offset-hero-dark"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      {/* 12. Floating WhatsApp Dot (Site-Wide Direct Redirect) */}
      <a
        href={content.brand.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat on WhatsApp (${content.brand.phoneDisplay})`}
        title={`WhatsApp ${content.brand.phoneDisplay}`}
        className={`fixed right-4 bottom-5 md:right-6 md:bottom-6 z-40 h-14 w-14 rounded-full bg-[#19060E]/95 text-[#25D366] border border-outline-gold/55 shadow-[0_14px_34px_-8px_rgba(0,0,0,0.6),0_0_20px_-6px_rgba(37,211,102,0.45)] backdrop-blur-md inline-flex items-center justify-center transition-[transform,border-color,box-shadow,opacity] duration-300 ease-out hover:scale-105 hover:border-[#25D366]/80 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-hero-dark mb-[env(safe-area-inset-bottom,0px)] group-has-[input:focus,select:focus]/page:opacity-0 group-has-[input:focus,select:focus]/page:pointer-events-none md:group-has-[input:focus,select:focus]/page:opacity-100 md:group-has-[input:focus,select:focus]/page:pointer-events-auto ${
          stickyBarVisible
            ? "translate-y-4 opacity-0 pointer-events-none md:translate-y-0 md:opacity-100 md:pointer-events-auto"
            : "translate-y-0 opacity-100 pointer-events-auto"
        }`}
      >
        <WhatsAppIcon className="h-6 w-6" />
        <span
          aria-hidden="true"
          className="absolute top-0.5 right-0.5 h-3 w-3 rounded-full bg-[#25D366] ring-2 ring-[#19060E]"
        />
      </a>
    </div>
  );
}
