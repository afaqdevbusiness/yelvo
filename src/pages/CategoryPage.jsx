import React, { useEffect, useMemo, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { data } from '../data/index.js'
import { getSubcategoriesFor } from '../lib/utils.js'
import { Icon } from '../lib/icons.jsx'
import Field from '../components/Field.jsx'
import SiteCard from '../components/SiteCard.jsx'

export default function CategoryPage({ setQuery }) {
  const { slug } = useParams()
  const [subFilter, setSubFilter] = useState('all')

  useEffect(() => {
    setSubFilter('all')
  }, [slug])

  const item = data.categories.find((c) => c.id === slug)

  useEffect(() => {
    document.title = item ? `${item.name} — Yelvo` : 'Category not found — Yelvo'
  }, [item])

  const allSites = useMemo(
    () => data.websites.filter((s) => s.category === slug),
    [slug]
  )

  const subs = useMemo(() => (item ? getSubcategoriesFor(item) : []), [item])

  const results = useMemo(
    () =>
      allSites.filter(
        (site) =>
          !subFilter || subFilter === 'all' || site.subcategory === subFilter
      ),
    [allSites, subFilter]
  )

  if (!item) {
    return (
      <main className="wrap section category-page page-standalone">
        <div className="category-hero">
          <Link className="back category-back" to="/">
            <Icon name="left" size={16} /> Back to home
          </Link>
          <p className="kicker">Category</p>
          <h1 className="display category-giant">Category not found</h1>
          <p className="lede">That collection is not in the Yelvo directory.</p>
          <p style={{ marginTop: '1.5rem' }}>
            <Link className="btn btn-ink" to="/">Back to home</Link>
          </p>
        </div>
      </main>
    )
  }

  const total = allSites.length
  const label = total === 1 ? 'website' : 'websites'

  return (
    <main className="wrap section category-page page-standalone">
      <div className="category-hero">
        <Link className="back category-back" to="/">
          <Icon name="left" size={16} /> Back to home
        </Link>
        <p className="kicker">Category</p>
        <h1 className="display category-giant">{item.name}</h1>
        <p className="lede">{item.description}</p>
        <p className="category-meta">
          <strong>{total}</strong> {label} in this collection
        </p>

        <div className="category-search-wrap">
          <Field
            id="category-search"
            value=""
            onChange={(val) => {
              if (val.trim()) setQuery(val)
            }}
            placeholder={`Search in ${item.name} or anywhere...`}
            label="Search websites"
          />
        </div>

        <div className="subcat-bar" role="tablist" aria-label="Sub-categories">
          <button
            className={`subcat-pill${subFilter === 'all' ? ' is-active' : ''}`}
            type="button"
            onClick={() => setSubFilter('all')}
          >
            All<span>{total}</span>
          </button>
          {subs.map((sub) => {
            const c = allSites.filter((s) => s.subcategory === sub).length
            return (
              <button
                key={sub}
                className={`subcat-pill${subFilter === sub ? ' is-active' : ''}`}
                type="button"
                onClick={() => setSubFilter(sub)}
              >
                {sub}<span>{c}</span>
              </button>
            )
          })}
        </div>
      </div>

      <div className="category-body" aria-live="polite" id="category-slot">
        {results.length > 0 ? (
          <div className="grid three">
            {results.map((site) => (
              <SiteCard key={site.url} site={site} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <h3>No websites found</h3>
            <p>No websites in {item.name} for this filter.</p>
          </div>
        )}
      </div>
    </main>
  )
}