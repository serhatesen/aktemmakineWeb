export type BrandSlug = 'viper' | 'nilfisk' | 'karcher' | 'rottest' | 'smart' | 'orka';

export type CategorySlug = 
  | 'zemin-temizleme'
  | 'vakum'
  | 'supurucu'
  | 'cilalama'
  | 'yikama'
  | 'hali-yikama'
  | 'basincli-yikama'
  | 'aksesuar'
  | 'pad'
  | 'aparat'
  | 'kimyasal';

export interface Brand {
  id: BrandSlug;
  name: string;
  slug: BrandSlug;
  logo?: string;
  description: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: BrandSlug;
  category: CategorySlug;
  shortDescription: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  usageAreas: string[];
  images: string[];
  featured: boolean;
  relatedProducts: string[];
}

export interface Accessory {
  id: string;
  name: string;
  slug: string;
  category: CategorySlug;
  brand: BrandSlug;
  description: string;
  images: string[];
  compatibleProducts: string[];
}
