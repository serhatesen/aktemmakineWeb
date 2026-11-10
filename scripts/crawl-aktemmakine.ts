import * as cheerio from 'cheerio'
import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

const BASE_URL = 'https://aktemmakine.com'
const DELAY_MS = 800
const MAX_RETRIES = 2
const FETCH_TIMEOUT = 10000
const CONCURRENCY = 4

const prisma = new PrismaClient()

interface PageSEO {
  url: string
  status: number
  title: string | null
  metaDescription: string | null
  metaKeywords: string | null
  h1: string[]
  h2: string[]
  schemaJsonLd: string[]
  internalLinks: string[]
  canonicalUrl: string | null
  ogTitle: string | null
  ogDescription: string | null
  ogImage: string | null
  error?: string
}

async function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}

async function fetchWithRetry(url: string, retries = MAX_RETRIES): Promise<{ html: string; status: number }> {
  for (let i = 0; i < retries; i++) {
    try {
      const controller = new AbortController()
      const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT)
      const res = await fetch(url, { signal: controller.signal, headers: { 'User-Agent': 'AktemMakine-Crawler/1.0 (SEO Audit Bot)' } })
      clearTimeout(timeout)
      if (res.status === 429) {
        const wait = Math.pow(2, i + 1) * 1000
        console.warn(`  ⚠ 429 on ${url}, waiting ${wait}ms`)
        await delay(wait)
        continue
      }
      const html = await res.text()
      return { html, status: res.status }
    } catch (e) {
      if (i === retries - 1) return { html: '', status: 0 }
      await delay(1000 * (i + 1))
    }
  }
  return { html: '', status: 0 }
}

function parseSEO(html: string, url: string, status: number): PageSEO {
  const $ = cheerio.load(html)
  return {
    url,
    status,
    title: $('title').first().text().trim() || null,
    metaDescription: $('meta[name="description"]').attr('content')?.trim() || null,
    metaKeywords: $('meta[name="keywords"]').attr('content')?.trim() || null,
    h1: $('h1').map((_, el) => $(el).text().trim()).get(),
    h2: $('h2').map((_, el) => $(el).text().trim()).get(),
    schemaJsonLd: $('script[type="application/ld+json"]').map((_, el) => $(el).html() || '').get(),
    internalLinks: $('a[href]')
      .map((_, el) => $(el).attr('href') || '')
      .get()
      .filter((h: string) => h.startsWith('/') || h.startsWith(BASE_URL))
      .slice(0, 50),
    canonicalUrl: $('link[rel="canonical"]').attr('href')?.trim() || null,
    ogTitle: $('meta[property="og:title"]').attr('content')?.trim() || null,
    ogDescription: $('meta[property="og:description"]').attr('content')?.trim() || null,
    ogImage: $('meta[property="og:image"]').attr('content')?.trim() || null,
  }
}

async function parseSitemap(url: string): Promise<string[]> {
  try {
    const { html } = await fetchWithRetry(url)
    const $ = cheerio.load(html, { xmlMode: true })
    const urls: string[] = []

    // sitemap_index.xml → nested sitemaps
    $('sitemap loc').each((_, el) => {
      urls.push($(el).text().trim())
    })

    // regular sitemap → direct URLs
    $('url loc').each((_, el) => {
      urls.push($(el).text().trim())
    })

    return urls
  } catch (e) {
    console.error(`Failed to parse sitemap ${url}:`, e)
    return []
  }
}

async function writePageToDb(page: PageSEO) {
  try {
    // Generate path from URL
    const pathName = page.url.replace(BASE_URL, '') || '/'
    if (!pathName || pathName === '/') return

    // Only store for static pages (not products, not blog posts)
    if (pathName.startsWith('/urun/') || pathName.startsWith('/urun-kategori/')) return
    if (/\/\d{4}\/\d{2}\/\d{2}\//.test(pathName)) return // blog posts

    const existing = await prisma.page.findUnique({ where: { path: pathName } })
    const pageData = {
      metaTitle: page.title,
      metaDescription: page.metaDescription,
      h1: page.h1[0] || null,
      h2: page.h2.slice(0, 6).join('\n') || null,
      schemaJsonLd: page.schemaJsonLd[0] || null,
      status: 'published',
    }

    if (existing) {
      const needsUpdate = !existing.metaTitle || !existing.metaDescription || !existing.h1
      if (needsUpdate) {
        await prisma.page.update({ where: { path: pathName }, data: pageData })
      }
    } else {
      await prisma.page.create({ data: { path: pathName, ...pageData } })
    }
  } catch (_) {
    // skip duplicate/invalid
  }
}

function categorizeProductSlug(url: string): string | null {
  const match = url.match(/\/urun\/([^/]+)\/$/)
  return match ? match[1] : null
}

async function writeProductSeoToDb(page: PageSEO) {
  const wpSlug = categorizeProductSlug(page.url)
  if (!wpSlug) return

  try {
    await prisma.product.upsert({
      where: { slug: `wp-${wpSlug}` },
      update: {
        name: page.title?.replace(/ - Aktem Makine.*$/, '') || wpSlug,
        shortDescription: page.metaDescription?.slice(0, 200) || '',
        description: page.h1.join('\n') + '\n' + page.h2.slice(0, 6).join('\n'),
        metaTitle: page.title,
        metaDescription: page.metaDescription,
        h1: page.h1[0] || null,
        h2: page.h2.slice(0, 6).join('\n') || null,
        schemaJsonLd: page.schemaJsonLd.find((s) => s.includes('Product')) || page.schemaJsonLd[0] || null,
        images: JSON.stringify([]),
      },
      create: {
        slug: `wp-${wpSlug}`,
        name: page.title?.replace(/ - Aktem Makine.*$/, '') || wpSlug,
        brandId: 'karcher',
        categoryId: (await prisma.category.findFirst())?.id || 'genel',
        shortDescription: page.metaDescription?.slice(0, 200) || '',
        description: page.h1.join('\n') + '\n' + page.h2.slice(0, 6).join('\n'),
        metaTitle: page.title,
        metaDescription: page.metaDescription,
        h1: page.h1[0] || null,
        h2: page.h2.slice(0, 6).join('\n') || null,
        schemaJsonLd: page.schemaJsonLd.find((s) => s.includes('Product')) || page.schemaJsonLd[0] || null,
        images: JSON.stringify([]),
        status: 'draft',
        features: JSON.stringify([]),
        specifications: JSON.stringify({}),
        usageAreas: JSON.stringify([]),
      },
    })
  } catch (_: unknown) {
    // skip
  }
}

async function crawlUrlsSequentially(urls: string[], outputPath: string): Promise<PageSEO[]> {
  const results: PageSEO[] = []
  let completed = 0

  for (let i = 0; i < urls.length; i++) {
    const url = urls[i]
    completed++

    if (completed % 10 === 0 || completed === urls.length) {
      console.log(`  [${completed}/${urls.length}] ${url.replace(BASE_URL, '')}`)
    }

    try {
      const { html, status } = await fetchWithRetry(url)
      const seo = parseSEO(html, url, status)
      results.push(seo)
      await writePageToDb(seo)
      await writeProductSeoToDb(seo)
    } catch (e) {
      results.push({
        url,
        status: 0,
        title: null, metaDescription: null, metaKeywords: null,
        h1: [], h2: [], schemaJsonLd: [], internalLinks: [],
        canonicalUrl: null, ogTitle: null, ogDescription: null, ogImage: null,
        error: String(e),
      })
    }

    await delay(DELAY_MS)
  }
  return results
}

async function main() {
  console.log('🔍 Starting crawl of aktemmakine.com\n')

  console.log('→ Fetching sitemap index...')
  const sitemapIndexUrl = `${BASE_URL}/sitemap_index.xml`
  const sitemapUrls = await parseSitemap(sitemapIndexUrl)

  const nestedSitemaps = sitemapUrls.filter((u) => u.endsWith('.xml'))
  console.log(`  Found ${nestedSitemaps.length} nested sitemaps`)

  console.log('\n→ Parsing child sitemaps...')
  const allUrls: string[] = []

  for (let i = 0; i < nestedSitemaps.length; i++) {
    const sitemapUrl = nestedSitemaps[i]
    const name = sitemapUrl.replace(BASE_URL + '/', '')
    const urls = await parseSitemap(sitemapUrl)
    allUrls.push(...urls)
    console.log(`  [${i + 1}/${nestedSitemaps.length}] ${name}: ${urls.length} URLs`)
    await delay(500)
  }

  const skipPatterns = ['/sepet/', '/odeme/', '/checkout/', '/cart/', '/my-account/', '/hesabim/', '/wishlist/']
  const filteredUrls = allUrls.filter((u) => !skipPatterns.some((p) => u.includes(p)))
  console.log(`\n  Total crawlable URLs: ${filteredUrls.length}`)

  const outputDir = path.resolve('scripts/output')
  const dateStr = new Date().toISOString().slice(0, 10)
  const outputPath = path.join(outputDir, `crawl_${dateStr}.json`)

  console.log('\n→ Crawling pages...')
  const results = await crawlUrlsSequentially(filteredUrls, outputPath)

  const audit = {
    crawledAt: new Date().toISOString(),
    totalPages: filteredUrls.length,
    successCount: results.filter((r) => r.status >= 200 && r.status < 300).length,
    errorCount: results.filter((r) => r.status === 0 || r.status >= 400).length,
    missingTitle: results.filter((r) => !r.title || r.title.length < 10).length,
    missingDescription: results.filter((r) => !r.metaDescription).length,
    missingH1: results.filter((r) => r.h1.length === 0).length,
    missingH2: results.filter((r) => r.h2.length === 0).length,
    missingSchema: results.filter((r) => r.schemaJsonLd.length === 0).length,
    pages: results,
  }

  fs.writeFileSync(outputPath, JSON.stringify(audit, null, 2))
  console.log(`\n✅ Crawl complete! Output: ${outputPath}`)
  console.log(`   Pages: ${filteredUrls.length} | Success: ${audit.successCount} | Errors: ${audit.errorCount}`)
  console.log(`   Missing: Title=${audit.missingTitle} | Desc=${audit.missingDescription} | H1=${audit.missingH1} | Schema=${audit.missingSchema}`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
