# Ziad Hassan — Founder Site

A premium founder visibility site for Ziad Hassan: from El Jadida, Morocco to Harvard Business School, now building **Sawa**, an AI-native email marketing agency.

Built as a single-page editorial experience: cinematic hero, editorial About, a 3D coverflow "My Journey", a Sawa product section, a Writing/LinkedIn shelf, and a contact panel.

## Stack

- **Next.js 15** (App Router)
- **GSAP** + ScrollTrigger (reveals, hero, coverflow)
- **Lenis** (smooth scroll)
- Plain CSS (design tokens in `app/globals.css`)

## Develop

```bash
npm install
npm run dev   # http://localhost:4600
```

## Structure

- `app/` — layout, page composition, global styles, JSON-LD metadata
- `components/` — Nav, Hero, About, LogoStrip, Journey, Sawa, Writing, Contact, the shared contact modal, and helpers
- `public/images/` — portraits, journey photos, writing post covers, brand logos

## Notes

Section CTAs open a shared contact popup. The credibility marquee and section
imagery load from `public/images/`.
