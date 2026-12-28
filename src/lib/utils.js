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
  return value
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .filter(Boolean)
}

export function matches(site, text) {
  const words = text.trim().toLowerCase().split(/\s+/).filter(Boolean)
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

export function initials(name) {
  const parts = name
    .replace(/&/g, ' ')
    .split(/[^A-Za-z0-9]+/)
    .filter((part) => part && !/^(com|pk|org|de|ai|io|www|net)$/i.test(part))

  if (!parts.length) return name.slice(0, 2).toUpperCase()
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