export type UsageArea = 'ev' | 'profesyonel'

export type BrandSlug = 'nilfisk-viper' | 'nilfisk' | 'karcher' | 'rottest' | 'smart' | 'orka'

export type CategorySlug =
  | 'zemin-temizleme'
  | 'vakum'
  | 'supurucu'
  | 'cilalama'
  | 'yikama'
  | 'hali-yikama'
  | 'basincli-yikama'
  | 'buharli-temizleyici'
  | 'kopuk-tanki'
  | 'aksesuar'
  | 'pad'
  | 'aparat'
  | 'kimyasal'

export interface Brand {
  id: BrandSlug
  name: string
  slug: BrandSlug
  logo?: string
  description: string
}

export interface Product {
  id: string
  slug: string
  name: string
  brand: BrandSlug
  category: CategorySlug
  shortDescription: string
  description: string
  features: string[]
  specifications: Record<string, string>
  usageAreas: string[]
  images: string[]
  usageArea: UsageArea
  featured: boolean
  relatedProducts: string[]
  metaTitle?: string
  metaDescription?: string
  h1?: string
  h2?: string
  schemaJsonLd?: string
  aeoQa?: string
  internalLinks?: string
  status?: string
}

export interface Accessory {
  id: string
  slug: string
  name: string
  brand?: BrandSlug
  category: 'pad' | 'aparat' | 'kimyasal'
  shortDescription: string
  description: string
  specifications: Record<string, string>
  images: string[]
  featured: boolean
}

export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  date: string
  image: string
  tags: string[]
  category: string
  metaTitle?: string
  metaDescription?: string
  schemaJsonLd?: string
}

export interface HeroSlide {
  id: string
  title: string
  subtitle: string
  image: string
  link?: string
  linkText?: string
}