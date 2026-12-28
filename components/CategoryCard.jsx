import React from 'react'
import { Link } from 'react-router-dom'
import { data } from '../data/index.js'
import { Icon } from '../lib/icons.jsx'

export default function CategoryCard({ item }) {
  const all = data.websites.filter((s) => s.category === item.id)
  const previews = all.slice(0, 3).map((s) => {
    const name = s.name.length > 16 ? s.name.slice(0, 14) + '…' : s.name
    return (
      <span key={s.url} className="cat-chip">
        {name}
      </span>
    )
  })

  return (
    <Link className="cat modern-cat" to={`/c/${item.id}`}>
      <div className="cat-glow" aria-hidden="true" />
      <div className="cat-top">
        <span className="tile">
          <Icon name={item.id} size={24} />
        </span>
        <span className="cat-count-pill">{all.length} sites</span>
      </div>
      <h3>{item.name}</h3>
      <p>{item.description}</p>
      {previews.length > 0 && (
        <div className="cat-preview">
          <span className="cat-preview-label">Popular picks</span>
          <div className="cat-chips">{previews}</div>
        </div>
      )}
      <span className="cat-foot">
        <span>Explore collection</span>
        <Icon name="right" size={16} />
      </span>
    </Link>
  )
}