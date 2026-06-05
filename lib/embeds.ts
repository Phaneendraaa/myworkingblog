export function getYouTubeId(url: string): string | null {
  try {
    const u = new URL(url.trim())
    if (u.hostname === 'youtu.be') return u.pathname.slice(1).split('/')[0] || null
    if (u.hostname.includes('youtube.com') || u.hostname.includes('youtube-nocookie.com')) {
      const fromQuery = u.searchParams.get('v')
      if (fromQuery) return fromQuery

      const fromPath = u.pathname.match(/\/(?:shorts|embed|live|v)\/([^/?]+)/)
      if (fromPath) return fromPath[1]
    }
  } catch {
    // not a valid URL
  }
  return null
}

function isTwitterHost(hostname: string): boolean {
  return (
    hostname === 'twitter.com' ||
    hostname === 'x.com' ||
    hostname === 'www.twitter.com' ||
    hostname === 'www.x.com' ||
    hostname === 'mobile.twitter.com' ||
    hostname === 'mobile.x.com'
  )
}

export function isTwitterStatusUrl(url: string): boolean {
  try {
    const u = new URL(url.trim())
    return isTwitterHost(u.hostname) && /\/status\/\d+/.test(u.pathname)
  } catch {
    return false
  }
}

export function isInstagramUrl(url: string): boolean {
  try {
    const u = new URL(url.trim())
    const host = u.hostname.replace(/^www\./, '')
    if (host !== 'instagram.com' && host !== 'instagr.am') return false
    return /\/(p|reel|reels|tv)\/[^/?#]+/.test(u.pathname)
  } catch {
    return false
  }
}

export function isEmbeddableMediaUrl(url: string): boolean {
  const trimmed = url.trim()
  return Boolean(
    getYouTubeId(trimmed) || isTwitterStatusUrl(trimmed) || isInstagramUrl(trimmed)
  )
}

export function normalizeUrlForCompare(url: string): string {
  return url
    .trim()
    .replace(/\/$/, '')
    .replace(/^https?:\/\/(www\.|m\.)/i, 'https://')
}

export function isBareMediaLink(href: string, linkText: string): boolean {
  if (!href || !linkText) return false
  const normalizedHref = normalizeUrlForCompare(href)
  const normalizedText = normalizeUrlForCompare(linkText)
  return normalizedHref === normalizedText && isEmbeddableMediaUrl(href)
}
