# Austin Plumbing — Site Build

## What You're Building

A premium single-page website for **Austin Plumbing**, a plumbing business in Austin TX.
This is a lead-generation site — the goal is phone calls, form submissions, and booked appointments.

## Design System

Read `design.md` in this directory. It is the single source of truth for all visual decisions.
Every color, font, spacing value, and component style is specified there. Do not invent new values.

## Stack

- **Simple sites** (no scroll animation): vanilla HTML + CSS + minimal JS
- **Animated sites** (scroll reveals, transitions): React + Vite + Tailwind CSS
- Choose based on design.md animation requirements
- If using Tailwind: configure `tailwind.config.js` with the exact colors from design.md

## Anti-Slop Rules (MANDATORY)

These are non-negotiable. Violating any one produces AI-detectable output.

1. **Do NOT use Inter as the only font.** The heading font in design.md is required. Inter is only acceptable as a body font paired with a distinctive heading font.
2. **Do NOT use Tailwind's default indigo/blue palette.** Only use hex values from design.md.
3. **Do NOT create 3-column card grids.** Every section uses a unique layout. Alternatives: text/image split, bento grid, asymmetric layout, full-bleed media, staggered cards.
4. **Do NOT use purple gradients.** Immediate AI tell.
5. **Do NOT use Lucide icons as defaults.** Use Phosphor Icons, Heroicons, or Radix Icons.
6. **Background color of generated images MUST match site background** (#FAFAF8). If any image has a different background, it will look broken.
7. **Animation restraint**: maximum ONE animated element visible per viewport section. "Accentuate, don't steal the show."
8. **Variable typography**: use at least 3 distinct font weight/size combinations. Monotone weight = AI slop.
9. **Concentric border radii**: if a card has border-radius 16px and padding 12px, inner elements get border-radius 4px (16-12).
10. **Semi-transparent borders**: cards use `border: 1px solid rgba(0,0,0,0.06)`, not solid color borders.

## Mobile-First

Build mobile layout first, then scale up. Local business traffic is primarily mobile.

- Minimum touch targets: 44x44px
- Body font never below 16px
- Swap `<video>` for static poster on viewports < 768px
- `overflow-x: hidden` on body as safety net
- Test at: 375px, 768px, 1024px, 1280px

## Conversion Elements (Required)

Every site MUST include:
- Primary CTA above the fold + repeated 2 more times
- Contact form (name, phone, message) OR calendar embed
- Click-to-call phone link: `<a href="tel:...">`
- Testimonials or social proof section
- City name in H1, meta title, and body copy (local SEO)

## Asset Handling

- All images go in `/public/images/` BEFORE you write any code referencing them
- Check `public/asset-manifest.json` if it exists — those are the available assets
- If no assets exist yet, use placeholder comments: `<!-- ASSET: hero-image.webp -->`
- Frame sequences: WebP format, ≤90 frames, ≤200KB each

## Session Discipline

If this build is long, prefer starting fresh sessions per major section rather than one huge session.
Re-read this file and design.md at the start of each session to prevent context drift.
