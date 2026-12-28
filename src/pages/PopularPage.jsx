import React, { useEffect } from 'react'
import { data } from '../data/index.js'
import SiteCard from '../components/SiteCard.jsx'

export default function PopularPage() {
  useEffect(() => {
    document.title = 'Popular Websites — Yelvo'
  }, [])

  const featured = data.websites.filter((site) => site.featured)

  return (
    <main className="wrap section category-page page-standalone">
      <div className="category-hero">
        <p className="kicker">Popular</p>
        <h1 className="display category-giant">Popular Websites</h1>
        <p className="lede">
          A short list of widely used websites people already trust. Every card
          uses the site’s real name and icon.
        </p>
        <p className="category-meta">
          <strong>{featured.length}</strong> featured websites
        </p>
      </div>
      <div className="grid three">
        {featured.map((site) => (
          <SiteCard key={site.url} site={site} />
        ))}
      </div>
    </main>
  )
}