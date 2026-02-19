# Random Quote Generator

A React web app that displays random quotes from multiple public APIs, with a fade transition, tweet button, and resilient multi-API fallback strategy.

## Features

- Fetches quotes from a pool of 4 public APIs — shuffled on every request for variety
- Automatic fallback: if one API fails (CORS, rate limit, downtime), the next is tried
- Smooth fade transition between quotes
- Tweet button to share the current quote on Twitter/X
- Skeleton loader while fetching
- No API keys required

## Tech Stack

- [React 18](https://react.dev/)
- [Vite](https://vite.dev/)
- Plain CSS

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build      # Output to /dist
npm run preview    # Preview the production build locally
```

## API Pool

Quotes are fetched from these CORS-enabled public APIs (tried in random order):

| API | Format |
|-----|--------|
| [ZenQuotes](https://zenquotes.io/) | `[{q, a}]` |
| [DummyJSON](https://dummyjson.com/docs/quotes) | `{quote, author}` |
| [Breaking Bad Quotes](https://breakingbadquotes.xyz/) | `[{quote, author}]` |
| [Ron Swanson Quotes](https://github.com/jamesseanwright/ron-swanson-quotes) | `[string]` |

To add a new API, append an entry to the `APIS` array in `src/App.jsx`:

```js
{
  url: 'https://your-api.com/random',
  normalize: (d) => ({ content: d.text, author: d.author }),
}
```

## Project Structure

```
quote-generator/
├── public/
├── src/
│   ├── App.jsx       # Main component + API pool logic
│   ├── App.css       # All styles
│   └── main.jsx      # React entry point
├── index.html
└── CLAUDE.md         # AI agent guidance
```

## License

MIT
