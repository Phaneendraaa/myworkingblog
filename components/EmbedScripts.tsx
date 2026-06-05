'use client'

import { useEffect } from 'react'

declare global {
  interface Window {
    twttr?: { widgets: { load: (el?: HTMLElement) => void } }
    instgrm?: { Embeds: { process: () => void } }
  }
}

function loadScript(src: string, id: string): Promise<void> {
  return new Promise((resolve) => {
    if (document.getElementById(id)) {
      resolve()
      return
    }

    const script = document.createElement('script')
    script.id = id
    script.src = src
    script.async = true
    script.onload = () => resolve()
    document.body.appendChild(script)
  })
}

export function EmbedScripts() {
  useEffect(() => {
    const init = async () => {
      const hasTwitter = document.querySelector('.twitter-tweet')
      const hasInstagram = document.querySelector('.instagram-media')

      if (hasTwitter) {
        await loadScript('https://platform.twitter.com/widgets.js', 'twitter-widgets')
        window.twttr?.widgets.load()
      }

      if (hasInstagram) {
        await loadScript('https://www.instagram.com/embed.js', 'instagram-embed')
        window.instgrm?.Embeds.process()
      }
    }

    init()
  }, [])

  return null
}
