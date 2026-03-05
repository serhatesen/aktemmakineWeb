export type BrandSlug = 'viper' | 'nilfisk' | 'karcher' | 'rottest' | 'smart';

export type CategorySlug = 
  | 'zemin-temizleme'
  | 'vakum'
  | 'supurucu'
  | 'cilalama'
  | 'yikama'
  | 'hali-yikama'
  | 'basincli-yikama'
  | 'aksesuar';

export interface Brand {
  id: BrandSlug;
  name: string;
  slug: BrandSlug;
  logo: string;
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
