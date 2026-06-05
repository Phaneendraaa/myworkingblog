import type { MetadataRoute } from 'next'
import { getAllArticles } from '@/lib/articles'
import { categories } from '@/lib/categories'
import { siteConfig } from '@/lib/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url

  const home = {
    url: base,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: 1,
  }

  const categoryPages = categories.map((cat) => ({
    url: `${base}/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  const articlePages = getAllArticles().map((article) => ({
    url: `${base}/${article.category}/${article.slug}`,
    lastModified: new Date(article.publishDate),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [home, ...categoryPages, ...articlePages]
}
