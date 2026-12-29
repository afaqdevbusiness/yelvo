import React, { useEffect, useRef, useState } from "react"
import { Link, useLocation } from "react-router-dom"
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
]

export default function Header({ query, setQuery }) {
  const [menuPinned, setMenuPinned] = useState(false)
  const [menuHovered, setMenuHovered] = useState(false)
  const dropdownRef = useRef(null)
  const location = useLocation()

  const isMenuOpen = menuPinned || menuHovered

  const closeMenu = () => {
    setMenuPinned(false)
    setMenuHovered(false)
  }

  // Close when navigating to another page
  useEffect(() => {
    closeMenu()
  }, [location.pathname])

  // Close when clicking/tapping outside or pressing Escape
  useEffect(() => {
    if (!isMenuOpen) return

    const handleOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeMenu()
      }
    }

    const handleKey = (event) => {
      if (event.key === "Escape") closeMenu()
    }

    document.addEventListener("pointerdown", handleOutside)
    document.addEventListener("keydown", handleKey)

    return () => {
      document.removeEventListener("pointerdown", handleOutside)
      document.removeEventListener("keydown", handleKey)
    }
  }, [isMenuOpen])

  const handleMenuButtonClick = (event) => {
    event.stopPropagation()
    setMenuPinned((prev) => {
      const next = !prev
      if (!next) setMenuHovered(false)
      return next
    })
  }

  return (
    <header className="header">
      <div className="wrap bar top-controls">
        <div className="menu-area">
          <div
            ref={dropdownRef}
            className={`menu-dropdown${isMenuOpen ? " is-open" : ""}`}
            onMouseEnter={() => setMenuHovered(true)}
            onMouseLeave={() => {
              // If pinned by tap/click, stay open. Otherwise reverse/close.
              if (!menuPinned) setMenuHovered(false)
            }}
          >
            <button
              className="icon-btn menu"
              type="button"
              aria-haspopup="true"
              aria-expanded={isMenuOpen}
              aria-label="Navigation menu"
              onClick={handleMenuButtonClick}
            >
              <Icon name={isMenuOpen ? "x" : "menu"} size={20} />
            </button>

            <nav
              id="dropdown-nav"
              className={`dropdown-nav${isMenuOpen ? " is-open" : ""}`}
              aria-label="Primary"
            >
              {links.map(([to, label, desc], i) => (
                <Link
                  key={to}
                  className="dropdown-link"
                  style={{ "--i": i }}
                  to={to}
                  onClick={closeMenu}
                >
                  <span className="dropdown-link-text">
                    <strong>{label}</strong>
                    <span>{desc}</span>
                  </span>
                  <Icon name="right" size={16} />
                </Link>
              ))}

              <div className="dropdown-divider" />

              <Link
                className="dropdown-link dropdown-link-all"
                style={{ "--i": links.length }}
                to="/legal"
                onClick={closeMenu}
              >
                <span className="dropdown-link-text">
                  <strong>Legal Center</strong>
                  <span>Privacy, terms, cookies &amp; policies</span>
                </span>
                <Icon name="security" size={16} />
              </Link>

              {legalDocs.map((doc, i) => (
                <Link
                  key={doc.slug}
                  className="dropdown-link"
                  style={{ "--i": links.length + 1 + i }}
                  to={`/legal/${doc.slug}`}
                  onClick={closeMenu}
                >
                  <span className="dropdown-link-text">
                    <strong>{doc.title}</strong>
                    <span>{doc.menuDesc}</span>
                  </span>
                  <Icon name="right" size={16} />
                </Link>
              ))}
            </nav>
          </div>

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