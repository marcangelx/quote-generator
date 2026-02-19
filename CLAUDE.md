---
name: quote-generator
description: |
  Agent guidance for the Random Quote Generator web app.
  React + Vite frontend that fetches quotes from a pool of public APIs.
version: 1.0.0
category: frontend
tags:
  - react
  - vite
  - javascript
  - public-api
---

## Project Intent & Context
A single-page React app that displays random quotes fetched from multiple public quote APIs.
Uses a fallback pool strategy — APIs are shuffled and tried in order until one succeeds.
No backend, no API keys required.

---

## Stack
- **Framework:** React 18 + Vite
- **Language:** JavaScript (JSX)
- **Styling:** Plain CSS (`App.css`)
- **APIs:** Pool of CORS-enabled public quote APIs (see `src/App.jsx`)

---

## Key Conventions

### API Pool (`src/App.jsx`)
Each API entry has:
- `url` — fetch endpoint
- `normalize(data)` — maps the raw response to `{ content, author }`

To add a new API, append an object to the `APIS` array with those two fields.

### State Shape
| State | Purpose |
|-------|---------|
| `quote` | `{ content, author }` — currently displayed quote |
| `loading` | `true` while fetching |
| `error` | Error message string or `null` |
| `fade` | Controls CSS fade transition on quote change |

---

## Dev Commands
```bash
npm run dev      # Start dev server (localhost:5173)
npm run build    # Production build
npm run preview  # Preview production build
```

---

## Operational Rules
- Do not hard-code a single API — always use the pool strategy for resilience.
- Keep all logic in `src/App.jsx` unless complexity warrants extraction.
- Do not introduce a build-time backend or proxy unless explicitly requested.
- Prefer CSS transitions over JS animation libraries.
