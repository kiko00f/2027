# Fátima — A New Year, A New Chapter

A small, static New Year gift for فاطمة. The experience opens a paper envelope, then walks through the Iraqi Arabic greeting scene by scene before ending on a bouquet illustration.

## Stack and structure

- React 19, TypeScript, and Vite
- Preloaded local IBM Plex Sans Arabic font; system serif fallbacks keep the English accents lightweight
- Hand-drawn SVG illustrations and CSS motion
- One scene controller in `src/App.tsx`; all personal copy and editable experience text lives in `src/config/greeting.ts`

```text
public/                 favicon and social preview artwork
src/
  components/           envelope, floral, medical, and bouquet illustrations
  config/greeting.ts    recipient, year, copy, scene order, highlights, music path
  hooks/                single-track audio controller with Web Audio fallback
  App.tsx               scene flow and accessible controls
  styles.css            responsive design system and motion
```

## Run locally

```sh
npm install
npm run dev
```

Create the static production build and preview it locally:

```sh
npm run build
npm run preview
```

## Edit the greeting

Change `recipient`, `year`, scene order, exact paragraphs, highlights, final message, button labels, and music path in `src/config/greeting.ts`. The app renders the scenes in the order of the `scenes` array. The approved Iraqi Arabic wording is kept there in one place. The shared color and spacing tokens are the CSS custom properties at the top of `src/styles.css`.

## Music

The default sound is a quiet, original Web Audio arrangement: a soft bell-like phrase over slowly changing sustained chords. It starts after the open button is pressed, keeps playing between scenes, and fades when paused or replayed. The tones are synthesized locally, so the music does not need a network request or audio file.

To use a local licensed audio file, put it under `public/assets/audio/` and set `musicSource` in `src/config/greeting.ts` to its public path, for example `/assets/audio/quiet-piano.mp3`. The audio button uses that file in a single looping player; it fades in after the open button is pressed.

## Free static deployment

- **Vercel:** import the repository, keep the default Vite preset, and deploy the `dist` output.
- **Netlify:** set build command to `npm run build` and publish directory to `dist`.
- **Cloudflare Pages:** use `npm run build` and set the build output directory to `dist`.
- **GitHub Pages:** run the build and publish the contents of `dist`; `base: './'` keeps asset paths relative.

Before building a public copy, set `VITE_SITE_URL` to its full origin in the hosting environment or a local `.env.production` file. The Vite HTML transform then changes the Open Graph and Twitter preview image paths to absolute URLs. `.env.example` shows the format. Replace the example with the actual deployment origin; no production domain is assumed here.

The link preview source artwork is `public/social-preview.svg`; `public/social-preview.png` is the 1200 × 630 raster image used by Open Graph and Twitter metadata. If you change the recipient or year, update the name/year in that SVG and export it again at 1200 × 630 to refresh the PNG.

## Accessibility and behavior

The document uses Arabic and RTL, scenes advance only when the visitor presses the continue control, the pause scene offers a separate reveal, and all movement responds to `prefers-reduced-motion`. Music is optional and starts only from a visitor action. All artwork is local SVG/CSS.

## Mobile performance

The opening message is present in the HTML before React starts, so a slow connection never shows a blank page. Only the local Arabic font is preloaded; the doctor and finale artwork load with their scenes. Audio starts after the opening tap has had a chance to paint and does not require a network request. A measured frame sampler reduces decorative motion after slow scenes and pauses CSS animations while the page is hidden.

Latest production-preview check (Chrome mobile emulation, Slow 4G): Lighthouse 12.8.2 scored Performance **99**, with LCP **1.6 s**, TBT **110 ms**, and CLS **0**. At 390 × 844, the 4× CPU run measured LCP **1.54 s**, a **104 ms** opening click, and about **131 KB** transferred for the document and initial resources. The 6× run measured LCP **1.56 s** and a **192 ms** opening click. After the frame sampler reduced motion to the lite tier, a 120-frame sample with audio on had a **16.7 ms** p95 interval and no frames over 24 ms. The main JavaScript bundle is **77.98 KB gzip**. These are browser-emulation results; no physical-device test was performed.
