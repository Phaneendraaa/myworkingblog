import type { Root, Paragraph, Link, Text, Parent } from 'mdast'
import type { Plugin } from 'unified'
import {
  getYouTubeId,
  isEmbeddableMediaUrl,
  isInstagramUrl,
  isTwitterStatusUrl,
} from './embeds'

function getUrlFromParagraph(node: Paragraph): string | null {
  const children = node.children ?? []

  if (children.length === 1) {
    const child = children[0]

    if (child.type === 'link') {
      const url = (child as Link).url
      return isEmbeddableMediaUrl(url) ? url : null
    }

    if (child.type === 'text') {
      const url = (child as Text).value.trim()
      return isEmbeddableMediaUrl(url) ? url : null
    }
  }

  return null
}

function toEmbedHtml(url: string): string | null {
  const trimmed = url.trim()
  const youtubeId = getYouTubeId(trimmed)

  if (youtubeId) {
    return `<div class="yt-embed"><iframe src="https://www.youtube.com/embed/${youtubeId}" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen loading="lazy"></iframe></div>`
  }

  if (isTwitterStatusUrl(trimmed)) {
    return `<div class="tweet-embed"><blockquote class="twitter-tweet" data-dnt="true"><a href="${trimmed}">View on X</a></blockquote></div>`
  }

  if (isInstagramUrl(trimmed)) {
    const permalink = `${trimmed.split('?')[0].replace(/\/$/, '')}/`
    return `<div class="instagram-embed"><blockquote class="instagram-media" data-instgrm-captioned data-instgrm-permalink="${permalink}" data-instgrm-version="14"><a href="${permalink}">View on Instagram</a></blockquote></div>`
  }

  return null
}

/** Turn bare YouTube / X / Instagram URLs into inline HTML embeds at compile time */
export const remarkEmbedMedia: Plugin<[], Root> = () => (tree) => {
  const visit = (parent: Parent) => {
    for (let i = 0; i < parent.children.length; i++) {
      const node = parent.children[i]

      if (node.type === 'paragraph') {
        const url = getUrlFromParagraph(node as Paragraph)
        if (url) {
          const html = toEmbedHtml(url)
          if (html) {
            parent.children[i] = { type: 'html', value: html }
            continue
          }
        }
      }

      if ('children' in node && Array.isArray(node.children)) {
        visit(node as Parent)
      }
    }
  }

  visit(tree)
}
