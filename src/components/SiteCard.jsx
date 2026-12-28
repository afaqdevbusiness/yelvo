import React, { useState } from 'react'
import { Icon } from '../lib/icons.jsx'
import { categoryName, favicon, getDomain, initials } from '../lib/utils.js'

export default function SiteCard({ site }) {
  const [imgFailed, setImgFailed] = useState(false)
  const domain = getDomain(site.url)
  const src = favicon(site)

  return (
    <article className="card modern-card">
      <div className="card-glow" aria-hidden="true" />
      <div className="card-top">
        {!src || imgFailed ? (
          <span className="fallback card-fallback" aria-hidden="true">
            {initials(site.name)}
          </span>
        ) : (
          <span className="icon-box card-icon-box">
            <img
              src={src}
              alt=""
              width="64"
              height="64"
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
            />
          </span>
        )}

        <div className="card-top-right">
          {site.featured && <span className="badge card-badge">Popular</span>}
          <span className="card-domain-pill">{domain}</span>
        </div>
      </div>

      <div className="card-body">
        <span className="card-cat-pill">{categoryName(site.category)}</span>
        <h3 className="card-title">{site.name}</h3>
        <p className="card-desc">{site.description}</p>
      </div>

      <a
        className="card-cta"
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
      >
        <span className="card-cta-text">
          <span className="card-cta-label">Visit {site.name}</span>
          <span className="card-cta-sub">{domain}</span>
        </span>
        <span className="card-cta-icon">
          <Icon name="arrow" size={16} />
        </span>
        <span className="sr">(opens in a new tab)</span>
      </a>
    </article>
  )
}