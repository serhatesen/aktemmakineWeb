/**
 * scripts/products.config.ts içindeki yeni ürünleri veritabanına ekler/günceller.
 *
 * Kullanım: npm run products:add
 */
import { PrismaClient } from '@prisma/client'
import { NEW_PRODUCTS } from './products.config'

const prisma = new PrismaClient()

async function main() {
  if (NEW_PRODUCTS.length === 0) {
    console.log('ℹ scripts/products.config.ts içinde NEW_PRODUCTS boş.')
    console.log('  Ürün eklemek için listeye kayıt ekleyip tekrar çalıştırın.')
    return
  }

  let created = 0
  let updated = 0
  const failed: string[] = []

  for (const p of NEW_PRODUCTS) {
    try {
      const brand = await prisma.brand.findUnique({ where: { slug: p.brand } })
      if (!brand) throw new Error(`marka bulunamadı: ${p.brand}`)
      const category = await prisma.category.findUnique({ where: { slug: p.category } })
      if (!category) throw new Error(`kategori bulunamadı: ${p.category}`)

      const existing = await prisma.product.findUnique({ where: { slug: p.slug } })

      const optional = {
        ...(p.shortDescription !== undefined ? { shortDescription: p.shortDescription } : {}),
        ...(p.description !== undefined ? { description: p.description } : {}),
        ...(p.features !== undefined ? { features: JSON.stringify(p.features) } : {}),
        ...(p.specifications !== undefined
          ? { specifications: JSON.stringify(p.specifications) }
          : {}),
        ...(p.usageAreas !== undefined ? { usageAreas: JSON.stringify(p.usageAreas) } : {}),
        ...(p.images !== undefined ? { images: JSON.stringify(p.images) } : {}),
        ...(p.usageArea !== undefined ? { usageArea: p.usageArea } : {}),
        ...(p.featured !== undefined ? { featured: p.featured } : {}),
        ...(p.relatedProducts !== undefined
          ? { relatedProducts: JSON.stringify(p.relatedProducts) }
          : {}),
        ...(p.metaTitle !== undefined ? { metaTitle: p.metaTitle } : {}),
        ...(p.metaDescription !== undefined ? { metaDescription: p.metaDescription } : {}),
        ...(p.h1 !== undefined ? { h1: p.h1 } : {}),
        ...(p.status !== undefined ? { status: p.status } : {}),
      }

      if (existing) {
        await prisma.product.update({
          where: { slug: p.slug },
          data: { name: p.name, brandId: brand.id, categoryId: category.id, ...optional },
        })
        updated++
        console.log(`↻ ${p.slug}: güncellendi`)
      } else {
        await prisma.product.create({
          data: {
            id: p.slug,
            slug: p.slug,
            name: p.name,
            brandId: brand.id,
            categoryId: category.id,
            shortDescription: p.shortDescription ?? '',
            description: p.description ?? '',
            features: JSON.stringify(p.features ?? []),
            specifications: JSON.stringify(p.specifications ?? {}),
            usageAreas: JSON.stringify(p.usageAreas ?? []),
            images: JSON.stringify(p.images ?? []),
            usageArea: p.usageArea ?? 'profesyonel',
            featured: p.featured ?? false,
            relatedProducts: JSON.stringify(p.relatedProducts ?? []),
            status: p.status ?? 'draft',
            ...optional,
          },
        })
        created++
        console.log(`✓ ${p.slug}: eklendi`)
      }
    } catch (e) {
      failed.push(`${p.slug}: ${(e as Error).message}`)
      console.error(`✗ ${p.slug}: ${(e as Error).message}`)
    }
  }

  console.log(`\nÖzet: ${created} eklendi, ${updated} güncellendi, ${failed.length} başarısız`)
  if (created + updated > 0) {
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
