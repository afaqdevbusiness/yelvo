import React from "react"
import { Link } from "react-router-dom"
import { data } from "../data/index.js"
import { legalDocs } from "../data/legal.js"
import { Icon } from "../lib/icons.jsx"
import { whatsappURL } from "../lib/utils.js"

function Logo() {
  return (
    <span className="brand">
      <svg viewBox="0 0 32 32" width="36" height="36" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#111" />
        <path fill="#F5C400" d="M10.2 7.2h11.6v16.8l-5.8-3.3-5.8 3.3V7.2z" />
      </svg>
      Yelvo
    </span>
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  const totalSites = data.websites.length

  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <Logo />
            <p className="footer-tagline">
              Every useful website, one clean search. Curated for work, learning,
              and everyday life — no sign-ups, no paywalls.
            </p>
            <ul className="footer-stats">
              <li>
                <strong>{totalSites}+</strong>
                <span>Websites</span>
              </li>
              <li>
                <strong>{data.categories.length}</strong>
                <span>Categories</span>
              </li>
              <li>
                <strong>100%</strong>
                <span>Free</span>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Explore</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/categories">Categories</Link></li>
              <li><Link to="/popular">Popular</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/faq">FAQs</Link></li>
            </ul>
          </div>

          <div className="footer-col footer-col-categories">
            <h3>Categories</h3>
            <ul className="footer-cats-list">
              {data.categories.map((item) => (
                <li key={item.id}>
                  <Link to={`/c/${item.id}`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col footer-connect">
            <h3>Connect</h3>
            <a
              className="footer-wa"
              href={whatsappURL()}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="footer-wa-icon">
                <Icon name="whatsapp" size={18} />
              </span>
              <div>
                <strong>Chat on WhatsApp</strong>
                <span>Suggestions · Feedback</span>
              </div>
            </a>

            <div className="footer-dev">
              <img
                className="footer-dev-photo"
                src="/assets/developer.jpg"
                alt={data.brand.developer}
                loading="lazy"
                decoding="async"
              />
              <div className="footer-dev-meta">
                <strong>{data.brand.developer}</strong>
                <span>Co-founder of Andro Nexa</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="wrap footer-legal-links">
          {legalDocs.map((doc) => (
            <Link key={doc.slug} to={`/legal/${doc.slug}`}>
              {doc.shortTitle}
            </Link>
          ))}
          <Link to="/legal">Legal Center</Link>
        </div>

        <div className="wrap footer-bottom-inner">
          <p className="footer-copy">
            © {year} Yelvo. Developed by {data.brand.developer}, co-founder of
            Andro Nexa.
          </p>
          <p className="footer-note">Made with care · 100% free forever</p>
        </div>
      </div>
    </footer>
  )
}