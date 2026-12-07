/**
 * YENİ ÜRÜN EKLEME LİSTESİ
 * =======================
 * Yeni ürün eklemek için NEW_PRODUCTS listesine kayıt ekleyip çalıştırın:
 *
 *   npm run products:add
 *
 * Bu komut ürünü veritabanına ekler/günceller, src/data/products.ts dosyasını
 * yeniden üretir. Ürün görseli için ayrıca scripts/product-images.config.ts
 * dosyasına kayıt ekleyip `npm run images:fetch` çalıştırabilirsiniz.
 *
 * Zorunlu alanlar: slug, name, brand, category
 * brand/category değerleri veritabanındaki marka/kategori slug'larıdır.
 */
export interface NewProductConfig {
  slug: string
  name: string
  brand: string
  category: string
  shortDescription?: string
  description?: string
  features?: string[]
  specifications?: Record<string, string>
  usageAreas?: string[]
  images?: string[]
  usageArea?: 'ev' | 'profesyonel'
  featured?: boolean
  relatedProducts?: string[]
  metaTitle?: string
  metaDescription?: string
  h1?: string
  status?: 'published' | 'draft'
}

export const NEW_PRODUCTS: NewProductConfig[] = [
  // ÖRNEK:
  // {
  //   slug: 'karcher-yeni-model',
  //   name: 'Kärcher Yeni Model',
  //   brand: 'karcher',
  //   category: 'vakum',
  //   shortDescription: 'Kärcher yeni nesil süpürge',
  //   description: 'Detaylı ürün açıklaması...',
  //   features: ['Özellik 1', 'Özellik 2'],
  //   usageArea: 'profesyonel',
  //   status: 'published',
  // },
]
