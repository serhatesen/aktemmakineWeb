/**
 * Resmi marka sitelerinden ürün ana görselini indirir ve ürün kaydına işler.
 *
 * - Sadece scripts/product-images.config.ts içindeki kayıtları işler.
 * - Mevcut görsel gerçek bir fotoğrafsa (diskte var ve svg değilse) atlar.
 * - Kaynak sayfanın markanın resmi alan adında olduğunu doğrular.
 *
 * Kullanım:
 *   npm run images:fetch            → eksik/placeholder görselleri indirir
 *   npm run images:fetch -- --force → listedeki tüm görselleri yeniler
 */
import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'
import {
  BRAND_SOURCES,
  PRODUCT_IMAGE_SOURCES,
  type ProductImageSource,
} from './product-images.config'

const prisma = new PrismaClient()
const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'

const force = process.argv.includes('--force')
const dryRun = process.argv.includes('--dry-run')

function localFile(publicPath: string): string {
  return path.resolve('public', publicPath.replace(/^\//, ''))
}

function isUsableImage(image: string): boolean {
  if (!image) return false
  if (/^https?:\/\//i.test(image)) return true
  return fs.existsSync(localFile(image))
}

function isRealPhoto(images: string[]): boolean {
  const first = images[0]
  if (!first) return false
  if (/\.svg($|\?)/i.test(first)) return false
  if (/^https?:\/\//i.test(first)) return true
  const file = localFile(first)
  return fs.existsSync(file) && fs.statSync(file).size > 10_000
}

function assertOfficialSource(source: ProductImageSource) {
  const host = new URL(source.page).hostname.replace(/^www\./, '')
  const domains = BRAND_SOURCES[source.brand].domains
  const allowed = domains.some((d) => host === d || host.endsWith(`.${d}`))
  if (!allowed) {
    throw new Error(
      `Resmi olmayan kaynak: ${host}. İzin verilen alan adları: ${domains.join(', ')}`
    )
  }
}

async function getOgImage(page: string): Promise<string> {
  const res = await fetch(page, {
    headers: { 'User-Agent': UA, 'Accept-Language': 'tr-TR,tr;q=0.9,en;q=0.8' },
  })
  if (!res.ok) throw new Error(`sayfa HTTP ${res.status}`)
  const html = await res.text()
  const patterns = [
    /<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i,
    /<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i,
  ]
  for (const re of patterns) {
    const m = html.match(re)
    if (m) return m[1].replace(/&amp;/g, '&')
  }
  throw new Error('og:image bulunamadı')
}

function extensionOf(buf: Buffer): string | null {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return '.jpg'
  if (buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return '.png'
  if (buf.subarray(0, 4).toString() === 'RIFF' && buf.subarray(8, 12).toString() === 'WEBP')
    return '.webp'
  if (buf.subarray(4, 12).toString().includes('ftypavif')) return '.avif'
  return null
}

async function download(url: string, referer: string): Promise<{ buf: Buffer; ext: string }> {
  const res = await fetch(url, {
    headers: { 'User-Agent': UA, Referer: referer, Accept: 'image/avif,image/webp,image/*,*/*' },
  })
  if (!res.ok) throw new Error(`görsel HTTP ${res.status}`)
  const type = res.headers.get('content-type') || ''
  const buf = Buffer.from(await res.arrayBuffer())
  const ext = extensionOf(buf)
  if (!ext) throw new Error(`desteklenmeyen görsel formatı (${type || 'bilinmiyor'})`)
  if (buf.length < 10_000) throw new Error(`görsel çok küçük (${buf.length} bayt)`)
  return { buf, ext }
}

async function main() {
  let downloaded = 0
  let skipped = 0
  const failed: string[] = []

  for (const source of PRODUCT_IMAGE_SOURCES) {
    const { slug, brand } = source
    const label = `${brand}/${slug}`

    try {
      const product = await prisma.product.findUnique({ where: { slug } })
      if (!product) throw new Error('veritabanında ürün bulunamadı')

      const images = JSON.parse(product.images || '[]') as string[]
      if (!force && !source.overwrite && isRealPhoto(images)) {
        skipped++
        console.log(`↷ ${label}: mevcut fotoğraf korundu`)
        continue
      }

      assertOfficialSource(source)
      const imageUrl = source.image || (await getOgImage(source.page))
      const { buf, ext } = await download(imageUrl, source.page)

      const folder = BRAND_SOURCES[brand].folder
      const defaultName = slug.replace(new RegExp(`^${brand}-`), '')
      const fileName = source.file
        ? source.file.replace(/\.[^.]+$/, ext)
        : `${defaultName}${ext}`
      const publicPath = `/images/products/${folder}/${fileName}`
      const target = localFile(publicPath)

      if (dryRun) {
        console.log(`• ${label}: indirilecek → ${publicPath}`)
        continue
      }

      fs.mkdirSync(path.dirname(target), { recursive: true })
      fs.writeFileSync(target, buf)

      const updatedImages = images.length > 0 && isUsableImage(images[0])
        ? [publicPath, ...images.filter(isUsableImage).slice(1)]
        : [publicPath, ...images.filter(isUsableImage)]
      await prisma.product.update({
        where: { slug },
        data: { images: JSON.stringify(updatedImages) },
      })

      downloaded++
      console.log(`✓ ${label}: ${publicPath} (${Math.round(buf.length / 1024)} KB)`)
    } catch (e) {
      failed.push(`${label}: ${(e as Error).message}`)
      console.error(`✗ ${label}: ${(e as Error).message}`)
    }
  }

  console.log(
    `\nÖzet: ${downloaded} indirildi, ${skipped} korundu, ${failed.length} başarısız` +
      (dryRun ? ' (dry-run)' : '')
  )
  if (downloaded > 0 && !dryRun) {
    console.log('→ src/data/products.ts dosyasını güncellemek için: npm run generate')
  }
  if (failed.length > 0) process.exitCode = 1
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
