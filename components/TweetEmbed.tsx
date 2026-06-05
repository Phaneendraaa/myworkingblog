'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    twttr?: { widgets: { load: (el?: HTMLElement) => void } }
  }
}

export function TweetEmbed({ url }: { url: string }) {
  useEffect(() => {
    const loadWidgets = () => window.twttr?.widgets.load()

    if (window.twttr?.widgets) {
      loadWidgets()
      return
    }

    const existing = document.querySelector('script[src*="platform.twitter.com/widgets.js"]')
    if (existing) {
      existing.addEventListener('load', loadWidgets)
      return () => existing.removeEventListener('load', loadWidgets)
    }

    const script = document.createElement('script')
    script.src = 'https://platform.twitter.com/widgets.js'
    script.async = true
    script.onload = loadWidgets
    document.body.appendChild(script)
  }, [url])

  return (
    <div className="tweet-embed">
      <blockquote className="twitter-tweet" data-dnt="true">
        <a href={url} target="_blank" rel="noopener noreferrer">
          View on X / Twitter
        </a>
      </blockquote>
    </div>
  )
}
