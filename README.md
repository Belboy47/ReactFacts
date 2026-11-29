# ReactFacts

A small introductory React project that presents facts about React in a component-based page. This repository is a snapshot of early front-end learning, rather than a production application.

## What it demonstrates

- JSX, functional components and composition
- A header with a local image asset and a main content component
- CSS styling and a React root rendered in Strict Mode
- Vite development tooling and ESLint

## Structure

- `src/index.jsx` — application entry point
- `src/App.jsx` — component composition
- `src/components/` — header, main content and an unused footer component
- `src/App.css` and `src/index.css` — styles

## Run locally

Use a Node.js version compatible with Vite 7 (20.19+ or 22.12+) and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The project also provides `npm run build` and `npm run lint`.

## Status

Historical learning project. The page is static and does not use a backend or application state. The current documentation describes the source; a fresh build was not performed during the portfolio review.
