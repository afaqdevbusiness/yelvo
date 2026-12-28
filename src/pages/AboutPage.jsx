import React, { useEffect } from 'react'
import { data } from '../data/index.js'

export default function AboutPage() {
  useEffect(() => {
    document.title = 'About — Yelvo'
  }, [])

  const totalSites = data.websites.length

  return (
    <main className="wrap section category-page page-standalone">
      <div className="category-hero">
        <p className="kicker">About Yelvo</p>
        <h1 className="display category-giant">About Yelvo</h1>
        <p className="lede">
          Yelvo keeps every useful link in one editable file, so the collection
          can grow without a redesign.
        </p>
        <p className="category-meta">
          <strong>{totalSites}+</strong> curated links ·{' '}
          <strong>{data.categories.length}</strong> categories
        </p>
      </div>

      <div className="about-modern">
        <div className="about-copy-modern center-copy">
          <div className="about-badge-row">
            <span className="about-badge">About Yelvo</span>
            <span className="about-meta-pill">{totalSites}+ curated links</span>
          </div>
          <h2>
            Stop searching.
            <br />
            Start discovering.
          </h2>
          <p>{data.brand.about}</p>
          <div className="about-highlights">
            <div className="about-stat">
              <strong>{data.categories.length}</strong>
              <span>Curated categories</span>
            </div>
            <div className="about-stat">
              <strong>{totalSites}+</strong>
              <span>Hand-checked tools</span>
            </div>
            <div className="about-stat">
              <strong>100%</strong>
              <span>Free to browse</span>
            </div>
          </div>
        </div>

        <aside className="about-dev-modern">
          <div className="dev-card-top">
            <span className="dev-kicker">Developer</span>
            <span className="dev-tag">Andro Nexa</span>
          </div>
          <div className="dev-card-main">
            <h3 className="dev-name-modern">{data.brand.developer}</h3>
            <p className="dev-role-modern">Co-founder of Andro Nexa</p>
          </div>
          <p className="dev-note-modern">
            Yelvo keeps every link in one editable file, so the collection can
            grow without a redesign.
          </p>
        </aside>
      </div>
    </main>
  )
}