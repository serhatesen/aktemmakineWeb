import { Suspense } from 'react';
import { Metadata } from 'next';
import SearchFilters from './components/SearchFilters';
import ProductGridWrapper from './components/ProductGridWrapper';
import { products } from '@/data/products';
import { Product } from '@/types';

const USAGE_TYPE_KEYS: Record<string, string[]> = {
  'Binicili': ['binicili', 'ride-on', 'ride on', 'süpürücü'],
  'İticili': ['iticili', 'itme', 'push', 't'],
  'Manuel': ['manuel', 'el', 'hand'],
};

const CAPACITY_RANGES: Record<number, { min: number; max: number }> = {
  50: { min: 40, max: 60 },
  75: { min: 65, max: 85 },
  110: { min: 100, max: 120 },
  180: { min: 150, max: 200 },
  200: { min: 180, max: 220 },
  320: { min: 280, max: Infinity },
};

const AREA_SIZE_RANGES: Record<string, { min: number; max: number }> = {
  '<500m²': { min: 0, max: 30 },
  '500-1000m²': { min: 30, max: 60 },
  '1000-2000m²': { min: 60, max: 150 },
  '>2000m²': { min: 150, max: Infinity },
};

const POWER_SOURCE_SPECS: Record<string, { keywords: string[]; specs: Record<string, string> }> = {
  'Akülü': {
    keywords: ['akülü', 'battery', 'akü'],
    specs: { 'Voltaj': 'V', 'Akü Kapasitesi': '' },
  },
  'Kablolu': {
    keywords: ['kablolu', 'kablı', 'şebeke'],
    specs: { 'Voltaj': '220V' },
  },
};

export const metadata: Metadata = {
  title: 'Ürün Ara - Endüstriyel Temizlik Makineleri',
  description: 'Endüstriyel temizlik makinelerinde gelişmiş filtreleme ile aradığınız ürünü bulun. Binicili, iticili, akülü, kablolu ve daha fazla seçenek.',
  keywords: ['ürün ara', 'temizlik makinesi filtreleme', 'endüstriyel temizlik makinesi', 'zemin temizleme makinesi'],
};

const CATEGORY_MAP: Record<string, string> = {
  'Zemin temizleme': 'zemin-temizleme',
  'Vakum': 'vakum',
  'Cila': 'cilalama',
  'Yıkama': 'yikama',
};

const CLEANING_TYPE_CATEGORIES: Record<string, string[]> = {
  'Zemin temizleme': ['zemin-temizleme'],
  'Vakum': ['vakum', 'supurucu'],
  'Cila': ['cilalama'],
  'Yıkama': ['yikama', 'basincli-yikama', 'hali-yikama'],
};

function filterProducts(
  usageTypes: string[],
  capacities: number[],
  areaSize: string,
  powerSources: string[],
  cleaningTypes: string[]
): Product[] {
  return products.filter((product: Product) => {
    const specs = product.specifications || {};

    if (usageTypes.length > 0) {
      const hasMatchingUsageType = usageTypes.some((type) => {
        const keywords = USAGE_TYPE_KEYS[type] || [];
        const nameLower = product.name.toLowerCase();
        
        const matchesKeyword = keywords.some((keyword) => nameLower.includes(keyword.toLowerCase()));
        
        const matchesCategory = type === 'Binicili' && product.category === 'zemin-temizleme';
        
        return matchesKeyword || matchesCategory;
      });
      if (!hasMatchingUsageType) return false;
    }

    if (capacities.length > 0) {
      const tankCapacity = parseInt(specs['Tank Kapasitesi'] || 
                                   specs['Hazne Kapasitesi'] || 
                                   '0');
      const hasMatchingCapacity = capacities.some((cap) => {
        const range = CAPACITY_RANGES[cap];
        return range && tankCapacity >= range.min && tankCapacity <= range.max;
      });
      if (!hasMatchingCapacity) return false;
    }

    if (areaSize) {
      const tankCapacity = parseInt(specs['Tank Kapasitesi'] || '0');
      const range = AREA_SIZE_RANGES[areaSize];
      const matchesArea = range && tankCapacity >= range.min && tankCapacity <= range.max;
      
      if (!matchesArea) return false;
    }

    if (powerSources.length > 0) {
      const hasMatchingPower = powerSources.some((source) => {
        const sourceConfig = POWER_SOURCE_SPECS[source];
        if (!sourceConfig) return false;

        const nameLower = product.name.toLowerCase();
        const matchesKeyword = sourceConfig.keywords.some((keyword) => 
          nameLower.includes(keyword.toLowerCase())
        );

        const matchesSpec = Object.entries(sourceConfig.specs).some(([key, value]) => {
          const specValue = specs[key];
          if (!specValue) return false;
          return value ? specValue === value : specValue.includes('V');
        });

        const hasBatterySpec = specs['Akü Kapasitesi'] !== undefined;
        const matchesBattery = source === 'Akülü' && hasBatterySpec;

        return matchesKeyword || matchesSpec || matchesBattery;
      });
      if (!hasMatchingPower) return false;
    }

    if (cleaningTypes.length > 0) {
      const productCategories = CLEANING_TYPE_CATEGORIES[cleaningTypes[0]] || [cleaningTypes[0]];
      const hasMatchingCleaning = cleaningTypes.some((type) => {
        const cats = CLEANING_TYPE_CATEGORIES[type] || [CATEGORY_MAP[type]];
        return cats.some((cat) => product.category === cat);
      });
      if (!hasMatchingCleaning) return false;
    }

    return true;
  });
}

interface SearchPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  
  const usageTypes = typeof params.kullanim === 'string' 
    ? params.kullanim.split(',').filter(Boolean) 
    : [];
  const capacities = typeof params.kapasite === 'string'
    ? params.kapasite.split(',').filter(Boolean).map(Number).filter(Boolean)
    : [];
  const areaSize = typeof params.alan === 'string' ? params.alan : '';
  const powerSources = typeof params.guc === 'string'
    ? params.guc.split(',').filter(Boolean)
    : [];
  const cleaningTypes = typeof params.temizlik === 'string'
    ? params.temizlik.split(',').filter(Boolean)
    : [];

  const filteredProducts = filterProducts(
    usageTypes,
    capacities,
    areaSize,
    powerSources,
    cleaningTypes
  );

  return (
    <div className="bg-background min-h-screen">
      <div className="bg-secondary text-white py-12">
        <div className="container-custom">
          <h1 className="text-4xl font-bold mb-4">Ürün Ara</h1>
          <p className="text-white/80 max-w-2xl">
            Filtreleri kullanarak ihtiyacınıza uygun temizlik makinesini bulun.
          </p>
        </div>
      </div>

      <div className="container-custom py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-80 flex-shrink-0">
            <Suspense fallback={<div className="bg-white rounded-xl shadow-md p-6 animate-pulse h-96" />}>
              <SearchFilters />
            </Suspense>
          </aside>

          <main className="flex-1 min-w-0">
            <Suspense fallback={<div className="bg-white rounded-xl shadow-md p-12 animate-pulse">Yükleniyor...</div>}>
              <ProductGridWrapper products={filteredProducts} />
            </Suspense>
          </main>
        </div>
      </div>
    </div>
  );
}
