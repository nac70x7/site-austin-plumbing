# Design System — Austin Plumbing

> This file is the single source of truth for all visual decisions.
> Every build session reads this first. Every design choice references a section here.
> Do not deviate from this spec without explicit approval.

---

## Brand Identity

| Field | Value |
|-------|-------|
| **Name** | Austin Plumbing |
| **Tagline** | Professional plumbing services in Austin TX |
| **Description** | Austin Plumbing provides expert plumbing services to homes and businesses in Austin TX. |
| **Target Audience** | Homeowners and businesses in Austin TX seeking plumbing services |
| **Site Type** | landing_page | <!-- landing_page | product_interface — DF-09: prevents marketing fluff inside product UIs -->
| **Niche** | plumbing |
| **City / Region** | Austin TX |

---

## Color Palette

<!-- DF-04: Explicit hex values prevent Claude defaulting to Tailwind indigo/blue. -->
<!-- Every color must be a specific hex — never "blue" or "primary". -->

| Role | Hex | Usage |
|------|-----|-------|
| **Primary** | #0F4C75 | CTAs, links, key interactive elements |
| **Secondary** | #1B262C | Supporting UI, secondary buttons, tags |
| **Accent** | #E77F3C | Highlights, hover states, micro-interactions |
| **Background** | #FAFAF8 | Page background — ALL generated images must match this exact hex (BF-01) |
| **Surface** | #FFFFFF | Cards, elevated containers |
| **Text Primary** | #1B262C | Body copy, headings |
| **Text Muted** | #6B7280 | Captions, secondary labels |

### Color Rules

- **No purple gradients** — the #1 AI slop signal (DF-01)
- **No Tailwind default palette** — all colors come from brand extraction or explicit specification (DF-04)
- **Opacity hierarchy** — use opacity variants of primary/secondary for layered depth, not new arbitrary colors
- **Background image sync** — every generated image prompt MUST include: "background hex #FAFAF8, nothing touching edges" (BF-01)

---

## Typography

<!-- DF-02: DEFAULT INTER IS BANNED. This is the #1 "AI-generated" signal. -->
<!-- System fonts (sans-serif, system-ui) are also banned — they signal laziness. -->
<!-- Variable typography = de-slopping technique (Steve Schoger, DF-13). -->

| Role | Font | Weight | Size (desktop) | Size (mobile) |
|------|------|--------|----------------|---------------|
| **H1 (Hero)** | IBM Plex Serif | 700 | clamp(2.5rem, 5vw, 4.5rem) | 2rem |
| **H2 (Section)** | IBM Plex Serif | 600 | clamp(1.75rem, 3vw, 2.75rem) | 1.5rem |
| **H3 (Subsection)** | IBM Plex Serif | 600 | clamp(1.25rem, 2vw, 1.75rem) | 1.125rem |
| **Body** | Manrope | 400 | 1.0625rem | 1rem |
| **Body Bold** | Manrope | 600 | 1.0625rem | 1rem |
| **Caption / Label** | Manrope | 500 | 0.875rem | 0.8125rem |

### Typography Rules

- **NEVER use Inter, system-ui, or sans-serif as the only font** (DF-02)
- Pair a serif heading font with a sans-serif body (or vice versa) to break genericness
- Recommended pairs: `IBM Plex Serif + Manrope`, `Playfair Display + DM Sans`, `DM Serif Display + Plus Jakarta Sans`, `Fraunces + Inter` (Inter OK as body if heading is distinctive)
- **Variable typography**: mix weights (400/500/600/700) and sizes within sections — monotone weight = AI slop (DF-13)
- Headlines: `text-wrap: balance` — prevents orphaned words
- Body text: `max-width: 40ch` for readability (Schoger technique)
- Load fonts via Google Fonts `<link>` with `display=swap` — no FOIT

---

## Layout

| Property | Value |
|----------|-------|
| **Max Width** | 1280px | <!-- 1200px–1440px typical -->
| **Content Max Width** | 800px | <!-- 800px for text-heavy sections -->
| **Spacing Scale** | 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 | <!-- e.g., 4px base: 4, 8, 12, 16, 24, 32, 48, 64, 96 -->
| **Section Padding** | 96px (desktop), 64px (mobile) | <!-- vertical padding between full-width sections -->
| **Grid System** | CSS Grid, 12-column at ≥1024px | <!-- CSS Grid preferred over flexbox for layout -->
| **Border Radius** | 12px (cards), 8px (buttons), 6px (inputs) | <!-- concentric radii: outer = inner + padding (Schoger) -->

### Layout Rules

- **No 3-column card grids** — the default AI layout. Every section must use a distinct layout pattern (DF-05)
- Alternate: text/image split, bento grid, asymmetric layout, full-bleed media, staggered cards
- **One concept per fold** — each viewport section has a single message. No cramming. (Hero rule)
- **Visual rhyming** — repeat spacing values, border radii, and color relationships across sections for coherence
- **Concentric border radii** — if a card has `border-radius: 16px` and `padding: 12px`, inner elements get `border-radius: 4px` (16 - 12) (DF-13)

---

## Component Styles

### Buttons

```css
/* Primary CTA */
.btn-primary {
  background: #0F4C75;
  color: #FFFFFF;
  padding: 14px 28px;
  border-radius: 8px;
  font-family: 'Manrope', sans-serif;
  font-weight: 600;
  font-size: 16px;
  border: none;
  cursor: pointer;
  transition: all 0.2s ease;
}

/* Secondary / Ghost */
.btn-secondary {
  background: transparent;
  color: #0F4C75;
  padding: 14px 28px;
  border-radius: 8px;
  font-family: 'Manrope', sans-serif;
  font-weight: 600;
  font-size: 16px;
  border: 1.5px solid #0F4C75;
  cursor: pointer;
  transition: all 0.2s ease;
}
```

### Cards

```css
.card {
  background: #FFFFFF;
  border-radius: 12px;
  padding: 24px;
  /* Semi-transparent border adds depth without hard edges (DF-13 Schoger technique) */
  border: 1px solid rgba(0, 0, 0, 0.06);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}
```

### Navigation

```css
.nav {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 50;
  padding: 16px 0;
  /* Blur backdrop for premium feel */
  backdrop-filter: blur(12px);
  background: rgba(250, 250, 248, 0.85);
  border-bottom: 1px solid rgba(0, 0, 0, 0.04);
}
```

### Footer

- Minimal: logo, nav links, CTA, legal
- Same background as nav or slightly darker surface
- Do not over-design — footer is not a hero section

---

## Animation Rules

<!-- DF-08: "Accentuate, don't steal the show" — Chase AI -->
<!-- BF-09: Screenshot feedback loops break on animated sections -->

### Library Assignment

| Context | Library | Why |
|---------|---------|-----|
| Scroll-triggered reveals | GSAP ScrollTrigger | Industry standard for scroll, performant |
| Component transitions | Framer Motion | React ecosystem, declarative API |
| Micro-interactions | CSS transitions | No library needed for hover/focus |

### Animation Budget

- **Maximum ONE primary animated element visible per viewport section** (DF-08)
- Prefer opacity + translateY (subtle reveal) over scale/rotate/3D transforms
- All scroll animations: `start: "top 80%"` — trigger before element hits viewport center
- Default duration: 0.4–0.8s. Nothing over 1.2s unless it's the hero.
- Easing: `ease-out` for entrances, `ease-in-out` for transitions. Never `linear`.
- **No parallax on text** — only on background media
- **No scroll jacking** — native scroll always
- `prefers-reduced-motion: reduce` — disable all animation for accessibility

### Frame Animation (if applicable)

- Convert all frames to WebP: `ffmpeg -i frame%04d.png -quality 85 frame%04d.webp` (BF-06)
- Cap at 60–90 frames per scroll sequence (BF-06)
- Any frame > 200KB = re-compress (BF-06)

---

## Hero Section

<!-- This section gets 50% of design attention. The hero IS the site's first impression. -->
<!-- Liam Ottley: "50% of time on above the fold" — the Halo Effect. -->
<!-- 50ms to make the first impression. Everything above the fold must be flawless. -->

### Requirements

1. **Star of the show** — one focal visual element (product shot, 3D model, hero video, illustration). Not a stock photo grid.
2. **Disproportionate attention** — the hero section should look like it took 10x more effort than any other section
3. **50ms first impression** — on load, the visitor sees: headline + focal element + single CTA. Nothing else competes.
4. **One concept** — hero communicates ONE value proposition. Not three. Not five. One.
5. **CTA above the fold** — primary action button visible without scrolling (BUS-01)
6. **No generic card grid in hero** — ever (DF-05)

### Hero Composition

```
┌─────────────────────────────────────────────────┐
│  [Logo]                    [Nav Links]    [CTA]  │  ← Fixed nav, blur backdrop
├─────────────────────────────────────────────────┤
│                                                   │
│          Professional plumbing services in Austin TX                             │  ← Largest text on page
│          Austin Plumbing provides expert plumbing services to homes and businesses in Austin TX.                          │  ← Supporting context
│                                                   │
│          [Primary CTA]   [Secondary CTA]          │  ← Clear hierarchy
│                                                   │
│              ┌─────────────────────┐              │
│              │   FOCAL ELEMENT     │              │  ← Product, 3D, video, illustration
│              │   (star of show)    │              │
│              └─────────────────────┘              │
│                                                   │
└─────────────────────────────────────────────────┘
```

---

## Anti-Slop Checklist

> These are non-negotiable. Every build must pass all items.

- [ ] **No Inter-only typography** — heading font is explicitly non-Inter (DF-02)
- [ ] **No Tailwind indigo** — all colors from brand spec, not defaults (DF-04)
- [ ] **No 3-column card grids** — each section has a unique layout (DF-05)
- [ ] **No purple gradients** — immediate AI tell (DF-01)
- [ ] **No Lucide icon defaults** — use Phosphor, Heroicons, or Radix (DF-03)
- [ ] **No marketing copy in UI** — if product interface, utility copy only (DF-09)
- [ ] **Animation restrained** — max 1 animated element per viewport section (DF-08)
- [ ] **Variable typography** — at least 3 distinct font weight/size combos used (DF-13)
- [ ] **Opacity hierarchy** — layered depth via opacity, not flat blocks (DF-13)
- [ ] **Visual rhyming** — consistent spacing/radius/color across all sections (DF-11)
- [ ] **One concept per fold** — each scroll section has a single message
- [ ] **Background color match** — all generated images use site BG hex exactly (BF-01)
- [ ] **Images ≥ 2048px** — hero images minimum 2K resolution (BF-10)
- [ ] **CTA present above fold** — conversion element visible without scroll (BUS-01)
- [ ] **Contact mechanism** — form, phone link, or calendar embed exists (BUS-01)
- [ ] **Concentric radii** — inner radius = outer radius - padding (DF-13)
- [ ] **text-wrap: balance** on headlines, max-width: 40ch on body (DF-13)
- [ ] **Semi-transparent borders** — cards use rgba borders, not solid lines (DF-13)

---

## Mobile Rules

<!-- Mobile is where most local business traffic arrives. Build mobile-first. -->

| Property | Value |
|----------|-------|
| **Breakpoints** | `640px` (sm), `768px` (md), `1024px` (lg), `1280px` (xl) |
| **Touch Targets** | Minimum 44x44px for all interactive elements |
| **Font Scaling** | H1: 2rem, Body: 1rem — never below 16px body |
| **Video Handling** | Swap `<video>` for a static poster image on viewports < 768px |
| **Navigation** | Hamburger menu below 768px with full-screen overlay or slide drawer |
| **Hero Image** | Crop or reframe for portrait aspect ratio — never just scale down landscape |
| **Horizontal Scroll** | NEVER — `overflow-x: hidden` on body as safety net |
| **Padding** | Minimum 16px horizontal padding on all content at mobile |

---

## Image & Asset Requirements

| Requirement | Spec | Why |
|-------------|------|-----|
| **Hero image resolution** | ≥ 2048px wide | BF-10: under 2K "looks like PowerPoint" |
| **Background color** | Must match `#FAFAF8` exactly | BF-01: visible seam between image and page |
| **Format** | WebP preferred, JPEG fallback | BF-06: performance |
| **Frame sequences** | WebP at 85% quality, ≤ 90 frames | BF-06: scroll lag prevention |
| **3D models (if used)** | GLTF compressed, < 5MB hero / < 2MB inline | BF-07: page load failure |
| **All assets in /public before coding** | Mandatory | BF-11: prevents broken paths |
| **Asset manifest** | Generate `asset-manifest.json` listing all assets and paths | BF-11: agent verification |

---

## Conversion Requirements

<!-- BUS-01: Pretty sites that don't convert = client churn -->

- **Primary CTA** — above the fold, repeated in at least 2 more sections
- **Contact form** — name, email/phone, message minimum. Or calendar embed (Cal.com/Calendly).
- **Phone number** — click-to-call `<a href="tel:555-000-0000">` for local businesses
- **Tracking** — GA4 or GHL pixel script in `<head>`
- **Social proof** — testimonials, review stars, or client logos section
- **Local SEO** — city name in H1, meta title, and at least one body section

---

## Build Notes

- **Stack decision**: vanilla HTML/CSS/JS for simple single-page sites, React/Vite/Tailwind for sites with animations or multiple interactive sections
- **Session boundaries**: start a new Claude Code session for each major section if context grows large (BF-04)
- **Screenshot debugging**: use Playwright for visual verification at desktop (1280px) and mobile (375px) after each section (BF-08)
- **Do NOT screenshot animated sections** — screenshots capture mid-animation frames and cause infinite correction loops (BF-09)
- **Asset-first**: all images/videos/frames placed in `/public` BEFORE any code is written (BF-11)
- **Pre-deploy check**: `git status` must show all `src=` referenced paths are committed (BF-02)
- **Index.html validation**: confirm `<script>` tags point to real compiled files (BF-03)
