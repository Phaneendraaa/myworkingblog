import Link from 'next/link'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { ArticleCard } from '@/components/ArticleCard'
import { getFeaturedArticles, getLatestArticles, getArticlesByCategory } from '@/lib/articles'
import { categories } from '@/lib/categories'
import { siteConfig } from '@/lib/site'

export default function HomePage() {
  const featured = getFeaturedArticles(3)
  const latest = getLatestArticles(8)

  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="container hero__inner">
            <h1 className="hero__title">{siteConfig.name}</h1>
            <p className="hero__tagline">{siteConfig.tagline}</p>
          </div>
        </section>

        {featured.length > 0 && (
          <section className="container mt-section">
            <h2 className="section-title">Featured</h2>
            <div className="grid-featured" style={{ marginTop: '1.5rem' }}>
              {featured.map((article) => (
                <ArticleCard key={`${article.category}/${article.slug}`} article={article} featured />
              ))}
            </div>
          </section>
        )}

        <section className="container mt-section">
          <h2 className="section-title">Latest Articles</h2>
          <div className="grid-articles" style={{ marginTop: '1.5rem' }}>
            {latest.map((article) => (
              <ArticleCard key={`${article.category}/${article.slug}`} article={article} />
            ))}
          </div>
        </section>

        {categories.map((cat) => {
          const articles = getArticlesByCategory(cat.slug).slice(0, 4)
          if (articles.length === 0) return null

          return (
            <section key={cat.slug} className="container mt-section">
              <div className="section-header">
                <h2 className="section-title">{cat.name}</h2>
                <Link href={`/${cat.slug}`} className="section-link">
                  View all →
                </Link>
              </div>
              <div className="grid-articles">
                {articles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </section>
          )
        })}
      </main>
      <Footer />
    </>
  )
}
