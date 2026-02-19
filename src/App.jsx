import { useState, useEffect, useCallback } from 'react'
import './App.css'

// Pool of CORS-enabled public quote APIs with response normalizers
const APIS = [
  {
    url: 'https://zenquotes.io/api/random',
    normalize: (d) => ({ content: d[0].q, author: d[0].a }),
  },
  {
    url: 'https://dummyjson.com/quotes/random',
    normalize: (d) => ({ content: d.quote, author: d.author }),
  },
  {
    url: 'https://api.breakingbadquotes.xyz/v1/quotes',
    normalize: (d) => ({ content: d[0].quote, author: d[0].author }),
  },
  {
    url: 'https://ron-swanson-quotes.herokuapp.com/v2/quotes',
    normalize: (d) => ({ content: d[0], author: 'Ron Swanson' }),
  },
]

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5)
}

async function fetchQuoteFromPool() {
  const ordered = shuffle(APIS)
  for (const api of ordered) {
    try {
      const res = await fetch(api.url)
      if (!res.ok) continue
      const data = await res.json()
      return api.normalize(data)
    } catch {
      // try next
    }
  }
  throw new Error('All APIs failed')
}

export default function App() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [fade, setFade] = useState(true)

  useEffect(() => {
    fetchQuoteFromPool()
      .then(result => {
        setQuote(result)
        setTimeout(() => setFade(true), 50)
      })
      .catch(() => setError('Could not load a quote. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  const handleNew = useCallback(() => {
    setLoading(true)
    setError(null)
    fetchQuoteFromPool()
      .then(result => {
        setFade(false)
        setQuote(result)
        setTimeout(() => setFade(true), 50)
      })
      .catch(() => setError('Could not load a quote. Please try again.'))
      .finally(() => setLoading(false))
  }, [])

  const tweetUrl = quote
    ? `https://twitter.com/intent/tweet?text=${encodeURIComponent(`"${quote.content}" — ${quote.author}`)}`
    : '#'

  return (
    <div className="page">
      <div className={`card ${fade ? 'visible' : ''}`}>
        <div className="quote-icon">"</div>

        {error && <p className="error">{error}</p>}

        {!error && (
          <>
            <p className="quote-text">
              {loading ? <span className="skeleton" /> : quote?.content}
            </p>
            <p className="quote-author">
              {loading ? <span className="skeleton short" /> : quote && `— ${quote.author}`}
            </p>
          </>
        )}

        <div className="actions">
          <button onClick={handleNew} disabled={loading} className="btn primary">
            {loading ? 'Loading…' : 'New Quote'}
          </button>
          <a
            href={tweetUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`btn twitter ${!quote ? 'disabled' : ''}`}
          >
            Tweet
          </a>
        </div>
      </div>
    </div>
  )
}
