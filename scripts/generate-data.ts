import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'

const prisma = new PrismaClient()

async function main() {
  console.log('📦 Generating data files from database...\n')

  // Generate brands
  console.log('→ brands.ts')
  const brands = await prisma.brand.findMany()
  const brandsTs = `// Auto-generated from DB — do not edit directly

import type { Brand } from '@/types'

export const brands: Brand[] = ${JSON.stringify(
    brands.map((b) => ({
      id: b.slug,
      name: b.name,
      slug: b.slug,
      logo: b.logo || undefined,
      description: b.description,
    })),
    null,
    2
  )}

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug)
}
`
  fs.writeFileSync(path.resolve('src/data/brands.ts'), brandsTs)

  // Generate products
  console.log('→ products.ts')
  const dbProducts = await prisma.product.findMany({
    where: { status: 'published' },
    include: { brand: true, category: true },
  })

  const productsTs = `// Auto-generated from DB — do not edit directly

import type { Product } from '@/types'

export const products: Product[] = ${JSON.stringify(
    dbProducts.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      brand: p.brand.slug,
      category: p.category.slug,
      shortDescription: p.shortDescription,
      description: p.description,
      features: safelyParse(p.features, []),
      specifications: safelyParse(p.specifications, {}),
      usageAreas: safelyParse(p.usageAreas, []),
      images: safelyParse(p.images, []),
      usageArea: p.usageArea,
      featured: p.featured,
      relatedProducts: safelyParse(p.relatedProducts, []),
      ...(p.metaTitle ? { metaTitle: p.metaTitle } : {}),
      ...(p.metaDescription ? { metaDescription: p.metaDescription } : {}),
      ...(p.h1 ? { h1: p.h1 } : {}),
      ...(p.h2 ? { h2: p.h2 } : {}),
      ...(p.schemaJsonLd ? { schemaJsonLd: p.schemaJsonLd } : {}),
      ...(p.aeoQa ? { aeoQa: p.aeoQa } : {}),
      ...(p.internalLinks ? { internalLinks: p.internalLinks } : {}),
      ...(p.status ? { status: p.status } : {}),
    })),
    null,
    2
  )}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug)
}

export function getProductsByBrand(brand: string): Product[] {
  return products.filter((p) => p.brand === brand)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured)
}

export function getRelatedProducts(productSlug: string): Product[] {
  const product = getProductBySlug(productSlug)
  if (!product) return []
  return product.relatedProducts
    .map((slug: string) => getProductBySlug(slug))
    .filter((p): p is Product => p !== undefined)
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase()
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  )
}
`
  fs.writeFileSync(path.resolve('src/data/products.ts'), productsTs)
  console.log(`  ✓ ${dbProducts.length} products`)

  // Generate blog posts
  console.log('→ blogPosts.ts')
  const posts = await prisma.blogPost.findMany({ where: { status: 'published' } })
  const blogTs = `// Auto-generated from DB — do not edit directly

import type { BlogPost } from '@/types'

export const blogPosts: BlogPost[] = ${JSON.stringify(
    posts.map((p) => ({
      id: p.id,
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      content: p.content,
      author: p.author,
      date: p.date.toISOString(),
      image: p.image,
      tags: safelyParse(p.tags, []),
      category: p.category,
      ...(p.metaTitle ? { metaTitle: p.metaTitle } : {}),
      ...(p.metaDescription ? { metaDescription: p.metaDescription } : {}),
      ...(p.schemaJsonLd ? { schemaJsonLd: p.schemaJsonLd } : {}),
    })),
    null,
    2
  )}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug)
}

export function getBlogPostsByCategory(category: string): BlogPost[] {
  return blogPosts.filter((p) => p.category === category)
}

export function getLatestBlogPosts(count = 3): BlogPost[] {
  return blogPosts.slice(0, count)
}

export function getRelatedBlogPosts(currentSlug: string, count = 3): BlogPost[] {
  return blogPosts.filter((p) => p.slug !== currentSlug).slice(0, count)
}
`
  fs.writeFileSync(path.resolve('src/data/blogPosts.ts'), blogTs)
  console.log(`  ✓ ${posts.length} blog posts`)

  console.log('\n✅ Data generation complete!')
}

function safelyParse(val: string, fallback: unknown): unknown {
  try {
    return JSON.parse(val)
  } catch {
    return fallback
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect())
