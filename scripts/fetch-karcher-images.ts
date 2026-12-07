// Kärcher TR resmi ürün sayfalarından ana görseli indirir (og:image), DB yollarını .svg → .jpg çevirir.
// Kullanım: npx tsx scripts/fetch-karcher-images.ts
import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

const prisma = new PrismaClient()

const BASE = 'https://www.karcher.com/tr/tr/'
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'

// DB slug → karcher.com TR ürün sayfası (başlığı modelle birebir eşleşenler)
const MAPPING: Record<string, string> = {
  'karcher-vcc-6-cyclonex-dualcontrol-bw': 'ev-bahce/urunler/vcc-6-cyclonex-dualcontrol-bw-toz-torbasiz-supurge-p13494220',
  'karcher-k-5-classic': 'ev-bahce/urunler/k-5-classic-basincli-yikama-makinesi-p19507000',
  'karcher-se-5': 'ev-bahce/urunler/se-5-hali-ve-koltuk-yikama-makinesi-p10812300',
  'karcher-nt-70-2-me-classic': 'profesyonel/urunler/nt-70-2-me-classic-islak-kuru-elektrikli-supurge-p16672240',
  'karcher-t-11-1-classic': 'profesyonel/urunler/t-11-1-classic-elektrikli-supurge-p15271970',
  'karcher-puzzi-4-30-classic': 'profesyonel/urunler/puzzi-4-30-classic-p11002790',
  'karcher-puzzi-8-1': 'profesyonel/urunler/puzzi-8-1-p11002400',
  'karcher-puzzi-10-1-edition': 'profesyonel/urunler/puzzi-10-1-edition-eu-p11001310',
  'karcher-rm760-tabs': 'profesyonel/urunler/rm760-hali-yikama-deterjani-200tabletler-p62958560',
  'karcher-hd-5-15-c-plus': 'profesyonel/urunler/hd-5-15-c-plus-p15209310',
  'karcher-hds-8-18-4-c': 'profesyonel/urunler/hds-8-18-4-c-p11749000',
  'karcher-hd-9-20-classic': 'profesyonel/urunler/hd-9-20-4-classic-p13679030',
  'karcher-puzzi-2-1-bp-pack': 'profesyonel/urunler/puzzi-2-1-bp-pack-p83420680',
  'karcher-bd-35-15-c': 'profesyonel/urunler/bd-35-15-c-classic-pack-p17834420',
  'karcher-bds-43-150-c': 'profesyonel/urunler/bds-43-150-c-classic-zemin-bakim-ve-temizlik-makinesi-p12912430',
  'karcher-sc-2-easyfix': 'ev-bahce/urunler/sc-2-easyfix-buharli-temizleyici-p15126000',
  'karcher-sc-2-deluxe': 'ev-bahce/urunler/sc-2-deluxe-led-gostergeli-buharli-temizleyici-p15134000',
  'karcher-sc-3-easyfix': 'ev-bahce/urunler/sc-3-easyfix-buharli-temizleyici-p15136500',
  'karcher-sc-4-easyfix': 'ev-bahce/urunler/sc-4-easyfix-buharli-temizleyici-p15126300',
  'karcher-sc-5-easyfix-i-ron-plug': 'ev-bahce/urunler/sc-5-easyfix-iron-plug-utu-baglantili-buharli-temizleyici-p15126600',
}

async function ogImage(pagePath: string): Promise<string> {
  const res = await fetch(BASE + pagePath, { headers: { 'User-Agent': UA } })
  if (!res.ok) throw new Error(`sayfa HTTP ${res.status}`)
  const html = await res.text()
  const m = html.match(/<meta property="og:image" content="([^"]+)"/)
  if (!m) throw new Error('og:image bulunamadı')
  return m[1]
}

async function main() {
  const dir = path.resolve('public/images/products/karcher')
  let ok = 0
  const fail: string[] = []

  for (const [slug, pagePath] of Object.entries(MAPPING)) {
    try {
      const imgUrl = await ogImage(pagePath)
      const res = await fetch(imgUrl, { headers: { 'User-Agent': UA } })
      if (!res.ok) throw new Error(`görsel HTTP ${res.status}`)
      const buf = Buffer.from(await res.arrayBuffer())
      if (buf[0] !== 0xff || buf[1] !== 0xd8 || buf[2] !== 0xff) throw new Error('JPEG değil')

      const file = path.join(dir, `${slug.replace(/^karcher-/, '')}.jpg`)
      fs.writeFileSync(file, buf)

      const p = await prisma.product.findUnique({ where: { slug } })
      if (!p) throw new Error('DB ürün yok')
      const images = (JSON.parse(p.images || '[]') as string[]).map((i) => i.replace(/\.svg$/, '.jpg'))
      await prisma.product.update({ where: { slug }, data: { images: JSON.stringify(images) } })
      ok++
    } catch (e) {
      fail.push(`${slug}: ${(e as Error).message}`)
    }
  }

  console.log(`✓ ${ok}/${Object.keys(MAPPING).length} indirildi`)
  if (fail.length) {
    console.error('BAŞARISIZ:\n' + fail.join('\n'))
    process.exitCode = 1
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
