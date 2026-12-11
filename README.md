# SAXA XIV — The Experience Collection

Interactive collectible-card portfolio for **Joshua Kyle C. Dimayuga** (*Web Developer · UI/UX Designer · Quality Assurance Tester · Creative Professional · Certified Coffee Master · Professional Animator*).

## Tech Stack

- **Framework:** React 18 + Vite 6
- **Styling:** Tailwind CSS 3 + custom CSS tokens (`#080808` obsidian, `#111111` charcoal, `#191919` card surface, `#F5C400` primary gold)
- **Typography:** Space Grotesk, Inter, Instrument Serif, IBM Plex Mono
- **Animations:** GSAP + ScrollTrigger (with `prefers-reduced-motion` support)
- **Icons:** Lucide React

---

## Local Development & Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Production build to dist/
npm run preview  # Preview built production bundle locally
```

---

## Adding Your Personal Photos & Résumé Assets

The repository started empty without existing image files, so the portfolio uses a safe auto-discovery loader (`src/data/assets.js` via `import.meta.glob`) and renders crisp black-and-gold architectural placeholders without triggering 404 errors.

To display your real personal photographs:

1. Create the folder `src/assets/media/` (if not already present).
2. Drop your original files using these exact filenames:
   - `src/assets/media/profile1.jpg` (used in Card 01 & Card 11)
   - `src/assets/media/starbucks.jpg` (used in Card 04 & Card 11)
   - `src/assets/media/architecture1.jpg` (used in Card 11)
   - `src/assets/media/resume-preview.png` (used in Card 12)
   - Any extra `.jpg` / `.png` / `.webp` photos placed in `src/assets/media/` also appear automatically in **Card 11 — Through My Lens**.
3. Replace `public/resume.pdf` with your personal PDF résumé (keeping the filename `resume.pdf`). The currently bundled `public/resume.pdf` was generated strictly from the verified credentials in your project brief.

---

## Configuring Contact Form Submission

Card 14 (`Let's Connect`) supports two modes:

1. **Default Mode (No Backend Configured):** Validates all fields cleanly and presents a clearly labeled **Email-Client (`mailto:`) Fallback** without faking a server response.
2. **Form Backend Mode (Recommended for Production):**
   - Create a `.env` file (see `.env.example`):
     ```env
     VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id
     ```
   - Or set `VITE_CONTACT_ENDPOINT` in your **Netlify** / **Vercel** Environment Variables dashboard (works with Formspree, Web3Forms, Basin, or any JSON `POST` endpoint).

---

## Deployment (Netlify & Vercel)

Both `netlify.toml` and `vercel.json` are preconfigured for single-page routing.

### Netlify
1. Push this repository to GitHub (`SaxaXIV`).
2. Import the repository in Netlify (`Build command: npm run build`, `Publish directory: dist`).
3. (Optional) Add `VITE_CONTACT_ENDPOINT` under **Site configuration -> Environment variables**.

### Vercel
1. Import the repository in Vercel (framework preset: **Vite**).
2. Keep `npm run build` and `dist`.
3. (Optional) Add `VITE_CONTACT_ENDPOINT` in **Project Settings -> Environment Variables**.

### Post-Deployment SEO Checklist
Once your live domain is active, update:
- Uncomment and set `<link rel="canonical" href="https://your-domain/" />` in `index.html`.
- Update `public/sitemap.xml` `<loc>` and `public/robots.txt` `Sitemap:` with your production URL.
