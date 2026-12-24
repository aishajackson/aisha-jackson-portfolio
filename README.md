# Aisha Jackson — Creative Engineering Portfolio

This is my personal site built with React + Vite. It has a home page and three perspectives, each with its own full-page color theme:

- `/engineer`: career history and selected builds
- `/creative`: personal experiments
- `/community`: organizations and volunteer roles

The design is described in [the design spec](docs/design/aisha-in-layers-design-spec.md).

## Tech Stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) dev server + build
- Plain CSS with custom properties, and self-hosted fonts

## Getting Started

```bash
pnpm install      # or npm / yarn
pnpm run dev      # starts Vite on http://localhost:5173
```

### Useful Commands

| Command            | Description                        |
| ------------------ | ---------------------------------- |
| `pnpm run dev`     | Start local dev server with HMR    |
| `pnpm run build`   | Type-check + bundle to `dist/`     |
| `pnpm run preview` | Serve the production build locally |
| `pnpm run lint`    | Run ESLint with the shared config  |

## Project Structure

```
src/
├── assets/                 # Images, logos + fonts
├── components/             # Shell, perspective pages + shared pieces
├── data/content.tsx        # Career, builds, community + social content
├── data/perspectives.ts    # Paths, headlines + intros for each page
├── hooks/                  # URL-based perspective routing
├── styles/theme.css        # Font faces + color tokens per perspective
└── App.tsx                 # Chooses the page for the current URL
```

Career, builds, community and social content lives in `src/data/content.tsx`; page headlines and intros live in `src/data/perspectives.ts`.

## Deployment

This portfolio is deployed to [Vercel](https://vercel.com) and automatically updates on every push to the `main` branch.

**Live Site:** https://aishaajackson.com

### Deploying Your Own

The site can be deployed to any static host (Netlify, Vercel, GitHub Pages, etc.):

1. Run `pnpm run build` to create the production bundle
2. Deploy the `dist/` folder to your hosting provider

For Vercel specifically:
- The project includes a [`vercel.json`](vercel.json) configuration file
- Automatic deployments are enabled via GitHub integration
- Preview deployments are created for all pull requests

---

Questions or ideas? Open an issue or reach out on [LinkedIn](https://www.linkedin.com/in/aishajackson). Thanks for visiting! 🙌
