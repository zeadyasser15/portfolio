# Zeyad Yasser — Portfolio

Built with **Next.js 16** (App Router), **Tailwind CSS v4**, and **Framer Motion**.

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Build for production

```bash
npm run build
npm run start
```

## Deploy

Easiest path is [Vercel](https://vercel.com) — connect the GitHub repo (or run `npx vercel`) and it deploys automatically. Netlify and any Node host also work.

## Editing content

Everything text-based (name, bio, skills, projects, certifications, contact links) lives in one file:

```
lib/data.ts
```

Update the values there — no need to touch the components. A few fields are marked `// TODO` and should be replaced with your real links:

- `profile.email`
- `profile.linkedin`
- `profile.github`

## Replacing the photo

Drop a new image into `public/images/` and update `profile.photo` in `lib/data.ts`. Keep it under ~500KB (JPEG/WebP, roughly 900px wide is plenty) so the page stays fast.

## Structure

```
app/
  layout.tsx         → fonts + global metadata
  page.tsx            → assembles all sections
  globals.css          → design tokens (colors, grid background)
components/
  Nav.tsx             → fixed nav bar
  Hero.tsx             → animated terminal + headline
  About.tsx             → access-badge card + bio
  Skills.tsx             → skill category cards
  Projects.tsx            → project case files
  Certifications.tsx       → certification log
  Contact.tsx                → contact links
  Footer.tsx
lib/
  data.ts                   → all editable content
```
