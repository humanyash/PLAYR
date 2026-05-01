# PLAYR

PLAYR is a university-centered NIL execution platform where sponsors pick athletes with confidence, athletes deliver content reliably, and universities guide every deal.

This repository contains the marketing landing site and the in-product preview for sponsors, universities, and athletes.

> **Private preview.** This build is confidential and changes daily. Access is gated behind a password.

## Stack

- React 18 + TypeScript
- Vite 6
- React Router v6
- Tailwind CSS
- Framer Motion
- Lucide React icons

## Getting started

```bash
npm install
npm run dev
```

The dev server starts on `http://localhost:5173`.

### Other scripts

```bash
npm run build      # type-check + Vite production build into ./dist
npm run preview    # serve the production build locally
npm run lint       # run ESLint
```

## Project layout

```
src/
  assets/          static images (athlete portraits, logos, wordmark)
  components/      shared UI, shells, landing components
  lib/             data sources (athletes, logos, clips)
  routes/          page-level views grouped by surface (athlete / sponsor / university / auth)
  styles/          global Tailwind + design-token CSS
  App.tsx          route table
  main.tsx         entry — wraps the app in PasswordGate + ThemeProvider + Router
public/
  favicon.svg
  clips/           sample MP4s
```

## Access

A client-side password gate (`src/components/PasswordGate.tsx`) protects every route. Once unlocked the choice is held in `sessionStorage` until the tab is closed.

To rotate the password, edit the `PASSWORD` constant in `src/components/PasswordGate.tsx`.

## Deploy

The repo includes a `vercel.json` with the SPA rewrite required for client-side routing — connect the repo to Vercel and it will pick up the Vite build automatically. No environment variables required.

---

A Human venture.
