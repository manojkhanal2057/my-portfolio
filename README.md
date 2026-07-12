# Manoj Khanal — Portfolio

A premium, minimal developer portfolio built with React (Vite), Tailwind CSS v4, and Framer Motion. Inspired by the design language of Apple, Stripe, Linear, and Vercel — dark, glass-surfaced, restrained, with a signature animated "code editor" hero panel.

## Stack

- **React 19 + Vite** — build tooling
- **Tailwind CSS v4** — styling via `@tailwindcss/vite`, design tokens defined in `src/index.css` (`@theme`)
- **Framer Motion** — scroll reveals, magnetic buttons, orbiting icons, page-load sequence
- **React Icons** — `react-icons/fi` (UI) and `react-icons/si` (tech logos)
- **EmailJS** — contact form submission

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # production build -> dist/
npm run preview   # preview the production build
```

## Before you deploy

1. **Contact form** — this project uses [EmailJS](https://www.emailjs.com). Create a free account, a service, and a template, then fill in the three constants at the top of `src/components/sections/Contact.jsx`:
   ```js
   const SERVICE_ID = 'YOUR_EMAILJS_SERVICE_ID';
   const TEMPLATE_ID = 'YOUR_EMAILJS_TEMPLATE_ID';
   const PUBLIC_KEY = 'YOUR_EMAILJS_PUBLIC_KEY';
   ```
   Until these are set, submissions fail gracefully and point visitors to your email link instead.

2. **Resume** — drop your real PDF into `public/resume/Manoj-Khanal-Resume.pdf` (the download links in the navbar and hero already point here).

3. **Real content** — `src/constants/data.js` holds every piece of copy: profile info, stats, skills, projects, experience, and services. Swap in your real project links, GitHub/LinkedIn URLs, and email.

4. **Favicon / OG meta** — `public/favicon.svg` and the meta tags in `index.html` are placeholders; update them if you want custom social preview cards.

## Project structure

```
src/
  components/
    ui/         reusable primitives (GlassCard, MagneticButton, Reveal, cursor, ambient bg, hero code panel, project card)
    sections/   page sections (Navbar, Hero, About, Skills, Projects, Experience, Services, Contact, Footer)
  constants/    all site copy and data
  hooks/        useCursor, useActiveSection
  index.css     design tokens + global styles (incl. light-mode override)
  App.jsx
  main.jsx
```

## Design notes

- Colors, spacing, and type all derive from CSS custom properties in `src/index.css` under `@theme`, exposed as Tailwind utilities (`bg-bg`, `text-text-dim`, `border-border`, etc.) — the navbar's theme toggle works by swapping these variables via a `.light-mode` class on `<html>`.
- The hero's signature element is a typed-out `developer.js` code panel with tech icons orbiting it, tying the visual language directly to the subject (a developer), rather than a generic illustration.
- Section eyebrows use a code-comment style (`// 01  about`) instead of decorative numbering, echoing the developer's own vernacular.
- Reduced motion is respected globally via `prefers-reduced-motion`.
