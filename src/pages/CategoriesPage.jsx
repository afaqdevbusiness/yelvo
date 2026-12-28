import React, { useEffect } from 'react'
import { data } from '../data/index.js'
import CategoryCard from '../components/CategoryCard.jsx'

export default function CategoriesPage() {
  useEffect(() => {
    document.title = 'Categories — Yelvo'
  }, [])

  const totalSites = data.websites.length

  return (
    <main className="wrap section category-page page-standalone">
      <div className="category-hero">
        <p className="kicker">Explore</p>
        <h1 className="display category-giant">Explore Categories</h1>
        <p className="lede">
          Browse {data.categories.length} curated collections covering work,
          learning, health, home, hobbies, and everyday life.
        </p>
        <p className="category-meta">
          <strong>{data.categories.length}</strong> categories ·{' '}
          <strong>{totalSites}</strong> hand-checked websites
        </p>
      </div>
      <div className="grid three">
        {data.categories.map((item) => (
          <CategoryCard key={item.id} item={item} />
        ))}
      </div>
    </main>
  )
}