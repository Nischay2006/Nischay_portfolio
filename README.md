# Nischay Mehta — Developer Portfolio

Bold, interactive developer portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and HTML5 Canvas engines.

## Highlights

- **Profile Explore Gate:** Opens first with Nischay's portrait (`/api/profile-photo`) and an **Explore** trigger that morphs dynamically into the full portfolio.
- **Bold Midnight Obsidian, Cobalt & Gold Theme:** High-contrast `#070812` backdrop with `#3B82F6` Cobalt and `#F59E0B` Gold accents.
- **Continuous Moving Wave Background (`DynamicBackgroundCanvas`):** Flowing 60fps harmonic wave mesh, aurora glows, and drifting star nodes that warp around the cursor.
- **Interactive Cursor Texture Engine (`InteractiveCursorCanvas`):** Moving your mouse weaves luminous particle trails; clicking anywhere bursts concentric ripple textures and sparks.
- **Cursor-Down Auto-Showcase (`CursorAutoScroll`):** Placing the cursor near the bottom of the screen smoothly showcases every section automatically (toggleable anytime via `Auto-Showcase: ON / OFF`).
- **Resume PDF (`/api/resume`) & Email API (`/api/contact`):** Built-in PDF generation (`pdf-lib`) and direct inbox delivery via Web3Forms/Resend (with `mailto:` fallback).

## Deployment Note

- Your uploaded portrait JPEG is served locally right away via `/api/profile-photo`. Before deploying to Vercel, also copy your image to `public/images/profile.jpg`.
- Optionally place your PDF at `public/resume.pdf`.

## Commands

```bash
npm install
npm run typecheck
npm run build
npm run dev
```
