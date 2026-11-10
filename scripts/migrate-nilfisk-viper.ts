// One-off migration: Orka ev→profesyonel, Orka M50 X silme, Viper → Nilfisk Viper (URL dahil)
// Kullanım: npx tsx scripts/migrate-nilfisk-viper.ts
// Not: temiz DB'de idempotent; kısmi hata durumunda yedeği geri yükleyip (prisma/dev.db.backup-*)
// yeniden çalıştırın — kısmi çalıştırma sonrası tekrar denemek dangling referans bırakabilir.
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const ORKA_EV_TO_PRO = ['orka-flexi', 'orka-m30-b', 'orka-703c', 'orka-sf3']
const DELETED_SLUGS = ['orka-m50-x']

function renameViperProduct(slug: string, name: string): { slug: string; name: string } {
  return {
    slug: slug.replace(/^viper-/, 'nilfisk-viper-'),
    name: name.startsWith('Viper ')
      ? name.replace(/^Viper /, 'Nilfisk Viper ')
      : `Nilfisk Viper ${name}`,
  }
}

async function main() {
  // 1) Orka ev ürünleri → profesyonel
  const r1 = await prisma.product.updateMany({
    where: { slug: { in: ORKA_EV_TO_PRO } },
    data: { usageArea: 'profesyonel' },
  })
  console.log(`✓ ${r1.count} Orka ürünü 'profesyonel' yapıldı`)

  // 2) Orka M50 X silinir
  const r2 = await prisma.product.deleteMany({ where: { slug: { in: DELETED_SLUGS } } })
  console.log(`✓ ${r2.count} Orka M50 X silindi`)

  // 3) Yeni marka 'nilfisk-viper' (yoksa oluştur)
  const oldBrand = await prisma.brand.findUnique({ where: { id: 'viper' } })
  await prisma.brand.upsert({
    where: { id: 'nilfisk-viper' },
    create: {
      id: 'nilfisk-viper',
      slug: 'nilfisk-viper',
      name: 'Nilfisk Viper',
      description: oldBrand?.description || 'Nilfisk profesyonel zemin temizleme ve yıkama makineleri',
    },
    update: { name: 'Nilfisk Viper' },
  })

  // 4) Viper ürünlerini taşı: id/slug/name/brandId/images
  const viperProducts = await prisma.product.findMany({ where: { brandId: 'viper' } })
  const slugMap: Record<string, string> = {}
  for (const p of viperProducts) {
    const { slug: newSlug, name: newName } = renameViperProduct(p.slug, p.name)
    slugMap[p.slug] = newSlug
    const images = (JSON.parse(p.images || '[]') as string[]).map((i) =>
      i.replace('/products/viper/', '/products/nilfisk-viper/')
    )
    await prisma.product.update({
      where: { id: p.id },
      data: {
        id: newSlug,
        slug: newSlug,
        name: newName,
        brandId: 'nilfisk-viper',
        images: JSON.stringify(images),
      },
    })
  }
  console.log(`✓ ${viperProducts.length} Viper ürünü 'nilfisk-viper-*' olarak taşındı`)

  // 5) Eski markayı sil (ürünleri taşındıktan sonra)
  if (oldBrand) {
    await prisma.brand.delete({ where: { id: 'viper' } }).catch(() => {})
    console.log('✓ Eski viper markası silindi')
  }

  // 6) Tüm ürünlerde relatedProducts referanslarını yeni slug'lara çevir + silinenleri çıkar
  const all = await prisma.product.findMany({ select: { id: true, relatedProducts: true } })
  let cleaned = 0
  for (const p of all) {
    let list: string[]
    try {
      list = JSON.parse(p.relatedProducts || '[]')
    } catch {
      list = []
    }
    const fixed = [...new Set(list
      .map((s) => (s in slugMap ? slugMap[s] : s))
      .filter((s) => !DELETED_SLUGS.includes(s)))]
    if (JSON.stringify(fixed) !== JSON.stringify(list)) {
      await prisma.product.update({ where: { id: p.id }, data: { relatedProducts: JSON.stringify(fixed) } })
      cleaned++
    }
  }
  console.log(`✓ ${cleaned} üründe relatedProducts güncellendi`)

  // Özet
  const byBrand = await prisma.product.groupBy({ by: ['brandId'], _count: { _all: true } })
  const byArea = await prisma.product.groupBy({ by: ['usageArea'], _count: { _all: true } })
  console.log('Marka dağılımı:', JSON.stringify(byBrand))
  console.log('Kullanım alanı:', JSON.stringify(byArea))
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
