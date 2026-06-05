import type { MDXComponents } from 'mdx/types'
import { isEmbeddableMediaUrl, isBareMediaLink } from '@/lib/embeds'
import { MediaEmbed } from '@/components/MediaEmbed'
import { MdxImage } from '@/components/MdxImage'

function getLinkText(children: React.ReactNode): string {
  if (typeof children === 'string') return children
  if (Array.isArray(children) && children.length === 1 && typeof children[0] === 'string') {
    return children[0]
  }
  return ''
}

function getEmbeddableUrlFromChildren(children: React.ReactNode): string | null {
  if (typeof children === 'string') {
    const trimmed = children.trim()
    return isEmbeddableMediaUrl(trimmed) ? trimmed : null
  }

  if (Array.isArray(children) && children.length === 1) {
    return getEmbeddableUrlFromChildren(children[0])
  }

  return null
}

export function useMDXComponents(): MDXComponents {
  return {
    MediaEmbed,

    p: ({ children, ...props }) => {
      const embedUrl = getEmbeddableUrlFromChildren(children)
      if (embedUrl) return <MediaEmbed url={embedUrl} />

      return <p {...props}>{children}</p>
    },

    a: ({ href, children, ...props }) => {
      if (href && isEmbeddableMediaUrl(href)) {
        const childText = getLinkText(children)
        if (!childText || isBareMediaLink(href, childText)) {
          return <MediaEmbed url={href} />
        }
      }

      return (
        <a href={href} {...props} target="_blank" rel="noopener noreferrer">
          {children}
        </a>
      )
    },

    img: ({ src, alt, width, height, title }) => (
      <MdxImage src={src} alt={alt} width={width} height={height} title={title} />
    ),
  }
}
