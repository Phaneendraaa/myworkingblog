'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } }
  }
}

export function InstagramEmbed({ url }: { url: string }) {
  const permalink = `${url.trim().split('?')[0].replace(/\/$/, '')}/`

  useEffect(() => {
    const processEmbeds = () => window.instgrm?.Embeds.process()

    if (window.instgrm?.Embeds) {
      processEmbeds()
      return
    }

    const existing = document.querySelector('script[src*="instagram.com/embed.js"]')
    if (existing) {
      existing.addEventListener('load', processEmbeds)
      return () => existing.removeEventListener('load', processEmbeds)
    }

    const script = document.createElement('script')
    script.src = 'https://www.instagram.com/embed.js'
    script.async = true
    script.onload = processEmbeds
    document.body.appendChild(script)
  }, [permalink])

  return (
    <div className="instagram-embed">
      <blockquote
        className="instagram-media"
        data-instgrm-captioned
        data-instgrm-permalink={permalink}
        data-instgrm-version="14"
      >
        <a href={permalink} target="_blank" rel="noopener noreferrer">
          View on Instagram
        </a>
      </blockquote>
    </div>
  )
}
