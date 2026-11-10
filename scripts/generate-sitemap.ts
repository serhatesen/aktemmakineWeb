import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

const prisma = new PrismaClient()
const BASE_URL = 'https://aktemmakine.com'

async function main() {
  console.log('🗺  Generating sitemap.xml...\n')

  const urls: { loc: string; lastmod: string; changefreq: string; priority: string }[] = []

  // Homepage
  urls.push({ loc: BASE_URL + '/', lastmod: today(), changefreq: 'weekly', priority: '1.0' })

  // Products list
  urls.push({ loc: BASE_URL + '/urun', lastmod: today(), changefreq: 'weekly', priority: '0.9' })

  // Published products
  console.log('→ Adding published products...')
  const products = await prisma.product.findMany({ where: { status: 'published' } })
  for (const p of products) {
    const lastmod = p.updatedAt.toISOString().slice(0, 10)
    urls.push({
      loc: `${BASE_URL}/urun/${p.slug}`,
      lastmod,
      changefreq: 'monthly',
      priority: p.featured ? '0.8' : '0.6',
    })
  }
  console.log(`  ✓ ${products.length} product URLs`)

  // Brand pages
  console.log('→ Adding brand pages...')
  const brands = await prisma.brand.findMany()
  for (const b of brands) {
    urls.push({ loc: `${BASE_URL}/marka/${b.slug}`, lastmod: today(), changefreq: 'monthly', priority: '0.7' })
  }
  console.log(`  ✓ ${brands.length} brand URLs`)

  // Blog posts
  console.log('→ Adding blog posts...')
  const posts = await prisma.blogPost.findMany({ where: { status: 'published' } })
  for (const p of posts) {
    urls.push({ loc: `${BASE_URL}/blog/${p.slug}`, lastmod: p.updatedAt.toISOString().slice(0, 10), changefreq: 'monthly', priority: '0.5' })
  }
  urls.push({ loc: BASE_URL + '/blog', lastmod: today(), changefreq: 'weekly', priority: '0.5' })
  console.log(`  ✓ ${posts.length} blog URLs`)

  // Static pages
  console.log('→ Adding static pages...')
  const staticPages = [
    { path: '/arama', priority: '0.8' },
    { path: '/teklif-al', priority: '0.8' },
    { path: '/iletisim', priority: '0.7' },
    { path: '/servis', priority: '0.7' },
    { path: '/sektorler', priority: '0.6' },
    { path: '/temizlik-makinesi-kiralama', priority: '0.7' },
    { path: '/aparat/padler', priority: '0.5' },
    { path: '/aparat/aparatlar', priority: '0.5' },
    { path: '/aparat/kimyasallar', priority: '0.5' },
  ]
  for (const sp of staticPages) {
    urls.push({ loc: BASE_URL + sp.path, lastmod: today(), changefreq: 'monthly', priority: sp.priority })
  }
  console.log(`  ✓ ${staticPages.length} static page URLs`)

  // Build XML
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`

  fs.writeFileSync(path.resolve('public/sitemap.xml'), xml)
  console.log(`\n✅ Sitemap generated: public/sitemap.xml (${urls.length} URLs)`)

  // Generate redirect map for WP → new clean slugs
  console.log('\n→ Generating redirect map...')
  const wpProducts = await prisma.product.findMany({
    where: { slug: { startsWith: 'wp-' } },
  })
  const redirectMap: Record<string, string> = {}
  for (const p of wpProducts) {
    const wpSlug = p.slug.replace('wp-', '')
    const wpUrl = `/urun/${wpSlug}/`
    // Map to new clean slug if one exists (same name/brand)
    const matching = products.find((cp) =>
      cp.name.toLowerCase() === p.name.toLowerCase() ||
      cp.name.toLowerCase().includes(wpSlug.toLowerCase().replace(/-/g, ' '))
    )
    if (matching && matching.slug !== p.slug) {
      redirectMap[wpUrl] = `/urun/${matching.slug}`
    }
  }
  fs.writeFileSync(path.resolve('redirect_map.json'), JSON.stringify(redirectMap, null, 2))
  console.log(`  ✓ redirect_map.json (${Object.keys(redirectMap).length} redirects)`)

  // Generate nginx redirect include file
  if (Object.keys(redirectMap).length > 0) {
    const nginxLines = ['# Auto-generated WP → clean URL redirects']
    for (const [oldPath, newPath] of Object.entries(redirectMap)) {
      nginxLines.push(`location = ${oldPath} { return 301 ${newPath}; }`)
    }
    fs.writeFileSync(path.resolve('redirect_nginx.conf'), nginxLines.join('\n') + '\n')
    console.log(`  ✓ redirect_nginx.conf`)
  }
}

function today(): string {
  return new Date().toISOString().slice(0, 10)
}

function escapeXml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
