import Link from 'next/link'
import { categories } from '@/lib/categories'
import { siteConfig } from '@/lib/site'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <p className="footer-brand">{siteConfig.name}</p>
            <p className="footer-desc">{siteConfig.description}</p>
          </div>
          <div>
            <p className="footer-heading">Categories</p>
            <ul className="footer-list">
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer-heading">More</p>
            <ul className="footer-list">
              {categories.slice(5).map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/${cat.slug}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          © {year} {siteConfig.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
