import React from 'react'
import { Link } from 'react-router-dom'
import { data } from '../data/index.js'
import { Icon } from '../lib/icons.jsx'

export default function CategoryMarquee() {
  const items = data.categories
  if (!items.length) return null

  const renderList = () =>
    items.map((item) => (
      <Link key={item.id} className="marquee-card" to={`/c/${item.id}`}>
        <span>{item.name}</span>
        <span className="marquee-card-arrow">
          <Icon name="right" size={14} />
        </span>
      </Link>
    ))

  return (
    <section className="category-marquee-wrap" aria-label="Explore categories">
      <div className="category-marquee">
        <div className="category-marquee-track">
          {renderList()}
          {renderList()}
        </div>
      </div>
    </section>
  )
}