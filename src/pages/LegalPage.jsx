import React, { useEffect, useMemo } from "react"
import { Link, useParams } from "react-router-dom"
import { legalDocs, LEGAL_UPDATED } from "../data/legal.js"
import { Icon } from "../lib/icons.jsx"
import { whatsappURL } from "../lib/utils.js"

function readingTime(doc) {
  const words = doc.sections.reduce((acc, section) => {
    const text = [
      section.heading,
      ...(section.paragraphs || []),
      ...(section.list || []),
      section.note || ""
    ].join(" ")
    return acc + text.trim().split(/\s+/).filter(Boolean).length
  }, 0)
  return Math.max(1, Math.ceil(words / 200))
}

function LegalCta() {
  return (
    <section className="faq-cta legal-cta">
      <div className="faq-cta-copy">
        <span className="kicker">Questions?</span>
        <h2>Need clarification or a listing removed?</h2>
      </div>
      <div className="faq-cta-actions">
        <a
          className="btn btn-ink"
          href={whatsappURL()}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ask on WhatsApp
        </a>
        <Link className="btn btn-ghost" to="/legal">
          All legal pages
        </Link>
      </div>
    </section>
  )
}

function LegalHub() {
  return (
    <main className="wrap section category-page page-standalone legal-page">
      <div className="category-hero">
        <p className="kicker">Legal Center</p>
        <h1 className="display category-giant legal-giant">
          Legal &amp; Policies
        </h1>
        <p className="lede">
          Clear, plain-language policies covering privacy, terms, cookies,
          disclaimers, and copyright for the Yelvo directory.
        </p>
        <p className="category-meta">
          <strong>{legalDocs.length}</strong> policies · Last updated{" "}
          <strong>{LEGAL_UPDATED}</strong>
        </p>
      </div>

      <div className="legal-grid">
        {legalDocs.map((doc) => (
          <Link
            key={doc.slug}
            className="legal-card"
            to={`/legal/${doc.slug}`}
          >
            <div className="legal-card-top">
              <span className="tile">
                <Icon name={doc.icon} size={22} />
              </span>
              <span className="legal-card-pill">
                {doc.sections.length} sections
              </span>
            </div>
            <h3>{doc.title}</h3>
            <p>{doc.summary}</p>
            <span className="legal-card-foot">
              <span>Read policy</span>
              <Icon name="right" size={16} />
            </span>
          </Link>
        ))}
      </div>

      <p className="legal-hub-note">
        By using Yelvo, you agree to our{" "}
        <Link to="/legal/terms">Terms of Use</Link> and acknowledge our{" "}
        <Link to="/legal/privacy">Privacy Policy</Link>.
      </p>

      <LegalCta />
    </main>
  )
}

function LegalNotFound() {
  return (
    <main className="wrap section category-page page-standalone legal-page">
      <div className="category-hero">
        <Link className="back category-back" to="/legal">
          <Icon name="left" size={16} /> Legal Center
        </Link>
        <p className="kicker">Legal</p>
        <h1 className="display category-giant legal-giant">Policy not found</h1>
        <p className="lede">
          That legal page is not available. Browse the Legal Center to find all
          policies.
        </p>
        <p style={{ marginTop: "1.5rem" }}>
          <Link className="btn btn-ink" to="/legal">
            Open Legal Center
          </Link>
        </p>
      </div>
    </main>
  )
}

function LegalDocument({ doc }) {
  const idx = legalDocs.findIndex((d) => d.slug === doc.slug)
  const prev = idx > 0 ? legalDocs[idx - 1] : null
  const next = idx < legalDocs.length - 1 ? legalDocs[idx + 1] : null
  const minutes = readingTime(doc)

  const handleTocClick = (event, id) => {
    event.preventDefault()
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <main className="wrap section category-page page-standalone legal-page">
      <div className="legal-top-nav">
        <Link className="category-back" to="/legal">
          <Icon name="left" size={16} /> Legal Center
        </Link>
        <Link className="category-back" to="/">
          <Icon name="left" size={16} /> Back to home
        </Link>
      </div>

      <div className="category-hero legal-hero">
        <p className="kicker">{doc.kicker}</p>
        <h1 className="display category-giant legal-giant">{doc.title}</h1>
        <p className="lede">{doc.summary}</p>
        <p className="category-meta">
          Last updated <strong>{LEGAL_UPDATED}</strong> ·{" "}
          <strong>{minutes}</strong> min read
        </p>
      </div>

      <div className="legal-layout">
        <aside className="legal-toc" aria-label="On this page">
          <h2>On this page</h2>
          <nav>
            {doc.sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={(e) => handleTocClick(e, section.id)}
              >
                {section.heading}
              </a>
            ))}
          </nav>
        </aside>

        <article className="legal-doc">
          {doc.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="legal-section"
            >
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              {section.list?.length > 0 && (
                <ul className="legal-list">
                  {section.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}
              {section.note && <div className="legal-note">{section.note}</div>}
            </section>
          ))}

          <div className="legal-doc-footer">
            <p>
              This page was last updated in {LEGAL_UPDATED}. If anything here is
              unclear, reach out via the WhatsApp button — we are happy to
              explain.
            </p>
          </div>
        </article>
      </div>

      {(prev || next) && (
        <div className="legal-prevnext">
          {prev ? (
            <Link className="legal-nav-card" to={`/legal/${prev.slug}`}>
              <span>Previous policy</span>
              <strong>{prev.title}</strong>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              className="legal-nav-card is-next"
              to={`/legal/${next.slug}`}
            >
              <span>Next policy</span>
              <strong>{next.title}</strong>
            </Link>
          ) : (
            <span />
          )}
        </div>
      )}

      <LegalCta />
    </main>
  )
}

export default function LegalPage() {
  const { slug } = useParams()
  const doc = useMemo(
    () => legalDocs.find((d) => d.slug === slug),
    [slug]
  )

  useEffect(() => {
    document.title = doc
      ? `${doc.title} — Yelvo`
      : "Legal & Policies — Yelvo"
  }, [doc])

  if (!slug) return <LegalHub />
  if (!doc) return <LegalNotFound />
  return <LegalDocument doc={doc} />
}