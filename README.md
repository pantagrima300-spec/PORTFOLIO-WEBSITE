# Agrima Pant — Portfolio

Personal portfolio built with React, TypeScript, Tailwind CSS v4, Framer Motion and Lucide.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview
```

## Edit content (no component changes needed)

| What | File |
| --- | --- |
| Name, contact, intro, About, Education | `src/content/profile.ts` |
| Featured projects / case studies | `src/content/projects.ts` |
| Experience & achievements | `src/content/experience.ts` |
| A–Z skills | `src/content/skills.ts` |
| More GitHub repositories | `src/content/repos.ts` |
| Photo | `public/images/agrima.webp` |
| CV | `public/cv/Agrima_Pant_CV.pdf` (replace the file, keep the name) |

**Screenshots:** put images in `public/projects/` and add `{ src: "projects/x.png", alt: "…" }` to a project's
`screenshots` array. The gallery appears automatically; with none, it is hidden.

## Deploy

`vite.config.ts` uses a relative base, so `dist/` works on Vercel, Netlify, GitHub Pages or any static host.
