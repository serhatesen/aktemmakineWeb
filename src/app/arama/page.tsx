import { Suspense } from 'react';
import { Metadata } from 'next';
import SearchFilters from './components/SearchFilters';
import ProductGridWrapper from './components/ProductGridWrapper';
import { products } from '@/data/products';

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
) {
  return products.filter((product) => {
    if (usageTypes.length > 0) {
      const hasMatchingUsageType = usageTypes.some((type) => {
        if (type === 'Binicili') {
          return product.name.toLowerCase().includes('binicili') || 
                 product.name.toLowerCase().includes('r') ||
                 product.category === 'zemin-temizleme';
        }
        if (type === 'İticili') {
          return product.name.toLowerCase().includes('iticili') ||
                 product.name.toLowerCase().includes('b') ||
                 product.name.toLowerCase().includes('t');
        }
        if (type === 'Manuel') {
          return product.name.toLowerCase().includes('manuel') ||
                 product.name.toLowerCase().includes('c');
        }
        return false;
      });
      if (!hasMatchingUsageType) return false;
    }

    if (capacities.length > 0) {
      const tankCapacity = parseInt(product.specifications['Tank Kapasitesi'] || 
                                   product.specifications['Hazne Kapasitesi'] || 
                                   '0');
      const hasMatchingCapacity = capacities.some((cap) => {
        if (cap === 50) return tankCapacity >= 40 && tankCapacity <= 60;
        if (cap === 75) return tankCapacity >= 65 && tankCapacity <= 85;
        if (cap === 110) return tankCapacity >= 100 && tankCapacity <= 120;
        if (cap === 180) return tankCapacity >= 150 && tankCapacity <= 200;
        if (cap === 200) return tankCapacity >= 180 && tankCapacity <= 220;
        if (cap === 320) return tankCapacity >= 280;
        return false;
      });
      if (!hasMatchingCapacity) return false;
    }

    if (areaSize) {
      const tankCapacity = parseInt(product.specifications['Tank Kapasitesi'] || '0');
      let matchesArea = false;
      
      if (areaSize === '<500m²') {
        matchesArea = tankCapacity <= 30;
      } else if (areaSize === '500-1000m²') {
        matchesArea = tankCapacity > 30 && tankCapacity <= 60;
      } else if (areaSize === '1000-2000m²') {
        matchesArea = tankCapacity > 60 && tankCapacity <= 150;
      } else if (areaSize === '>2000m²') {
        matchesArea = tankCapacity > 150;
      }
      
      if (!matchesArea) return false;
    }

    if (powerSources.length > 0) {
      const hasMatchingPower = powerSources.some((source) => {
        if (source === 'Akülü') {
          return product.name.toLowerCase().includes('akülü') ||
                 product.name.toLowerCase().includes('battery') ||
                 product.specifications['Voltaj']?.includes('V') ||
                 product.specifications['Akü Kapasitesi'] !== undefined;
        }
        if (source === 'Kablolu') {
          return product.name.toLowerCase().includes('kablolu') ||
                 product.name.toLowerCase().includes('kablı') ||
                 product.specifications['Voltaj'] === '220V' ||
                 product.specifications['Voltaj'] === '380-400V' ||
                 product.specifications['Voltaj'] === '380V';
        }
        return false;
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
