import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { categories } from './categories'

export interface Article {
  slug: string
  category: string
  title: string
  description: string
  publishDate: string
  coverImage?: string
  tags?: string[]
  featured?: boolean
}

const contentDir = path.join(process.cwd(), 'content')

/** Read all articles from all category folders */
export function getAllArticles(): Article[] {
  const articles: Article[] = []

  for (const cat of categories) {
    const catDir = path.join(contentDir, cat.slug)
    if (!fs.existsSync(catDir)) continue

    const files = fs.readdirSync(catDir).filter((f) => f.endsWith('.mdx'))

    for (const file of files) {
      const slug = file.replace(/\.mdx$/, '')
      const fullPath = path.join(catDir, file)
      const raw = fs.readFileSync(fullPath, 'utf-8')
      const { data } = matter(raw)

      articles.push({
        slug,
        category: cat.slug,
        title: data.title ?? slug,
        description: data.description ?? '',
        publishDate: data.publishDate ?? new Date().toISOString().split('T')[0],
        coverImage: data.coverImage,
        tags: data.tags ?? [],
        featured: data.featured ?? false,
      })
    }
  }

  return articles.sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  )
}

/** Articles for a single category */
export function getArticlesByCategory(category: string): Article[] {
  return getAllArticles().filter((a) => a.category === category)
}

/** Featured articles only */
export function getFeaturedArticles(limit = 3): Article[] {
  return getAllArticles()
    .filter((a) => a.featured)
    .slice(0, limit)
}

/** Latest articles */
export function getLatestArticles(limit = 10): Article[] {
  return getAllArticles().slice(0, limit)
}

/** All category/slug pairs for static generation */
export function getAllArticlePaths(): { category: string; slug: string }[] {
  return getAllArticles().map((a) => ({ category: a.category, slug: a.slug }))
}

/** Raw MDX body (without frontmatter) */
export function getArticleContent(category: string, slug: string): string | undefined {
  const filePath = path.join(contentDir, category, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return undefined

  const raw = fs.readFileSync(filePath, 'utf-8')
  return matter(raw).content
}

/** Single article metadata */
export function getArticle(category: string, slug: string): Article | undefined {
  const filePath = path.join(contentDir, category, `${slug}.mdx`)
  if (!fs.existsSync(filePath)) return undefined

  const raw = fs.readFileSync(filePath, 'utf-8')
  const { data } = matter(raw)

  return {
    slug,
    category,
    title: data.title ?? slug,
    description: data.description ?? '',
    publishDate: data.publishDate ?? new Date().toISOString().split('T')[0],
    coverImage: data.coverImage,
    tags: data.tags ?? [],
    featured: data.featured ?? false,
  }
}
