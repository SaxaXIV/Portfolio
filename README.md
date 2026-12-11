# SAXA XIV — The Experience Collection

Interactive collectible-card portfolio for **Joshua Kyle C. Dimayuga** (*Web Developer · UI/UX Designer · Quality Assurance Tester · Creative Professional · Certified Coffee Master · Professional Animator*).

Designed with Swiss hairline editorial typography, scroll-driven tonal shifts (`theme-1` Swiss paper -> `theme-2` Warm Stone & Slate-Teal -> `theme-3` Warm Cream & Crimson -> `theme-collection` Museum Stone), and an interactive 14-card sealed trading-card archive culminating in the unlockable **THE GOLDEN XIV** card.

## Tech Stack

- **Framework:** React 18 + Vite 6
- **Styling:** Tailwind CSS 3 + CSS variable theme tokens (`--bg-page`, `--bg-surface`, `--ink-primary`, `--ink-muted`, `--gold-collector`, `--gold-foil`)
- **Typography:** Instrument Serif, DM Sans, IBM Plex Mono
- **Motion & Smooth Scrolling:** GSAP + ScrollTrigger + Lenis (disabled automatically under `prefers-reduced-motion`)
- **Icons:** Lucide React

---

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production build to dist/
npm run preview  # Preview built production bundle locally (port 4173)
```

---

## Personal Photos, Screenshots & Résumé Assets

All verified media files are bundled from `src/assets/media/` via `src/data/assets.js` (`import.meta.glob`), alongside the downloadable ATS PDF résumé in `public/`:

- `src/assets/media/profile1.jpg` (Hero portrait cell, Card 01, Card 11)
- `src/assets/media/starbucks.jpg` (`( ABOUT ME )` spread, Card 04, Card 11)
- `src/assets/media/architecture1.jpg` (Card 11)
- `src/assets/media/guitar.jpg` (`( ABOUT ME )` spread, Card 11, Card 13)
- `src/assets/media/gaming.jpg` (Card 11, Card 13)
- `src/assets/media/sports.jpg` (Card 13)
- `src/assets/media/anime-marvel.jpg` (Card 13)
- `src/assets/media/bitebalance-desktop.png` & `src/assets/media/bitebalance-register.png` (Featured Work showcase, Card 08)
- `src/assets/media/resume-preview.png` (Card 12 front & dossier preview)
- `public/resume.pdf` (Single-page ATS PDF résumé with Techedify QA Internship, downloaded as `Joshua-Kyle-C-Dimayuga-Resume.pdf`)

Any additional `.jpg`, `.jpeg`, `.png`, or `.webp` photos placed in `src/assets/media/` appear automatically in **Card 11 — Through My Lens**.

---

## Configuring Contact Form Submission

Card 14 (`Let's Connect`) validates all fields with accessible error alerts and supports two submission modes without faking server responses:

1. **Default Mode (No Backend Configured):** Validates the draft cleanly and provides a clearly labeled **Email-Client (`mailto:`) Fallback**.
2. **Form Backend Mode (Recommended for Production):**
   - Create a `.env` file (see `.env.example`):
     ```env
     VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
     ```
   - Or configure `VITE_CONTACT_ENDPOINT` in your **Netlify** / **Vercel** Environment Variables (compatible with Formspree, Web3Forms, Basin, or any JSON `POST` endpoint).

---

## Deployment (Netlify & Vercel)

Both `netlify.toml` and `vercel.json` are preconfigured for Vite SPA routing.

### Netlify
1. Push this repository to GitHub (`SaxaXIV`).
2. Import the repository in Netlify (`Build command: npm run build`, `Publish directory: dist`).
3. *(Optional)* Add `VITE_CONTACT_ENDPOINT` under **Site configuration -> Environment variables**.

### Vercel
1. Import the repository in Vercel (framework preset: **Vite**).
2. Keep `npm run build` and `dist`.
3. *(Optional)* Add `VITE_CONTACT_ENDPOINT` in **Project Settings -> Environment Variables**.

### Post-Deployment SEO Checklist
Once your custom production domain is live:
- Uncomment and set `<link rel="canonical" href="https://your-domain/" />` in `index.html`.
- Update `public/sitemap.xml` (`<loc>`) and `public/robots.txt` (`Sitemap:`) with your production URL.
