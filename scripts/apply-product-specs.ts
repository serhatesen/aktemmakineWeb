/**
 * Doğrulanmış ürün spesifikasyonlarını veritabanına uygular.
 *
 * Kaynaklar:
 * - scripts/specs/karcher.json  → Kärcher resmi teknik veri tabloları
 * - scripts/specs/manual.ts     → Nilfisk / Viper / Orka / Rottest / Smart
 *
 * Kullanım: npm run specs:apply
 */
import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import { MANUAL_SPECS } from './specs/manual'

const prisma = new PrismaClient()

async function main() {
  const karcher = JSON.parse(
    fs.readFileSync('scripts/specs/karcher.json', 'utf8')
  ) as Record<string, Record<string, string>>
  const allSpecs = { ...karcher, ...MANUAL_SPECS }

  let updated = 0
  let failed = 0
  const missing: string[] = []

  for (const [slug, specs] of Object.entries(allSpecs)) {
    const product = await prisma.product.findUnique({ where: { slug } })
    if (!product) {
      failed++
      console.log(`  ⚠ Ürün bulunamadı: ${slug}`)
      continue
    }
    if (Object.keys(specs).length === 0) {
      failed++
      console.log(`  ⚠ Boş spec: ${slug}`)
      continue
    }

    await prisma.product.update({
      where: { slug },
      data: { specifications: JSON.stringify(specs, null, 2) },
    })
    updated++
    console.log(`  ✓ ${product.name}: ${Object.keys(specs).length} spec`)
  }

  const published = await prisma.product.findMany({
    where: { status: 'published' },
    select: { slug: true, name: true },
  })
  for (const p of published) {
    if (!allSpecs[p.slug]) missing.push(`${p.slug} (${p.name})`)
  }

  console.log(`\n✅ Güncellenen: ${updated}, hata: ${failed}`)
  if (missing.length) {
    console.log(`\nℹ Spesifikasyon dosyasında olmayan yayınlı ürünler (${missing.length}):`)
    for (const m of missing) console.log(`  - ${m}`)
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
