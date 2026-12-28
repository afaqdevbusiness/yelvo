import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { data } from '../data/index.js'
import { search } from '../lib/utils.js'
import { Icon } from '../lib/icons.jsx'
import Field from '../components/Field.jsx'
import SiteCard from '../components/SiteCard.jsx'
import CategoryMarquee from '../components/CategoryMarquee.jsx'

function KineticHero({ text }) {
  let index = 0
  return text.split(' ').map((word, wi) => {
    const chars = word.split('').map((ch) => {
      const i = index++
      return (
        <span key={i} className="kinetic-char" style={{ '--i': i }}>
          {ch}
        </span>
      )
    })
    index += 2
    return (
      <span key={wi} className="kinetic-word">
        {chars}
      </span>
    )
  })
}

export default function HomePage({ query, setQuery }) {
  useEffect(() => {
    document.title = 'Yelvo — Every website you need'
  }, [])

  const trimmed = query.trim()
  const results = trimmed ? search(trimmed) : []
  const totalSites = data.websites.length

  return (
    <main>
      <section className="wrap hero">
        <div className="hero-content">
          <h1 className="display display-giant">
            <KineticHero text="Every website you need. All in one place." />
          </h1>
          <p className="lede">
            Discover the best websites for work, learning, AI tools, finance,
            travel, health, home, and more. Everything organized in one simple
            place for every internet user.
          </p>
          <Field
            id="hero-search"
            value={query}
            onChange={setQuery}
            placeholder="Search jobs, AI, tools, travel..."
            label="Search websites, categories, and tags"
          />
          <div className="actions">
            <Link className="btn btn-ink" to="/categories">
              Explore categories
            </Link>
            <Link className="btn btn-ghost" to="/popular">
              Discover websites
            </Link>
          </div>
          <p className="meta">
            <strong>{totalSites}</strong> websites across{' '}
            <strong>{data.categories.length}</strong> categories
          </p>
        </div>
      </section>

      <CategoryMarquee />

      <div id="results-slot">
        {trimmed && (
          <section className="section" id="results" aria-live="polite">
            <div className="results-head">
              <div>
                <h2>Search results</h2>
                <p className="small muted" style={{ marginTop: '0.35rem' }}>
                  <strong>{results.length}</strong>{' '}
                  {results.length === 1 ? 'website' : 'websites'} for “
                  {trimmed}”
                </p>
              </div>
              <button
                className="btn btn-ghost"
                type="button"
                onClick={() => setQuery('')}
              >
                Clear
              </button>
            </div>
            {results.length > 0 ? (
              <div className="grid three">
                {results.map((site) => (
                  <SiteCard key={site.url} site={site} />
                ))}
              </div>
            ) : (
              <div className="empty">
                <h3>No websites found</h3>
                <p>
                  Nothing matches “{trimmed}”. Try jobs, AI, tools, or a website
                  name.
                </p>
              </div>
            )}
          </section>
        )}
      </div>

      <section className="wrap section home-section" id="yelvo-stats">
        <div className="stat-band">
          <div className="stat-block">
            <strong>{totalSites}+</strong>
            <span>Curated websites</span>
          </div>
          <div className="stat-block">
            <strong>{data.categories.length}</strong>
            <span>Categories</span>
          </div>
          <div className="stat-block">
            <strong>100%</strong>
            <span>Free forever</span>
          </div>
          <div className="stat-block">
            <strong>0</strong>
            <span>Sign-ups needed</span>
          </div>
        </div>
      </section>

      <section className="wrap section home-section" id="why-yelvo">
        <div className="home-intro">
          <p className="kicker">Why Yelvo</p>
          <h2>Built for every internet user</h2>
          <p>
            Yelvo brings together hand-checked websites for students, job seekers,
            freelancers, families, and everyday browsing — all in one simple
            place.
          </p>
        </div>
        <div className="home-benefits">
          <article className="benefit-card">
            <span className="benefit-icon"><Icon name="search" size={22} /></span>
            <h3>Instant search</h3>
            <p>Find websites by name, category, sub-category, description, or keyword.</p>
          </article>
          <article className="benefit-card">
            <span className="benefit-icon"><Icon name="security" size={22} /></span>
            <h3>Hand-checked links</h3>
            <p>Every website is reviewed for usefulness, reliability, and relevance.</p>
          </article>
          <article className="benefit-card">
            <span className="benefit-icon"><Icon name="learning" size={22} /></span>
            <h3>Made for everyone</h3>
            <p>Students, professionals, freelancers, families, and everyday users.</p>
          </article>
          <article className="benefit-card">
            <span className="benefit-icon"><Icon name="jobs" size={22} /></span>
            <h3>Career &amp; learning</h3>
            <p>Job boards, scholarship portals, courses, and skill platforms.</p>
          </article>
          <article className="benefit-card">
            <span className="benefit-icon"><Icon name="freelancing" size={22} /></span>
            <h3>Work &amp; productivity</h3>
            <p>Tools for freelancing, remote work, design, marketing, and tasks.</p>
          </article>
          <article className="benefit-card">
            <span className="benefit-icon"><Icon name="personal" size={22} /></span>
            <h3>No account needed</h3>
            <p>Zero sign-ups, zero paywalls. Visit trusted sites directly in a new tab.</p>
          </article>
        </div>
      </section>

      <section className="wrap section home-section" id="how-it-works">
        <div className="home-intro">
          <p className="kicker">How it works</p>
          <h2>Find a useful site in seconds</h2>
          <p>
            No clutter, no endless tabs. Search, browse a collection, and open the
            website you need.
          </p>
        </div>
        <div className="home-steps">
          <article className="step-card">
            <span className="step-num">01</span>
            <h3>Search or browse categories</h3>
            <p>
              Type what you need or open categories to explore{' '}
              {data.categories.length} collections.
            </p>
          </article>
          <article className="step-card">
            <span className="step-num">02</span>
            <h3>Compare trusted websites</h3>
            <p>Each card shows the real site name, icon, domain, category, and short description.</p>
          </article>
          <article className="step-card">
            <span className="step-num">03</span>
            <h3>Open the site directly</h3>
            <p>Every link opens in a new tab so you can use the website right away.</p>
          </article>
        </div>
      </section>

      <section className="wrap section home-section" id="start-exploring">
        <div className="home-cta-band">
          <div>
            <p className="kicker">Start exploring</p>
            <h2>Ready to discover your next favorite website?</h2>
            <p>
              Browse {data.categories.length} categories or jump straight into
              popular picks chosen for everyday use.
            </p>
          </div>
          <div className="home-cta-actions">
            <Link className="btn btn-ink" to="/categories">Explore categories</Link>
            <Link className="btn btn-ghost" to="/popular">Popular websites</Link>
          </div>
        </div>
      </section>
    </main>
  )
}