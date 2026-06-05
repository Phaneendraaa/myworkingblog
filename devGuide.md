# Developer Guide — Adding a Blog Article

This guide explains how to publish a new article on this site. You do **not** need to edit any React code, create routes, or touch the database. Just add an MDX file, upload images, and push to GitHub.

---

## How it works (30-second overview)

1. You create an `.mdx` file inside `content/<category>/`
2. You add frontmatter at the top (title, description, date, etc.)
3. You write the article body in Markdown/MDX below the frontmatter
4. Next.js reads all MDX files at **build time** and automatically creates:
   - The article page (`/category/article-slug`)
   - Homepage listings (featured, latest, category sections)
   - Category page listing
   - SEO metadata, sitemap, and Open Graph tags

**Your only job:** create the MDX file and push to GitHub.

---

## Customize your site name and branding

Before deploying, set your site name, tagline, and description in **`lib/site.ts`**:

```typescript
export const siteConfig = {
  name: 'MagicPush',           // shown in header, homepage, browser tab
  tagline: 'Your data Your life',    // shown on homepage hero
  description: 'Nothing.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com',
  adsenseClientId: process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID ?? '',
}
```

| Field | Where it appears |
|-------|------------------|
| `name` | Header logo, homepage title, page titles, footer |
| `tagline` | Homepage hero subtitle |
| `description` | Homepage SEO meta description, footer text |

Also set your production URL in `.env.local` (or Vercel environment variables):

```env
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
```

### Google AdSense (auto ads)

This site uses **AdSense auto ads** — no manual ad banners are placed in the layout. To enable, add your publisher ID:

```env
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
```

Google will automatically place ads on your pages. No other setup is required.

---

## Step 1 — Pick a category

Every article belongs to exactly one category. Choose the folder that matches your topic:

| Category       | Folder              | Example URL                              |
|----------------|---------------------|------------------------------------------|
| Finance        | `content/finance/`  | `/finance/best-credit-cards-2026`        |
| Stock Market   | `content/stock-market/` | `/stock-market/apple-stock-analysis` |
| Business       | `content/business/` | `/business/startup-funding-guide`          |
| Technology     | `content/technology/` | `/technology/spring-boot-roadmap`      |
| AI             | `content/ai/`       | `/ai/chatgpt-productivity-tips`          |
| Careers        | `content/careers/`  | `/careers/resume-tips-2026`              |
| Real Estate    | `content/real-estate/` | `/real-estate/buying-first-home`      |
| Insurance      | `content/insurance/` | `/insurance/health-plan-comparison`     |
| Sports         | `content/sports/`   | `/sports/real-madrid-vs-barcelona`       |
| General        | `content/general/`  | `/general/weekend-reading`               |

The **filename** (without `.mdx`) becomes the **URL slug**.

```
content/finance/best-credit-cards-2026.mdx
         ↓
URL: /finance/best-credit-cards-2026
```

**Naming tips:**
- Use lowercase letters
- Use hyphens instead of spaces (`my-article-title`, not `My Article Title`)
- Keep it short and descriptive
- Do not use special characters

---

## Step 2 — Create the MDX file

Create a new file inside the correct category folder.

**Example:** `content/finance/best-credit-cards-2026.mdx`

```mdx
---
title: Best Credit Cards for 2026
description: A practical guide to the top credit cards for rewards, travel, and everyday spending in 2026.
category: finance
publishDate: 2026-06-05
coverImage: /images/credit-cards.jpg
tags:
  - credit cards
  - personal finance
  - rewards
featured: false
---

# Best Credit Cards for 2026

Your article content starts here. Write in normal Markdown.

## Section heading

Paragraph text goes here.

- Bullet point one
- Bullet point two

**Bold text** and *italic text* work as expected.
```

---

## Step 3 — Understand the frontmatter

Frontmatter is the YAML block between `---` lines at the very top of the file. It controls metadata, SEO, and how the article appears on the site.

| Field         | Required | Description |
|---------------|----------|-------------|
| `title`       | Yes      | Article headline shown on the page and in search results |
| `description` | Yes      | Short summary used for SEO meta description and article cards (1–2 sentences) |
| `category`    | Yes      | Must match the folder name exactly (e.g. `finance`, `stock-market`) |
| `publishDate` | Yes      | Publication date in `YYYY-MM-DD` format. Used for sorting (newest first) |
| `coverImage`  | No       | Path to cover image in `public/images/`. Example: `/images/my-photo.jpg` |
| `tags`        | No       | List of topic tags shown at the bottom of the article |
| `featured`    | No       | Set to `true` to show on the homepage Featured section. Default: `false` |

### Field details

**`title`** — Keep it clear and under ~60 characters for best SEO.

**`description`** — This appears in Google search results and social media previews. Write a compelling 1–2 sentence summary.

**`category`** — Must exactly match one of the category folder names:

```
finance | stock-market | business | technology | ai | careers | real-estate | insurance | sports | general
```

**`publishDate`** — Articles are sorted by this date (newest first). Use today's date when publishing.

**`coverImage`** — Optional but recommended. Path always starts with `/images/`. If omitted, a colored placeholder is shown.

**`tags`** — Optional list for organizing content. Shown as pills at the bottom of the article.

**`featured`** — Only `true` or `false`. Featured articles appear in the homepage "Featured" section (max 3 shown).

---

## Step 4 — Add images

### Cover image (article card + header)

1. Save your image to `public/images/`
2. Reference it in frontmatter:

```yaml
coverImage: /images/my-cover.jpg
```

### Images inside the article

Use standard Markdown image syntax:

```mdx
![Alt text describing the image](/images/my-chart.png)
```

**Rules:**
- Store all images in `public/images/`
- Always include meaningful `alt` text (good for SEO and accessibility)
- Supported formats: `.jpg`, `.png`, `.webp`, `.svg`
- Images are automatically optimized, lazy-loaded, and responsive

**Example:**

```
public/images/apple-chart.png        ← file on disk
![Apple stock chart](/images/apple-chart.png)   ← reference in MDX
```

---

## Step 5 — Embed YouTube videos

Paste a YouTube URL on its own line in the article body. It automatically becomes an embedded video player.

```mdx
Check out this analysis:

https://www.youtube.com/watch?v=VIDEO_ID_HERE
```

Supported URL formats:

```
https://www.youtube.com/watch?v=VIDEO_ID
https://youtu.be/VIDEO_ID
```

**Important:** The URL must be on its own line (not inside a sentence). The site detects bare YouTube links and replaces them with an embed.

---

## Step 6 — Embed X / Twitter posts

Paste an X or Twitter **post** URL on its own line:

```mdx
https://x.com/username/status/1234567890123456789
```

Also works with:

```
https://twitter.com/username/status/1234567890123456789
```

The tweet renders on your page. Videos inside tweets play inline — visitors stay on your site.

---

## Step 7 — Embed Instagram posts and reels

Paste an Instagram post or reel URL on its own line:

```mdx
https://www.instagram.com/p/POST_ID/

https://www.instagram.com/reel/REEL_ID/
```

Supported formats:

```
https://www.instagram.com/p/POST_ID/
https://www.instagram.com/reel/REEL_ID/
https://www.instagram.com/reels/REEL_ID/
https://www.instagram.com/tv/VIDEO_ID/
```

The post or reel renders inline on your page.

---

## Step 8 — Write the article body

Below the frontmatter, write content using **Markdown**. Common formatting:

```mdx
# Main heading (H1) — usually matches your title

## Section heading (H2)

### Sub-section (H3)

Regular paragraph text.

**Bold** and *italic* text.

- Unordered list item
- Another item

1. Ordered list item
2. Another item

> Blockquote for highlighting a key point.

[Link text](https://example.com)

| Column 1 | Column 2 |
|----------|----------|
| Data     | Data     |

---

Horizontal rule above this line.
```

You do not need to import any components. YouTube, X/Twitter, Instagram, and images are handled automatically.

---

## Step 9 — Preview locally

Before pushing, run the dev server and check your article:

```bash
npm install        # first time only
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and navigate to your article:

```
http://localhost:3000/finance/best-credit-cards-2026
```

**Checklist before publishing:**
- [ ] Title and description look correct
- [ ] Cover image loads
- [ ] Article appears on the category page (`/finance`)
- [ ] Article appears on the homepage (if `featured: true` or it's recent)
- [ ] YouTube / X / Instagram embeds render inline on the page
- [ ] No typos in frontmatter (wrong `category` = article won't appear)

---

## Step 10 — Push to GitHub

Once you are happy with the article:

```bash
git add content/finance/best-credit-cards-2026.mdx
git add public/images/my-cover.jpg
git commit -m "Add article: Best Credit Cards for 2026"
git push
```

If deployed on Vercel, the site rebuilds automatically. Within a few minutes your article is live with:
- Full SEO metadata
- Sitemap entry
- Homepage and category listings updated

---

## Complete example article

**File:** `content/stock-market/apple-stock-analysis.mdx`

```mdx
---
title: Apple Stock Analysis
description: A balanced look at Apple's stock outlook, key metrics, and what investors should watch in 2026.
category: stock-market
publishDate: 2026-06-05
coverImage: /images/apple-stock.jpg
tags:
  - AAPL
  - stock analysis
  - tech stocks
featured: true
---

# Apple Stock Analysis

Apple remains one of the most widely held stocks in the world.

## Revenue drivers

Services revenue continues to grow as a percentage of total sales.

## Chart

![Apple stock performance](/images/apple-chart.png)

## Video analysis

https://www.youtube.com/watch?v=YOUR_VIDEO_ID

## Market reaction

https://x.com/analyst/status/1234567890123456789

## Bottom line

Compare current valuation to historical averages before making investment decisions.
```

**Resulting URL:** `/stock-market/apple-stock-analysis`

---

## What updates automatically

When you add or edit an MDX file and redeploy, these update with no extra work:

| What                    | Where                                      |
|-------------------------|--------------------------------------------|
| Article page            | `/category/article-slug`                   |
| Category listing        | `/category`                                |
| Homepage — Featured     | Articles with `featured: true`             |
| Homepage — Latest       | All articles, sorted by `publishDate`      |
| Homepage — Category sections | Latest 4 per category               |
| Page title & meta description | Browser tab + Google search          |
| Open Graph / Twitter cards | Social media previews                 |
| sitemap.xml             | `/sitemap.xml`                             |
| robots.txt              | `/robots.txt`                              |

---

## Common mistakes

| Problem | Cause | Fix |
|---------|-------|-----|
| Article not found (404) | Wrong folder or filename typo | Check file is in `content/<category>/<slug>.mdx` |
| Article missing from category page | `category` in frontmatter doesn't match folder | Set `category: finance` when file is in `content/finance/` |
| Cover image broken | Wrong path | Use `/images/filename.jpg` (starts with `/images/`) |
| YouTube / X / Instagram not embedding | URL is inside a sentence | Put the URL on its own line |
| Article not in Featured | `featured` not set | Add `featured: true` to frontmatter |
| Old article shows above new one | `publishDate` is older | Use a more recent `publishDate` |

---

## Editing an existing article

1. Open the `.mdx` file in `content/<category>/`
2. Edit the frontmatter and/or body
3. Save and push to GitHub

The page rebuilds automatically. You never need to delete and recreate routes.

---

## Deleting an article

1. Delete the `.mdx` file from `content/<category>/`
2. Optionally delete unused images from `public/images/`
3. Push to GitHub

The article page is removed on the next build.

---

## Environment setup (one-time)

Copy `.env.example` to `.env.local` for local development:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

For production on Vercel, set `NEXT_PUBLIC_SITE_URL` to your real domain (e.g. `https://yourdomain.com`). This is used for canonical URLs, sitemap, and social previews.

Optionally add your AdSense publisher ID for auto ads:

```env
NEXT_PUBLIC_ADSENSE_CLIENT_ID=ca-pub-XXXXXXXXXXXXXXXX
```

---

## Quick reference

```
Create article:     content/<category>/<slug>.mdx
Upload images:      public/images/<filename>
Preview locally:    npm run dev
Article URL:        /<category>/<slug>
Category URL:       /<category>
Homepage:           /
```

**Minimum frontmatter to publish:**

```yaml
---
title: Your Article Title
description: One or two sentence summary for SEO.
category: finance
publishDate: 2026-06-05
---
```

That is everything you need to publish content on this site.
