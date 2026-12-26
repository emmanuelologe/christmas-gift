# Eat For Me — Christmas Gift Experience

A warm, editorial, mobile-first single-page digital Christmas card built with Vite, React, TypeScript, Tailwind CSS, and Framer Motion, deployed statically to GitHub Pages.

## Local Development

```bash
npm install
npm run dev
```

Typecheck and build for production:

```bash
npx tsc --noEmit
npm run build
```

To preview a GitHub Pages project subpath build locally:

```bash
npx vite build --base=/your-repo-name/
```

## Asset Checklist

Drop your real files into the folders under `public/assets/`. Missing files gracefully render styled editorial placeholders until replaced.

- `public/assets/photos/` — Personal photos (recommended: **WebP**, ~1200px max edge). Match filenames to `src/data/memories.ts` (e.g., `01.webp`, `02.webp`, …).
- `public/assets/screenshots/` — Chat screenshots for the inspiration moments (e.g., `chat-1.webp`, `chat-2.webp`).
- `public/assets/logo/` — The **Eat For Me** logo (`PNG` or `SVG`, e.g., `logo.png`).
- `public/assets/music/` — Optional compressed `MP3` soundtrack (e.g., `theme.mp3`).

> Always use relative paths inside `src/data/` (e.g., `assets/photos/01.webp`). Never add a leading slash—the `assetUrl()` helper automatically prefixes `import.meta.env.BASE_URL` for GitHub Pages subpath hosting.

## Customization

### `src/data/siteConfig.ts`
Centralizes all page copy, links, and media paths:
- **Opening & Section Headings:** `openingEyebrow`, `openingHeadingLine1`, `openingHeadingLine2`, `openingSubtitle`, `galleryHeading`, `inspirationHeading`, `footerNote`.
- **Two-Part Conversation Story (`inspirationMoments`):** Edit each item's `label`, `screenshotPath`, `alt`, `date`, and subtle `rotation`.
- **Gift Reveal & Destination:** Update `destinationUrl` (opens in the same tab), `platformName`, `revealSubtitle`, `enterButtonLabel`, and `logoPath`.
- **Logo Contrast (`logoSurface`):**
  - `'ivory-card'` — renders the logo inside an elevated warm ivory card (best for dark-ink logos).
  - `'none'` — floats the logo directly over the glowing dark backdrop (best for light/white logos).
- **Optional Music:** Set `musicEnabled: true` and point `musicPath` to your MP3. Music never autoplays and hides cleanly if disabled or missing.

### `src/data/memories.ts`
Add, remove, or reorder as many photos as you like:
- `src`: Relative path under `public/` (e.g., `'assets/photos/01.webp'`).
- `aspectRatio`: `'3/4' | '4/5' | '1/1' | '4/3'` (prevents layout shift while lazy-loading).
- `size`: `'sm' | 'md' | 'lg'` for solo frames.
- `align`: `'left' | 'center' | 'right'` for solo frames.
- `rotation`: Subtle tilt clamped strictly between `-3.5` and `3.5`.
- `caption` *(optional)*: Omit for even matte print borders on all four sides; add a short note for a slightly deeper bottom lip.
- `pairWithNext` *(optional)*: Set `true` to place this photo side-by-side with the next one in a staggered pair.

## GitHub Pages Deployment

1. Push this repository to GitHub on the `main` branch.
2. Open **Repository Settings → Pages → Build and deployment → Source** and select **GitHub Actions**.
3. The included workflow (`.github/workflows/deploy.yml`) automatically runs on every push to `main` (and can also be triggered manually via **Actions → Deploy to GitHub Pages → Run workflow**). It sets `VITE_BASE_PATH="/${{ github.event.repository.name }}/"` so all assets resolve correctly on `https://<username>.github.io/<repo>/`.
