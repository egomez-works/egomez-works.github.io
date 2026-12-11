# egomez-works.github.io

Static bilingual portfolio and CV built with **Astro** and **Tailwind CSS**, designed for both humans and AI agents from a single JSON source of truth.

## Features

- **Single source of truth (`src/data/*.json`)**: Edit structured JSON files and automatically generate `public/cv-en.md`, `public/cv-es.md`, and `public/llms.txt` on every `dev` and `build`.
- **Bilingual (EN default / ES optional)**: Static routes (`/`, `/cv`, `/projects`, `/contact` and `/es/...`) with zero runtime translation overhead and safe Spanish → English fallback.
- **Seasonal theme matrix (4 seasons × 2 modes)**: `winter`, `spring`, `summer`, and `autumn` in both `light` and `dark` modes via CSS custom properties (`html[data-theme][data-season]`), automatic date detection, `prefers-color-scheme` support, subtle CSS-only seasonal ambience respecting `prefers-reduced-motion`, and a discrete season preview selector in the footer.
- **GitHub Pages ready**: Automated build and deployment via `.github/workflows/deploy.yml` on every push to `main`.

## Updating Content

Replace the placeholder data in `src/data/`:

- `src/data/profile.json` — Name, role, tagline, summary, location, availability, contact links.
- `src/data/experience.json` — Work history, education, certifications, spoken languages.
- `src/data/skills.json` — Categorized skills.
- `src/data/projects.json` — Project catalog and featured flags.
- `src/data/ui.json` — UI labels and metadata.

All translatable fields use `{ "en": "...", "es": "..." }`. Leaving `es` empty automatically falls back to `en`.

## Local Commands

```bash
npm install
npm run dev          # Generates Markdown CV + llms.txt and starts dev server
npm run build        # Generates Markdown CV + llms.txt and builds dist/
npm run preview      # Previews the built static site locally
npm run check        # Runs Astro & TypeScript diagnostics
```
