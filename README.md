# Pascal Obiwumma — Portfolio

Personal portfolio of **Pascal Obiwumma**, full-stack developer based in Abuja, Nigeria.

Live: [pascal-obiwumma.vercel.app](https://pascal-obiwumma.vercel.app)

## Built with

- **Next.js 16** (App Router) and **React 19**
- **TypeScript**
- **Tailwind CSS v4** with a custom "terminal" design system (JetBrains Mono + Geist)
- **Framer Motion** for scroll and entrance animations (respects reduced-motion settings)
- **Web3Forms** for the contact form

## Features

- Sections: hero, about, featured work, experience, stack and contact
- Mobile menu with active-section highlighting
- Generated social preview image (`opengraph-image.tsx`), sitemap, robots file and structured data for search engines
- Accessible: skip link, labelled icon links, keyboard focus styles

## Editing content

All text lives in [`src/app/data/content.ts`](src/app/data/content.ts): profile, about, projects, experience and stack.
To add a project, add an entry to `PROJECTS` and put its screenshot in `public/`.

## Running locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).
