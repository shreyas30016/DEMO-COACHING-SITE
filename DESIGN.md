# Design System — Apna Formula Editorial

Reference: Approved Stitch Export (`apna_formula_design_system.md`, `apna_formula_landing_page/code.html`, `apna_formula_mobile_landing_page/code.html`).

## Palette Tokens

- `--hero-dark`: `#1A0810` (sticky header, hero backdrop, Journey dark band, footer)
- `--deep-maroon`: `#6B1F3A` (marquee band, Results Wall, Callback band, light-band italic accents)
- `--surface-maroon-deep`: `#3F001A` (glass chart panel, form inputs)
- `--surface-maroon-container`: `#5D132F` (result cards, callback form card, mobile Journey highlight card)
- `--warm-cream`: `#F6EBDD` (Courses, Faculty, Locations)
- `--surface-cream-low`: `#FAEFE1` (course cards, faculty frame, location cards)
- `--surface-cream-container`: `#ECE1D3` (light hover surface)
- `--gold`: `#D9A441` (`on-gold`: `#271900`, `outline-gold`: `#B98827`)
- `--on-warm-cream`: `#201B13`
- `--muted-ink`: `#4C463C`
- `--muted-cream`: `#CFC5B8`
- `--outline-warm`: `#988F83`

## Typography

- **Display / Headlines:** `Playfair Display` (weights 400, 500, 600 + italic), loaded via `next/font/google` (`--font-playfair`).
- **Body / Labels / Controls:** `Inter` (weights 400, 500, 600), loaded via `next/font/google` (`--font-inter`).
- Tabular figures (`tabular-nums`) on all numbers, scores, percentiles, and phone numbers.

## Layout & Rhythm

- 1280px (`max-w-7xl`) container with equal `px-5 lg:px-16` side margins and `py-16 lg:py-24` section padding.
- Alternating light (`#F6EBDD`) and dark (`#1A0810` / `#6B1F3A`) bands across the 11 Stitch sections.
- `100svh` hero minimum height (`min-h-[calc(100svh-4rem)]`) and `min-h-[48px]` touch targets on all mobile interactive elements.
