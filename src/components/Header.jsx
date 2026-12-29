import React from "react"
import { Link } from "react-router-dom"
import { Icon } from "../lib/icons.jsx"
import { whatsappURL } from "../lib/utils.js"
import { legalDocs } from "../data/legal.js"
import Field from "./Field.jsx"

const links = [
  ["/", "Home", "Search and discover every site"],
  ["/categories", "Explore Categories", "Browse collections by topic"],
  ["/popular", "Popular Websites", "Trusted sites everyone uses"],
  ["/about", "About", "Why Yelvo exists"],
  ["/faq", "FAQs", "Answers to common questions"],
  ["/legal", "Legal Center", "Privacy, terms and policies"],
]

export default function Header({ query, setQuery }) {
  return (
    <header className="header">
      <div className="wrap bar top-controls">
        <div className="menu-area">
          {/* Main menu */}
          <div className="menu-dropdown">
            <button
              className="icon-btn menu"
              type="button"
              aria-haspopup="true"
              aria-label="Navigation menu"
            >
              <Icon name="menu" size={20} />
            </button>
            <nav id="dropdown-nav" className="dropdown-nav" aria-label="Primary">
              {links.map(([to, label, desc], i) => (
                <Link
                  key={to}
                  className="dropdown-link"
                  style={{ "--i": i }}
                  to={to}
                >
                  <span className="dropdown-link-text">
                    <strong>{label}</strong>
                    <span>{desc}</span>
                  </span>
                  <Icon name="right" size={16} />
                </Link>
              ))}
            </nav>
          </div>

          {/* Legal hover dropdown */}
          <div className="menu-dropdown legal-dropdown">
            <button
              className="legal-btn"
              type="button"
              aria-haspopup="true"
              aria-label="Legal pages"
            >
              <span className="legal-btn-icon">
                <Icon name="security" size={15} />
              </span>
              <span className="legal-btn-label">Legal</span>
            </button>
            <nav
              className="dropdown-nav legal-dropdown-nav"
              aria-label="Legal policies"
            >
              {legalDocs.map((doc, i) => (
                <Link
                  key={doc.slug}
                  className="dropdown-link"
                  style={{ "--i": i }}
                  to={`/legal/${doc.slug}`}
                >
                  <span className="dropdown-link-text">
                    <strong>{doc.title}</strong>
                    <span>{doc.menuDesc}</span>
                  </span>
                  <Icon name="right" size={16} />
                </Link>
              ))}
              <Link
                className="dropdown-link dropdown-link-all"
                style={{ "--i": legalDocs.length }}
                to="/legal"
              >
                <span className="dropdown-link-text">
                  <strong>Legal Center</strong>
                  <span>All policies in one place</span>
                </span>
                <Icon name="arrow" size={16} />
              </Link>
            </nav>
          </div>

          {/* WhatsApp */}
          <a
            className="whatsapp-btn"
            href={whatsappURL()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
          >
            <span className="whatsapp-icon">
              <Icon name="whatsapp" size={18} />
            </span>
            <span className="whatsapp-label">WhatsApp</span>
          </a>
        </div>

        <div className="top-search">
          <Field
            id="nav-search"
            value={query}
            onChange={setQuery}
            placeholder="Search websites"
            label="Search websites"
          />
        </div>
      </div>
    </header>
  )
}