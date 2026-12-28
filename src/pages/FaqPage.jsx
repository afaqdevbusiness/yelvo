import React, { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { data } from '../data/index.js'
import { Icon } from '../lib/icons.jsx'
import Field from '../components/Field.jsx'

export default function FaqPage() {
  const [faqQuery, setFaqQuery] = useState('')
  const [faqFilter, setFaqFilter] = useState('all')
  const [openIndex, setOpenIndex] = useState(null)

  useEffect(() => {
    document.title = 'FAQs — Yelvo'
  }, [])

  const faqData = useMemo(
    () => [
      { cat: 'general', catLabel: 'General', q: 'What is Yelvo?', a: 'Yelvo is a curated directory of useful websites for students, job seekers, freelancers, and everyday internet users.' },
      { cat: 'general', catLabel: 'General', q: 'Is Yelvo free to use?', a: 'Yes. Browsing, searching, and exploring categories on Yelvo is completely free.' },
      { cat: 'using', catLabel: 'Using Yelvo', q: 'How do I search for a website?', a: 'Use the search bar at the top right or the hero search field. Search by name, category, sub-category, or keyword.' },
      { cat: 'using', catLabel: 'Using Yelvo', q: 'Do I need an account to use Yelvo?', a: 'No account is needed. Yelvo works instantly in your browser on desktop, tablet, and mobile.' },
      { cat: 'using', catLabel: 'Using Yelvo', q: 'Can I browse Yelvo on mobile?', a: 'Absolutely. The layout, menu, search, and cards are fully responsive.' },
      { cat: 'directory', catLabel: 'Directory', q: 'How are websites chosen and organized?', a: 'Every website is hand-checked and placed into a category plus sub-category so you can explore 40 sites per category easily.' },
      { cat: 'directory', catLabel: 'Directory', q: 'How often is the directory updated?', a: 'Yelvo is built to grow continuously. Links live in editable data files.' },
      { cat: 'directory', catLabel: 'Directory', q: 'Can I suggest a website to add?', a: 'Yes. Share it with the developer via WhatsApp or the menu.' },
      { cat: 'general', catLabel: 'General', q: 'Who built Yelvo?', a: `Yelvo was developed by ${data.brand.developer}, co-founder of Andro Nexa.` },
    ],
    []
  )

  const cats = [
    ['all', 'All questions'],
    ['general', 'General'],
    ['using', 'Using Yelvo'],
    ['directory', 'Directory'],
  ]

  const filtered = useMemo(() => {
    const q = faqQuery.trim().toLowerCase()
    return faqData.filter((item) => {
      const catOk = faqFilter === 'all' || item.cat === faqFilter
      const hay = `${item.q} ${item.a} ${item.catLabel}`.toLowerCase()
      return catOk && (!q || hay.includes(q))
    })
  }, [faqData, faqQuery, faqFilter])

  return (
    <main className="wrap faq-page">
      <Link className="back" to="/">
        <Icon name="left" size={16} /> Back to home
      </Link>

      <section className="faq-hero">
        <p className="kicker">Help Center</p>
        <h1 className="faq-giant">
          Got <span className="mark">questions?</span>
        </h1>
        <p className="lede">
          Everything you need to know about Yelvo, how websites are curated, and
          how to get the most out of the directory.
        </p>

        <div className="faq-search-wrap">
          <Field
            id="faq-search"
            value={faqQuery}
            onChange={setFaqQuery}
            placeholder="Search questions..."
            label="Search FAQs"
          />
        </div>

        <div className="faq-filters" role="tablist" aria-label="FAQ topics">
          {cats.map(([id, label]) => (
            <button
              key={id}
              className={`faq-filter${faqFilter === id ? ' is-active' : ''}`}
              type="button"
              onClick={() => setFaqFilter(id)}
            >
              {label}
              <span>
                {id === 'all'
                  ? faqData.length
                  : faqData.filter((f) => f.cat === id).length}
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="faq-stats">
        <div className="faq-stat-card">
          <strong>{data.websites.length}+</strong>
          <span>Hand-checked websites</span>
        </div>
        <div className="faq-stat-card">
          <strong>{data.categories.length}</strong>
          <span>Curated categories</span>
        </div>
        <div className="faq-stat-card">
          <strong>0</strong>
          <span>Accounts or sign-ups needed</span>
        </div>
      </section>

      <section className="faq-body">
        {filtered.length === 0 ? (
          <div className="faq-empty">
            <h3>No answers found</h3>
            <p>Try a different keyword or choose another topic above.</p>
          </div>
        ) : (
          <div className="faq-grid">
            {filtered.map((item, i) => {
              const num = String(i + 1).padStart(2, '0')
              const isOpen = openIndex === i
              return (
                <article
                  key={item.q}
                  className={`faq-card${isOpen ? ' is-open' : ''}`}
                >
                  <button
                    className="faq-trigger"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : i)}
                  >
                    <span className="faq-num">{num}</span>
                    <span className="faq-trigger-main">
                      <span className="faq-cat-pill">{item.catLabel}</span>
                      <span className="faq-q">{item.q}</span>
                    </span>
                    <span className="faq-icon" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div className="faq-panel">
                    <div className="faq-panel-inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      <section className="faq-cta">
        <div className="faq-cta-copy">
          <span className="kicker">Still curious?</span>
          <h2>Jump straight into the directory.</h2>
        </div>
        <div className="faq-cta-actions">
          <Link className="btn btn-ink" to="/categories">Explore categories</Link>
          <Link className="btn btn-ghost" to="/popular">Popular websites</Link>
        </div>
      </section>
    </main>
  )
}