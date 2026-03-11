export type ProductType = 'ev' | 'endustri'

export type BrandSlug = 'viper' | 'nilfisk' | 'karcher' | 'rottest' | 'smart'

export type CategorySlug =
  | 'zemin-temizleme'
  | 'vakum'
  | 'supurucu'
  | 'cilalama'
  | 'yikama'
  | 'hali-yikama'
  | 'basincli-yikama'
  | 'kompresor'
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
  productType: ProductType
  featured: boolean
  relatedProducts: string[]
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
}

export interface HeroSlide {
  id: string
  title: string
  subtitle: string
  image: string
  link?: string
  linkText?: string
}