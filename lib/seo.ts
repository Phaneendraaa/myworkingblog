import type { Metadata } from 'next'
import { siteConfig } from './site'
import type { Article } from './articles'

export function buildPageMetadata({
  title,
  description,
  path = '',
  image,
  type = 'website',
}: {
  title: string
  description: string
  path?: string
  image?: string
  type?: 'website' | 'article'
}): Metadata {
  const url = `${siteConfig.url}${path}`
  const ogImage = image?.startsWith('http')
    ? image
    : image
      ? `${siteConfig.url}${image}`
      : `${siteConfig.url}/og-default.png`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type,
      images: [{ url: ogImage, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  }
}

export function buildArticleMetadata(article: Article): Metadata {
  return buildPageMetadata({
    title: `${article.title} | ${siteConfig.name}`,
    description: article.description,
    path: `/${article.category}/${article.slug}`,
    image: article.coverImage,
    type: 'article',
  })
}
