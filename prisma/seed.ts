import { PrismaClient } from '@prisma/client'
import { products as vueProducts } from '../src/data/products'
import { brands } from '../src/data/brands'
import { blogPosts } from '../src/data/blogPosts'
import { accessories } from '../src/data/accessories'
import type { Product, Brand, BlogPost, Accessory } from '../src/types'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...')

  // Seed brands
  console.log('→ Seeding brands...')
  for (const brand of brands) {
    await prisma.brand.upsert({
      where: { slug: brand.slug },
      update: { name: brand.name, logo: brand.logo, description: brand.description },
      create: { id: brand.id, slug: brand.slug, name: brand.name, logo: brand.logo, description: brand.description },
    })
  }

  // Seed categories (extracted from products)
  const categoryMap = new Map<string, string>()
  const categoryNames: Record<string, string> = {
    'zemin-temizleme': 'Zemin Temizleme Makineleri',
    'vakum': 'Vakum / Elektrikli Süpürgeler',
    'supurucu': 'Süpürücüler',
    'cilalama': 'Cilalama / Parlatma Makineleri',
    'yikama': 'Yıkama Makineleri',
    'hali-yikama': 'Halı Yıkama Makineleri',
    'basincli-yikama': 'Basınçlı Yıkama Makineleri',
    'buharli-temizleyici': 'Buharlı Temizleyiciler',
    'kompresor': 'Kompresörler',
    'kopuk-tanki': 'Köpük Tankları',
    'aksesuar': 'Aksesuarlar',
    'pad': 'Padler',
    'aparat': 'Aparatlar',
    'kimyasal': 'Kimyasallar',
  }

  const categories = new Set<string>()
  for (const p of vueProducts) categories.add(p.category)
  for (const a of accessories) if (a.category) categories.add(a.category)

  for (const slug of categories) {
    const cat = await prisma.category.upsert({
      where: { slug },
      update: { name: categoryNames[slug] || slug },
      create: {
        slug,
        name: categoryNames[slug] || slug,
      },
    })
    categoryMap.set(slug, cat.id)
  }
  console.log(`  ✓ ${categories.size} categories`)

  // Seed products
  console.log('→ Seeding products...')
  let productCount = 0
  for (const product of vueProducts) {
    const brandId = product.brand
    const categoryId = categoryMap.get(product.category)!
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        brandId,
        categoryId,
        shortDescription: product.shortDescription,
        description: product.description,
        features: JSON.stringify(product.features),
        specifications: JSON.stringify(product.specifications),
        usageAreas: JSON.stringify(product.usageAreas),
        usageArea: product.usageArea,
        images: JSON.stringify(product.images),
        featured: product.featured,
        relatedProducts: JSON.stringify(product.relatedProducts),
      },
      create: {
        id: product.id,
        slug: product.slug,
        name: product.name,
        brandId,
        categoryId,
        shortDescription: product.shortDescription,
        description: product.description,
        features: JSON.stringify(product.features),
        specifications: JSON.stringify(product.specifications),
        usageAreas: JSON.stringify(product.usageAreas),
        usageArea: product.usageArea,
        images: JSON.stringify(product.images),
        featured: product.featured,
        relatedProducts: JSON.stringify(product.relatedProducts),
        status: 'published',
      },
    })
    productCount++
  }
  console.log(`  ✓ ${productCount} products`)

  // Seed blog posts
  console.log('→ Seeding blog posts...')
  for (const post of blogPosts) {
    await prisma.blogPost.upsert({
      where: { slug: post.slug },
      update: {
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        author: post.author,
        date: new Date(post.date),
        image: post.image,
        tags: JSON.stringify(post.tags),
        category: post.category,
        status: 'published',
      },
      create: {
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        author: post.author,
        date: new Date(post.date),
        image: post.image,
        tags: JSON.stringify(post.tags),
        category: post.category,
        status: 'published',
      },
    })
  }
  console.log(`  ✓ ${blogPosts.length} blog posts`)

  console.log('✅ Seed complete!')
}

main()
  .catch((e) => {
    console.error('Seed failed:', e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
