# Chandini — Developer Portfolio

A responsive dark navy/blue React + Vite portfolio with animated sections, project filtering, skills, experience, certifications and contact links.

## Requirements

Use Node.js 18.18+ (Node.js 20 LTS is recommended) and npm.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually http://localhost:5173).

## Production build

```bash
npm run build
npm run preview
```

The production-ready site is generated in `dist/`.

## Personalize before publishing

1. Open `src/data.js`.
2. Replace `profile.email`, `profile.github` and `profile.linkedin` with your real links.
3. Add your resume PDF as `public/Chandini-Resume.pdf` (or change `profile.resume`).
4. Add repository URLs in each project's `repo` field.
5. Verify every project description, technology stack and status against the current implementation. The CMS, SUTRA and Job Portal cards intentionally use broad starter copy where detailed specifications were not available.
6. For projects without a public demo, keep `demo` empty; the site will show “Preview coming soon”.

## Deploy on Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Framework preset: **Vite**.
4. Build command: `npm run build`.
5. Output directory: `dist`.
6. Deploy.

No environment variables or backend are required for this static portfolio.
