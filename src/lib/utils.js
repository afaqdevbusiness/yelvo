import { data } from '../data/index.js'

export const WHATSAPP_NUMBER = '923089163652'
export const WHATSAPP_MESSAGE =
  "Hi Afaq! I'm exploring Yelvo and loving the collection of websites. I have a quick suggestion/feedback for you — is this a good place to chat?"

export function whatsappURL() {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`
}

export function category(id) {
  return data.categories.find((item) => item.id === id)
}

export function categoryName(id) {
  return category(id)?.name || 'Website'
}

export function getDomain(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

function tokens(value) {
  return String(value || '')
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .filter(Boolean)
}

function normalizeText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function compactText(value) {
  return normalizeText(value).replace(/\s+/g, '')
}

function levenshtein(a, b) {
  if (a === b) return 0
  const al = a.length
  const bl = b.length
  if (!al) return bl
  if (!bl) return al

  const prev = new Array(bl + 1)
  const curr = new Array(bl + 1)
  for (let j = 0; j <= bl; j++) prev[j] = j

  for (let i = 1; i <= al; i++) {
    curr[0] = i
    const ca = a.charCodeAt(i - 1)
    for (let j = 1; j <= bl; j++) {
      const cost = ca === b.charCodeAt(j - 1) ? 0 : 1
      curr[j] = Math.min(
        prev[j] + 1,
        curr[j - 1] + 1,
        prev[j - 1] + cost
      )
    }
    for (let j = 0; j <= bl; j++) prev[j] = curr[j]
  }
  return prev[bl]
}

function maxTypoDist(len) {
  if (len <= 2) return 0
  if (len <= 4) return 1
  if (len <= 7) return 2
  return Math.floor(len / 3)
}

/* Kept for compatibility with existing local filters */
export function matches(site, text) {
  const words = normalizeText(text).split(' ').filter(Boolean)
  if (!words.length) return true

  const cat = category(site.category)
  const hay = tokens(
    [
      site.name,
      site.description,
      site.category,
      site.subcategory || '',
      cat?.name || '',
      cat?.description || '',
      ...(site.tags || []),
    ].join(' ')
  )

  return words.every((word) =>
    word.length <= 3
      ? hay.some((token) => token === word)
      : hay.some((token) => token.includes(word))
  )
}

export function search(text, categoryId) {
  return data.websites.filter(
    (site) => (!categoryId || site.category === categoryId) && matches(site, text)
  )
}

/**
 * Smart search:
 * - If query is an EXACT full match (name/domain) -> returns ONLY exact match(es).
 * - Otherwise -> incremental prefix/substring + typo-tolerant fuzzy matches.
 */
export function searchSmart(rawQuery) {
  const q = String(rawQuery || '').trim()
  const qNorm = normalizeText(q)
  const qCompact = compactText(q)

  if (!qNorm) {
    return { query: '', results: [], exactMatches: [], isExact: false, total: 0 }
  }

  const exactMatches = []
  const scored = []

  for (const site of data.websites) {
    const nameNorm = normalizeText(site.name)
    const nameCompact = compactText(site.name)

    const domain = getDomain(site.url).toLowerCase()
    const domainNorm = normalizeText(domain)
    const domainBase = domainNorm.split('.')[0] || domainNorm
    const domainCompact = compactText(domainBase)

    const isExact =
      nameNorm === qNorm ||
      (qCompact.length >= 3 && nameCompact === qCompact) ||
      domainNorm === qNorm ||
      (qCompact.length >= 3 && domainCompact === qCompact)

    if (isExact) {
      exactMatches.push(site)
      continue
    }

    let score = 0
    const nameTokens = nameNorm.split(' ').filter(Boolean)

    // 1. Strong incremental & substring matches on name
    if (nameNorm.startsWith(qNorm)) {
      score = 1000 - (nameNorm.length - qNorm.length) * 2
    } else if (nameTokens.some((t) => t.startsWith(qNorm))) {
      score = 920 - (nameNorm.length - qNorm.length) * 2
    } else if (nameNorm.includes(qNorm)) {
      score = 820 - nameNorm.indexOf(qNorm) * 2
    } else if (qCompact.length >= 3 && nameCompact.includes(qCompact)) {
      score = 800
    } else if (domainNorm.startsWith(qNorm) || domainBase.startsWith(qNorm)) {
      score = 760 - Math.max(0, domainBase.length - qNorm.length)
    } else if (domainBase.includes(qNorm)) {
      score = 700
    } else {
      const subNorm = normalizeText(site.subcategory)
      const catObj = category(site.category)
      const catNorm = normalizeText(catObj?.name || site.category)
      const tagsNorm = normalizeText((site.tags || []).join(' '))
      const descNorm = normalizeText(site.description)

      if (subNorm.includes(qNorm) || catNorm.includes(qNorm)) {
        score = 540
      } else if (tagsNorm.includes(qNorm)) {
        score = 480
      } else if (descNorm.includes(qNorm)) {
        score = 380
      }
    }

    // 2. Typo-tolerant fuzzy match ("change with match spelling")
    const maxDist = maxTypoDist(qNorm.length)
    if (maxDist > 0 && score < 950) {
      // Full name fuzzy (handles multi-word typos like "prodct hunt")
      if (Math.abs(nameNorm.length - qNorm.length) <= maxDist + 2) {
        const dName = levenshtein(qNorm, nameNorm)
        if (dName <= maxDist) {
          const fScore = 860 - dName * 90 - Math.abs(nameNorm.length - qNorm.length) * 3
          if (fScore > score) score = fScore
        }
      }

      // Compact name fuzzy ("producthunt")
      if (qCompact.length >= 3) {
        const dCompact = levenshtein(qCompact, nameCompact)
        if (dCompact <= maxDist) {
          const fScore = 840 - dCompact * 90
          if (fScore > score) score = fScore
        }
      }

      // Word-level fuzzy ("gogle" -> "google")
      for (const t of nameTokens) {
        if (Math.abs(t.length - qNorm.length) <= maxDist + 1) {
          const dTok = levenshtein(qNorm, t)
          if (dTok <= maxDist) {
            const fScore = 780 - dTok * 90
            if (fScore > score) score = fScore
          }
        }
      }

      // Domain fuzzy
      if (Math.abs(domainBase.length - qNorm.length) <= maxDist + 1) {
        const dDom = levenshtein(qNorm, domainBase)
        if (dDom <= maxDist) {
          const fScore = 740 - dDom * 90
          if (fScore > score) score = fScore
        }
      }
    }

    if (score > 0) {
      scored.push({ site, score })
    }
  }

  // If full spelling matches exactly -> ONLY show the exact website(s)
  if (exactMatches.length > 0) {
    return {
      query: q,
      results: exactMatches,
      exactMatches,
      isExact: true,
      total: exactMatches.length,
    }
  }

  scored.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score
    if (a.site.name.length !== b.site.name.length) {
      return a.site.name.length - b.site.name.length
    }
    return a.site.name.localeCompare(b.site.name)
  })

  const total = scored.length
  const limited = scored.slice(0, 60).map((item) => item.site)

  return {
    query: q,
    results: limited,
    exactMatches: [],
    isExact: false,
    total,
  }
}

export function initials(name) {
  const parts = String(name || '')
    .replace(/&/g, ' ')
    .split(/[^A-Za-z0-9]+/)
    .filter((part) => part && !/^(com|pk|org|de|ai|io|www|net)$/i.test(part))

  if (!parts.length) return String(name || '').slice(0, 2).toUpperCase()
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[1][0]).toUpperCase()
}

export function favicon(site) {
  if (site.favicon) return site.favicon
  try {
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(
      new URL(site.url).hostname
    )}&sz=128`
  } catch {
    return ''
  }
}

export function getSubcategoriesFor(item) {
  const all = data.websites.filter((s) => s.category === item.id)
  const subSet = new Set(all.map((s) => s.subcategory).filter(Boolean))
  if (Array.isArray(item.subcategories)) {
    item.subcategories.forEach((s) => subSet.add(s))
  }
  return Array.from(subSet)
}