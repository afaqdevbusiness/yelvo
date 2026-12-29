import React, { useEffect, useMemo, useRef } from 'react'
import { searchSmart } from '../lib/utils.js'
import Field from './Field.jsx'
import SiteCard from './SiteCard.jsx'

export default function SearchResults({ query, setQuery }) {
  const inputRef = useRef(null)
  const smart = useMemo(() => searchSmart(query), [query])

  // Scroll to top & keep typing focus continuous when switching from hero/category field
  useEffect(() => {
    window.scrollTo(0, 0)
    const el = inputRef.current
    if (el) {
      el.focus()
      const len = el.value.length
      try {
        el.setSelectionRange(len, len)
      } catch {
        // ignore
      }
    }
  }, [])

  useEffect(() => {
    document.title = smart.query
      ? `Search: ${smart.query} — Yelvo`
      : 'Yelvo — Every website you need'
  }, [smart.query])

  return (
    <main className="wrap section search-page page-standalone">
      <div className="search-hero">
        <p className="kicker">{smart.isExact ? 'Exact Match' : 'Search'}</p>
        <h1 className="display search-giant">
          {smart.isExact ? 'Exact Website Found' : 'Search Results'}
        </h1>

        <div className="search-field-wrap">
          <Field
            id="search-page-input"
            value={query}
            onChange={setQuery}
            placeholder="Type website name (1st, 2nd, 3rd character...)"
            label="Search websites"
            inputRef={inputRef}
          />
        </div>

        <div className="search-meta-row">
          <p className="category-meta">
            <strong>{smart.isExact ? smart.results.length : smart.total}</strong>{' '}
            {smart.isExact
              ? smart.results.length === 1
                ? 'exact website'
                : 'exact websites'
              : smart.total === 1
              ? 'website'
              : 'websites'}{' '}
            for “{smart.query}”
          </p>

          <button
            className="btn btn-ghost search-clear-btn"
            type="button"
            onClick={() => setQuery('')}
          >
            Clear &amp; Back
          </button>
        </div>

        {!smart.isExact && smart.results.length > 0 && smart.query.length >= 3 && (
          <p className="search-hint">
            Showing closest spelling &amp; partial matches. Type the full exact name to isolate the website.
          </p>
        )}
      </div>

      <div className="search-body" aria-live="polite">
        {smart.results.length > 0 ? (
          <>
            <div
              className={`search-grid${
                smart.isExact || smart.results.length === 1
                  ? ' is-centered-single'
                  : ''
              }`}
            >
              {smart.results.map((site) => (
                <SiteCard key={site.url} site={site} />
              ))}
            </div>

            {!smart.isExact && smart.total > smart.results.length && (
              <p className="search-limit-note">
                Showing top {smart.results.length} of {smart.total} matches — type more characters to narrow down.
              </p>
            )}
          </>
        ) : (
          <div className="empty search-empty">
            <h3>No website found</h3>
            <p>
              Nothing matches “{smart.query}”. Try typing the first few letters or
              check the spelling.
            </p>
          </div>
        )}
      </div>
    </main>
  )
}