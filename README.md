# New Path Construction & Consulting — Parallax Redesign

A cinematic, single-page parallax website for New Path Construction & Consulting,
built with **Next.js** and **Tailwind CSS**.

Design direction: dark "ink + ember" luxury palette, editorial typography, and
scroll-driven parallax — inspired by the HEAVN One and Unseen reference sites.

## Getting Started

You need **Node.js 18.18+** installed.

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## Project Structure

```
src/
  app/
    layout.tsx         Root layout, fonts, metadata
    page.tsx           Assembles all sections
    globals.css        Design tokens, fonts, grain texture
  components/
    SmoothScroll.tsx   Lenis smooth-scroll wrapper
    ScrollProgress.tsx Top progress bar
    Nav.tsx            Scroll-aware fixed navigation
    Hero.tsx           4-layer parallax hero
    Marquee.tsx        Capability marquee
    Story.tsx          Parallax image columns + stats
    Services.tsx       Interactive expanding service rows
    Portfolio.tsx      Horizontal-scroll portfolio gallery
    Process.tsx        "The New Path Way" framework
    Quote.tsx          Scroll-revealed client testimonial
    Contact.tsx        Contact form + corporate offices
    Footer.tsx         Footer with giant logotype
public/
  img/                 Custom on-brand construction imagery
gen_images.py          Script that generated the imagery (optional)
```

## Notes

- All content (story, services, stats, offices, contact details, license #)
  is taken from the client's existing newpathconstruction.com site.
- Imagery is bundled locally so the site has no external image dependencies.
  To swap in real project photos, replace files in `public/img/` keeping the
  same filenames, or update the `src` paths in the components.
- Fonts (Bricolage Grotesque, Hanken Grotesk) load from Google Fonts CDN.

## Tech

Next.js · Tailwind CSS · Framer Motion · Lenis
