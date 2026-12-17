# Ephraim Twum-Ampofo — Portfolio

A dark, animated developer and independent software portfolio built with React 19, TypeScript, Vite, GSAP ScrollTrigger, Lenis and Three.js. Fonts and images are served locally. All six project links point to the supplied public deployments; project imagery is captured from those sites, and the portrait is sourced from the supplied public Gravatar profile.

## Run locally

Use Node.js 20.19+ (or a current LTS release).

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite.

```sh
npm run build
npm run preview
```

## Deploy without a backend

- Vercel: import your Git repository, choose Vite, build command `npm run build`, output directory `dist`.
- Cloudflare Pages: the same build command and output directory.
- No environment variables, database, API keys or paid service are required by the portfolio. Confirm the host's applicable plan terms before publishing a business/promotional site.
- The contact form creates an inquiry draft in the visitor's email client or WhatsApp; it does **not** submit, store or transmit inquiries through a server. Visitors must review and send the draft. For in-site submissions, later integrate a free-tier form endpoint and spam protection, subject to its current terms.
- A custom domain is optional and not included. The unconfirmed social profiles are deliberately omitted.

## Maintain / refine in Antigravity

- `src/data.ts`: projects, services, live URLs, contact links.
- `src/main.tsx`: sections, motion choreography, project dialog and inquiry flow.
- `src/HeroArt.tsx`: procedural WebGL hero with CSS fallback.
- `src/style.css`: complete responsive visual system and reduced-motion treatment.
- `public/portrait.jpg`: supplied professional portrait.
- `public/projects/`: actual public project screenshots, captured December 17, 2026.
- `public/et.svg`: custom ET monogram.

The six projects are classified as supplied: VonTrade is under development; The Storefront Studio is commercial, with sales reported by the owner; Fieldwise, Ledgerwise, Slotwise and Stockwise are interactive demos. No invented client testimonials, revenue or metrics.

## Browser QA

Start the production preview first. The smoke script uses Playwright Core with a compatible Chromium installation:

```sh
CHROMIUM_PATH=/path/to/chromium npm run test:browser
```

On Windows set the environment variable using PowerShell: `$env:CHROMIUM_PATH = 'C:\path\to\chrome.exe'`. Screenshots are written to the ignored `qa-screenshots/` directory.

The WebGL artwork is lazy-loaded and falls back to CSS when reduced motion is requested or the renderer cannot initialize. The actual source portfolio is not dependent on a third-party runtime account.
