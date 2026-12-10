# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js 16 (App Router), TypeScript, Tailwind CSS v4, GSAP (`gsap` + `@gsap/react` with `useGSAP`, `ScrollTrigger`, `SplitText`).

## Users

- **Students in Goa** (Class 7–12 CBSE & Goa Board, IPMAT / CAT / IIM Bangalore UG aspirants, Banking IBPS/SBI aspirants, and Goa government job GSSC aspirants).
- **Parents in Panaji, Porvorim, and North Goa** evaluating focused, in-person coaching options for their children.

## Product Purpose

Convert prospective students and parents visiting the demo site into phone calls (`88064 85644`), WhatsApp inquiries, or callback requests for a diagnostic counseling conversation at Apna Formula's Panaji and Porvorim centers.

## Positioning

Concept-first teaching in small, disciplined batches led by mentors who have cleared competitive exams themselves—never rotating visiting lecturers or overcrowded video halls.

## Operating Context

- Physical in-person coaching at two Goa centers:
  - **Patto, Panaji (HQ):** 114, Kamat Tower, near KTC Bus Stand, Panaji.
  - **Porvorim (North Goa):** Sansha Legoi Complex, Highway, above Noberts Fitness Center, next to PMC Bank, Jupiter Colony, Porvorim.
- Primary actions: direct phone call (`88064 85644`), WhatsApp chat, or submitting the "Request a callback" form (Name, Phone, Course).

## Capabilities and Constraints

- Demo landing page following the approved Stitch desktop and mobile designs closely.
- Callback form presents an immediate accessible confirmation message without a backend.
- All animations must turn off or resolve immediately under `prefers-reduced-motion: reduce`.
- No unverified superlative claims (e.g., never claim "Goa's #1").
- Mobile-first accessibility: 48px+ tap targets, 16px+ form controls (preventing mobile zoom), stable viewport sizing (`svh`/`dvh` instead of `100vh`), sticky mobile Call/WhatsApp action bar.

## Brand Commitments

- **Name:** Apna Formula (`apnaformula.com`, Instagram `@apnaformula_coachingclasses`, phone `88064 85644`).
- **Voice:** Confident, understated, warm, grounded in Panaji/Porvorim, Goa. Sentence-case editorial headlines with one italicized accent word; zero coaching-class hype or exclamation-mark clichés.
- **Visual identity:** Pinned Stitch editorial system (`#1A0810` hero dark, `#6B1F3A` deep maroon, `#F6EBDD` warm cream, `#D9A441` gold; Playfair Display + Inter).

## Evidence on Hand

- Approved Stitch desktop & mobile comps and design system (`apna_formula_design_system.md`).
- Brand circular emblem (`public/images/emblem.png`) and three bespoke illustrations/portrait (hero Goan campus staircase, dark Journey staircase, faculty portrait), watermark-cleaned.
- **Placeholder data (`src/data/content.ts`):** All student result cards, percentiles, student names, and the faculty name/bio are clearly marked with `// TODO:` comments for replacement with verified records.

## Product Principles

1. **Action within reach:** Phone, WhatsApp, and callback booking stay accessible without obscuring content.
2. **Clarity over noise:** One section per beat, concise copy, no invented statistics or exaggerated rankings.
3. **Calm editorial craft:** Restrained motion that reinforces hierarchy and yields instantly to `prefers-reduced-motion`.
4. **Placeholder transparency:** Every unverified person, score, or faculty detail lives in `src/data/content.ts` with explicit `TODO` markers.
