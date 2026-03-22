# Wojak PFP Generator

A polished Next.js + Tailwind starter for a layer-based Wojak avatar website.

## Features

- Home page
- Generate page
- Gallery page
- Layer-based Wojak SVG builder
- PNG export in browser
- SVG download
- Local gallery via localStorage
- Easy to extend with more hats, faces and accessories

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

## Main files

- `app/page.tsx` — landing page
- `app/generate/page.tsx` — builder page
- `app/gallery/page.tsx` — local gallery page
- `components/WojakBuilder.tsx` — controls, export, save logic
- `components/GalleryClient.tsx` — gallery UI
- `lib/wojak.ts` — SVG trait generation
- `lib/types.ts` — shared types

## Good next upgrades

- Add hair styles
- Add hoodie / chain / cigarette / earrings
- Add rarity system
- Add public gallery with Supabase or Firebase
- Add AI upload-to-Wojak mode
- Add wallet connect / mint page
