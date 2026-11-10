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
    // WP "Nilfisk" sayfası bir ürün değil marka sayfasıydı; adı sadece marka adı olan
    // wp girdisini genel isim-arama eşleşmesine düşürmeden marka sayfasına yönlendir
    if (wpSlug === 'nilfisk') {
      redirectMap[wpUrl] = '/marka/nilfisk'
      continue
    }
    // Map to new clean slug if one exists (same name/brand)
    const matching = products.find((cp) =>
      cp.name.toLowerCase() === p.name.toLowerCase() ||
      cp.name.toLowerCase().includes(wpSlug.toLowerCase().replace(/-/g, ' '))
    )
    if (matching && matching.slug !== p.slug) {
      redirectMap[wpUrl] = `/urun/${matching.slug}`
    }
  }

  // Kalıcı slug redirect'leri (Nilfisk Viper yeniden adlandırma, 2026-11)
  const legacySlugRedirects: Record<string, string> = {
    '/marka/viper': '/marka/nilfisk-viper',
    '/urun/viper-as380b': '/urun/nilfisk-viper-as380b',
    '/urun/viper-as430c': '/urun/nilfisk-viper-as430c',
    '/urun/viper-as4325b': '/urun/nilfisk-viper-as4325b',
    '/urun/viper-as4335c': '/urun/nilfisk-viper-as4335c',
    '/urun/viper-as510b': '/urun/nilfisk-viper-as510b',
    '/urun/viper-as5160': '/urun/nilfisk-viper-as5160',
    '/urun/viper-as5160t': '/urun/nilfisk-viper-as5160t',
    '/urun/viper-as530r': '/urun/nilfisk-viper-as530r',
    '/urun/viper-as850r': '/urun/nilfisk-viper-as850r',
    '/urun/viper-as1050r': '/urun/nilfisk-viper-as1050r',
    '/urun/viper-ls160-ctr': '/urun/nilfisk-viper-ls160-ctr',
    '/urun/viper-dsu15': '/urun/nilfisk-viper-dsu15',
    '/urun/viper-lsu375': '/urun/nilfisk-viper-lsu375',
    '/urun/viper-ros1300': '/urun/nilfisk-viper-ros1300',
    '/urun/viper-wolf130': '/urun/nilfisk-viper-wolf130',
    '/urun/viper-car275': '/urun/nilfisk-viper-car275',
    '/urun/viper-cex410': '/urun/nilfisk-viper-cex410',
  }
  Object.assign(redirectMap, legacySlugRedirects)

  // Hedef varlık koruması: legacy redirect hedefleri DB'de gerçekten mevcut mu?
  // (Eksik hedef build'i durdurmaz, yalnızca uyarı verir.)
  const productSlugs = new Set(products.map((p) => p.slug))
  const brandSlugs = new Set(brands.map((b) => b.slug))
  for (const [from, to] of Object.entries(legacySlugRedirects)) {
    const targetSlug = to.replace(/^\/(urun|marka)\//, '')
    const exists = to.startsWith('/marka/') ? brandSlugs.has(targetSlug) : productSlugs.has(targetSlug)
    if (!exists) {
      console.warn(`  ⚠ UYARI: legacy redirect hedefi bulunamadı: ${from} -> ${to}`)
    }
  }

  fs.writeFileSync(path.resolve('redirect_map.json'), JSON.stringify(redirectMap, null, 2))
  console.log(`  ✓ redirect_map.json (${Object.keys(redirectMap).length} redirects)`)

  // Generate nginx redirect include file
  if (Object.keys(redirectMap).length > 0) {
    const nginxLines = ['# Auto-generated WP → clean URL redirects']
    const emitted = new Set<string>()
    for (const [oldPath, newPath] of Object.entries(redirectMap)) {
      // Hem sondaki eğik çizgili hem eğik çizgisiz varyantı yayınla ki
      // /urun/viper-as530r/ 301'lenmeden SPA soft-404'e düşmesin
      const base = oldPath.replace(/\/+$/, '')
      for (const loc of [base, `${base}/`]) {
        if (emitted.has(loc)) continue
        emitted.add(loc)
        nginxLines.push(`location = ${loc} { return 301 ${newPath}; }`)
      }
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
