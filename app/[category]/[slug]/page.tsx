import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { Breadcrumb } from '@/components/Breadcrumb'
import { EmbedScripts } from '@/components/EmbedScripts'
import {
  getAllArticlePaths,
  getArticle,
  getArticleContent,
  getArticlesByCategory,
} from '@/lib/articles'
import { getCategoryBySlug } from '@/lib/categories'
import { compileMDX } from '@/lib/mdx'
import { buildArticleMetadata } from '@/lib/seo'

export function generateStaticParams() {
  return getAllArticlePaths()
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}) {
  const { category, slug } = await params
  const article = getArticle(category, slug)
  if (!article) return {}
  return buildArticleMetadata(article)
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ category: string; slug: string }>
}) {
  const { category, slug } = await params
  const article = getArticle(category, slug)
  const categoryMeta = getCategoryBySlug(category)
  if (!article || !categoryMeta) notFound()

  const content = getArticleContent(category, slug)
  if (!content) notFound()

  const MDXContent = await compileMDX(content)
  const related = getArticlesByCategory(category)
    .filter((a) => a.slug !== slug)
    .slice(0, 5)

  return (
    <>
      <Header activeCategory={category} />
      <main className="container article-page">
        <Breadcrumb
          items={[
            { label: 'Home', href: '/' },
            { label: categoryMeta.name, href: `/${category}` },
            { label: article.title },
          ]}
        />

        <div className="article-layout">
          <article>
            <header className="article-header">
              <Link href={`/${category}`} className="article-header__category">
                {categoryMeta.name}
              </Link>
              <h1 className="article-header__title">{article.title}</h1>
              <p className="article-header__meta">
                <time dateTime={article.publishDate}>{formatDate(article.publishDate)}</time>
              </p>
            </header>

            {article.coverImage && (
              <div className="article-cover-wrap">
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  width={1200}
                  height={675}
                  className="article-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 672px"
                />
              </div>
            )}

            <div className="prose">
              <MDXContent />
            </div>

            {article.tags && article.tags.length > 0 && (
              <div className="article-tags">
                {article.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </article>

          {related.length > 0 && (
            <aside>
              <div className="sidebar__widget">
                <p className="sidebar__title">More in {categoryMeta.name}</p>
                <ul className="sidebar__list">
                  {related.map((a) => (
                    <li key={a.slug}>
                      <Link href={`/${a.category}/${a.slug}`} className="sidebar__link">
                        {a.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          )}
        </div>
      </main>
      <Footer />
      <EmbedScripts />
    </>
  )
}
