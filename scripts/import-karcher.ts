import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface KarcherProduct {
  name: string
  category: string
  tier: 1 | 2 | 3
}

const products: KarcherProduct[] = [
  { name: 'SC 2 Easyfix', category: 'buharli-temizleyici', tier: 3 },
  { name: 'SC 2 Deluxe', category: 'buharli-temizleyici', tier: 3 },
  { name: 'SC 3 Easyfix', category: 'buharli-temizleyici', tier: 2 },
  { name: 'SC 4 Easyfix', category: 'buharli-temizleyici', tier: 2 },
  { name: 'SC 5 Easyfix İron Plug', category: 'buharli-temizleyici', tier: 1 },
  { name: 'VCC 6 CycloneX DualControl BW', category: 'vakum', tier: 2 },
  { name: 'K 5 Classic', category: 'basincli-yikama', tier: 1 },
  { name: 'SE 5', category: 'hali-yikama', tier: 2 },
  { name: 'NT 70/2 Me Classic', category: 'vakum', tier: 2 },
  { name: 'T 7/1 Classic', category: 'vakum', tier: 3 },
  { name: 'T 11/1 Classic', category: 'vakum', tier: 2 },
  { name: 'NT 22/1 Alp', category: 'vakum', tier: 3 },
  { name: 'Puzzi 4/30 Classic', category: 'hali-yikama', tier: 2 },
  { name: 'Puzzi 8/1', category: 'hali-yikama', tier: 2 },
  { name: 'Puzzi 10/1 Edition', category: 'hali-yikama', tier: 1 },
  { name: 'RM760 Tabs', category: 'kimyasal', tier: 3 },
  { name: 'B 110 R Classic', category: 'supurucu', tier: 1 },
  { name: 'HD 5/15 C Plus', category: 'basincli-yikama', tier: 2 },
  { name: 'HDS 8/18 4 C', category: 'basincli-yikama', tier: 1 },
  { name: 'HD 9/20 Classic', category: 'basincli-yikama', tier: 1 },
  { name: 'KWD 3 S V-17/4/20 Anniversary', category: 'vakum', tier: 2 },
  { name: 'K 6 Comfort Premium', category: 'basincli-yikama', tier: 1 },
  { name: 'Puzzi 2/1 Bp Pack', category: 'hali-yikama', tier: 3 },
  { name: 'BD 35/15 C', category: 'zemin-temizleme', tier: 1 },
  { name: 'Puzzi 4/20', category: 'hali-yikama', tier: 3 },
  { name: 'BDS 43/150 C', category: 'cilalama', tier: 1 },
]

function slugify(name: string): string {
  return 'karcher-' + name
    .toLowerCase()
    .replace(/ä/g, 'a')
    .replace(/ü/g, 'u')
    .replace(/ö/g, 'o')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/[/|\\]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function generateId(slug: string): string {
  return slug
}

function generateShortDescription(name: string, category: string): string {
  const map: Record<string, string> = {
    'buharli-temizleyici': 'Kärcher buharlı temizleyici',
    'vakum': 'Kärcher endüstriyel vakum / süpürge',
    'hali-yikama': 'Kärcher halı yıkama / spray ekstraksiyon makinesi',
    'basincli-yikama': 'Kärcher basınçlı yıkama makinesi',
    'supurucu': 'Kärcher süpürücü',
    'zemin-temizleme': 'Kärcher zemin temizleme / scrubber makinesi',
    'cilalama': 'Kärcher cilalama / parlatma makinesi',
    'kimyasal': 'Kärcher temizlik kimyasalı',
  }
  return `${map[category] || 'Kärcher temizlik ekipmanı'} - ${name}`
}

async function main() {
  console.log('🔧 Importing 26 Kärcher products (idempotent upsert)...\n')

  const brand = await prisma.brand.findUnique({ where: { slug: 'karcher' } })
  if (!brand) {
    console.log('→ Creating Kärcher brand...')
    await prisma.brand.create({ data: { id: 'karcher', slug: 'karcher', name: 'Kärcher', description: 'Dünya lideri temizlik teknolojisi' } })
  }

  let imported = 0
  let updated = 0

  for (const p of products) {
    const slug = slugify(p.name)
    const category = await prisma.category.findUnique({ where: { slug: p.category } })
    if (!category) {
      console.warn(`  ⚠ Category not found: ${p.category}, skipping ${p.name}`)
      continue
    }

    const tierMeta = p.tier === 1
      ? { metaTitle: `Kärcher ${p.name} | Fiyat ve Özellikler | Aktem Makine`, metaDescription: `Kärcher ${p.name} teknik özellikleri, kullanım alanları ve fiyat teklifi. ${generateShortDescription(p.name, p.category)}. Hemen teklif alın.` }
      : p.tier === 2
        ? { metaTitle: `Kärcher ${p.name} | ${category.name} | Aktem Makine`, metaDescription: `Kärcher ${p.name} ${category.name.toLowerCase()} modeli. Teknik detaylar ve fiyat bilgisi için hemen teklif alın.` }
        : { metaTitle: `Kärcher ${p.name} | ${category.name}`, metaDescription: `Kärcher ${p.name} modeli hakkında bilgi ve fiyat teklifi alın.` }

    const existing = await prisma.product.findUnique({ where: { slug } })

    if (existing) {
      await prisma.product.update({
        where: { slug },
        data: {
          name: `Kärcher ${p.name}`,
          brandId: brand.id,
          categoryId: category.id,
          shortDescription: generateShortDescription(p.name, p.category),
          ...tierMeta,
          status: 'draft',
        },
      })
      updated++
    } else {
      await prisma.product.create({
        data: {
          id: generateId(slug),
          slug,
          name: `Kärcher ${p.name}`,
          brandId: brand.id,
          categoryId: category.id,
          shortDescription: generateShortDescription(p.name, p.category),
          description: '',
          features: JSON.stringify([]),
          specifications: JSON.stringify({}),
          usageAreas: JSON.stringify([]),
          images: JSON.stringify([]),
          usageArea: 'ev',
          relatedProducts: JSON.stringify([]),
          ...tierMeta,
          status: 'draft',
        },
      })
      imported++
    }
  }

  console.log(`\n✅ Done! Imported: ${imported}, Updated: ${updated}, Total: ${imported + updated}`)
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
