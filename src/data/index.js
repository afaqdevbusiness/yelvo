import './init.js'

// Import legacy data files in exact order
import './legacy/data.js'
import './legacy/data-extra.js'
import './legacy/data-more.js'
import './legacy/data-more2.js'

// Deduplicate categories & websites safely
function normalizeData() {
  const raw = window.YELVO || { brand: {}, categories: [], websites: [] }

  const seenCats = new Set()
  const categories = (raw.categories || []).filter((cat) => {
    if (!cat || !cat.id || seenCats.has(cat.id)) return false
    seenCats.add(cat.id)
    return true
  })

  const seenUrls = new Set()
  const websites = (raw.websites || []).filter((site) => {
    if (!site || !site.url) return false
    const key = String(site.url).toLowerCase()
    if (seenUrls.has(key)) return false
    seenUrls.add(key)
    return true
  })

  return {
    brand: raw.brand || {},
    categories,
    websites,
  }
}

export const data = normalizeData()