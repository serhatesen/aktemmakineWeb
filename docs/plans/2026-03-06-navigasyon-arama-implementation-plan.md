# Aktem Makine - Navigasyon ve Arama Uygulama Planı

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Gelişmiş navigasyon (marka dropdown, aparatlar dropdown), gelişmiş arama sayfası ve filtreleme sistemi eklemek.

**Architecture:** Next.js App Router kullanılıyor. Marka dropdown için Header.tsx güncellenecek. Arama sayfası için /app/arama/page.tsx oluşturulacak. Ürün verileri products.ts'ye eklenecek.

**Tech Stack:** Next.js 14, React, TypeScript, Tailwind CSS, Lucide Icons

---

## Task 1: Marka ve Aparatlar Dropdown için Type Tanımları

**Files:**
- Modify: `src/types/index.ts`

**Step 1: BrandSlug tipine 'orka' ekle**

Edit: `src/types/index.ts:1`

```typescript
export type BrandSlug = 'viper' | 'nilfisk' | 'karcher' | 'rottest' | 'smart' | 'orka';
```

**Step 2: CategorySlug tipine aparat kategorileri ekle**

Edit: `src/types/index.ts:3-11`

```typescript
export type CategorySlug = 
  | 'zemin-temizleme'
  | 'vakum'
  | 'supurucu'
  | 'cilalama'
  | 'yikama'
  | 'hali-yikama'
  | 'basincli-yikama'
  | 'pad'
  | 'aparat'
  | 'kimyasal';
```

**Step 3: Accessory tipi ekle**

Edit: `src/types/index.ts` (dosyanın sonuna ekle)

```typescript
export interface Accessory {
  id: string;
  slug: string;
  name: string;
  brand?: BrandSlug;
  category: 'pad' | 'aparat' | 'kimyasal';
  shortDescription: string;
  description: string;
  specifications: Record<string, string>;
  images: string[];
  featured: boolean;
}
```

**Step 4: Commit**

```bash
git add src/types/index.ts
git commit -m "feat: add orka brand and accessory types"
```

---

## Task 2: Brands Verisine Orka Markası Ekleme

**Files:**
- Modify: `src/data/brands.ts`

**Step 1: Orka markasını ekle**

Edit: `src/data/brands.ts:33` (after smart brand)

```typescript
  {
    id: 'orka',
    name: 'Orka',
    slug: 'orka',
    description: 'Flexi itmeli zemin temizleme makinesi - sarı tasarım',
  },
```

**Step 2: getBrandBySlug fonksiyonunu kontrol et**

Mevcut fonksiyon zaten tüm markaları buluyor, eklemeye gerek yok.

**Step 3: Commit**

```bash
git add src/data/brands.ts
git commit -m "feat: add Orka brand to brands data"
```

---

## Task 3: Accessory Veri Dosyası Oluşturma

**Files:**
- Create: `src/data/accessories.ts`

**Step 1: Accessory veri dosyasını oluştur**

```typescript
import { Accessory } from '@/types';

export const accessories: Accessory[] = [
  {
    id: 'ped-35cm-3m',
    slug: 'ped-35cm-3m',
    name: '35 CM PED - 3M',
    category: 'pad',
    shortDescription: '3M marka 35cm ped',
    description: 'Profesyonel zemin temizlik için 3M marka 35cm ped. Tüm zemin tiplerinde kullanılabilir.',
    specifications: {
      'Çap': '35 cm',
      'Marka': '3M',
      'Renk': 'Mavi',
      'Kullanım': 'Cila ve temizlik',
    },
    images: [],
    featured: true,
  },
  {
    id: 'ped-43cm-niagara',
    slug: 'ped-43cm-niagara',
    name: '43 CM PED - NİAGARA',
    category: 'pad',
    shortDescription: 'Niagara marka 43cm ped',
    description: 'Niagara marka profesyonel 43cm ped. Ağır kir temizliği için idealdir.',
    specifications: {
      'Çap': '43 cm',
      'Marka': 'Niagara',
      'Renk': 'Kırmızı',
      'Kullanım': 'Ağır kir temizliği',
    },
    images: [],
    featured: true,
  },
  {
    id: 'ped-51cm-niagara',
    slug: 'ped-51cm-niagara',
    name: '51 CM PED - NİAGARA',
    category: 'pad',
    shortDescription: 'Niagara marka 51cm ped',
    description: 'Niagara marka geniş alanlar için 51cm ped.',
    specifications: {
      'Çap': '51 cm',
      'Marka': 'Niagara',
      'Renk': 'Siyah',
      'Kullanım': 'Geniş alan temizliği',
    },
    images: [],
    featured: true,
  },
  {
    id: 'kimyasal-otomat',
    slug: 'kimyasal-otomat',
    name: 'OTOMAT KİMYASALI (10 LT)',
    category: 'kimyasal',
    shortDescription: 'Otomatik yıkama makinesi için kimyasal',
    description: 'Otomat yıkama makineleri için özel formüle edilmiş temizlik kimyasalı. 10 litre.',
    specifications: {
      'Hacim': '10 L',
      'Tip': 'Otomat kimyasalı',
      'Kullanım': 'Otomat yıkama makinesi',
    },
    images: [],
    featured: true,
  },
  {
    id: 'kimyasal-yag-sokucu',
    slug: 'kimyasal-yag-sokucu',
    name: 'AĞIR KİR VE YAĞ SÖKÜCÜ (30 LT)',
    category: 'kimyasal',
    shortDescription: 'Endüstriyel yağ sökücü',
    description: 'Ağır kir ve yağ lekeleri için endüstriyel temizlik kimyasalı. 30 litre.',
    specifications: {
      'Hacim': '30 L',
      'Tip': 'Yağ sökücü',
      'Kullanım': 'Endüstriyel temizlik',
    },
    images: [],
    featured: true,
  },
  {
    id: 'aparat-cati-temizleme',
    slug: 'aparat-cati-temizleme',
    name: 'ÇATI TEMİZLEME APARATI',
    category: 'aparat',
    shortDescription: 'Çatı temizlik aparatı',
    description: 'Profesyonel çatı temizlik aparatı. Tüm Karcher uyumlu.',
    specifications: {
      'Tip': 'Çatı temizleme',
      'Uyumluluk': 'Karcher',
    },
    images: [],
    featured: true,
  },
];

export function getAccessoryBySlug(slug: string): Accessory | undefined {
  return accessories.find((a) => a.slug === slug);
}

export function getAccessoriesByCategory(category: string): Accessory[] {
  return accessories.filter((a) => a.category === category);
}
```

**Step 2: Commit**

```bash
git add src/data/accessories.ts
git commit -m "feat: add accessories data file"
```

---

## Task 4: Products Verisine Tüm Ürünleri Ekleme

**Files:**
- Modify: `src/data/products.ts`

**Step 1: Mevcut ürünleri güncelle ve yeni ürünleri ekle**

Dosyayı oku ve tüm ürünleri ekle. Burada detaylı ürün listesi kullanıcıdan alınan:
- Viper ürünleri (DSU 15, LSU 375, PS 480, ROS 1300, WOLF 130, LS160, CAR 275, CEX 410, AS serisi)
- Smart ürünleri (S-1150, AR-T7, AR-T5, MS-50)
- Rottest ürünleri (ST serisi, kompresör, köpük tankı)
- Karcher ürünleri (S3B, T30S, Core, Excellent, MC serisi, MULTI, VP, AERO, S1)

**Step 2: Commit**

```bash
git add src/data/products.ts
git commit -m "feat: add all products to database"
```

---

## Task 5: Header Component Güncelleme - Dropdown Menü

**Files:**
- Modify: `src/components/layout/Header.tsx`

**Step 1: State ve dropdown verilerini ekle**

Edit: `src/components/layout/Header.tsx` - useState ve dropdown verileri ekle

```typescript
const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

const brandItems = [
  { href: '/marka/viper', label: 'Viper', desc: 'Zemin temizleme' },
  { href: '/marka/nilfisk', label: 'Nilfisk', desc: 'Endüstriyel vakum' },
  { href: '/marka/karcher', label: 'Karcher', desc: 'Yüksek basınç' },
  { href: '/marka/rottest', label: 'Rottest', desc: 'Yıkama sistemleri' },
  { href: '/marka/smart', label: 'Smart', desc: 'İnovatif çözümler' },
  { href: '/marka/orka', label: 'Orka', desc: 'Flexi zemin makinesi' },
];

const accessoryItems = [
  { href: '/aparat/padler', label: 'Padler', desc: '35, 43, 51 cm' },
  { href: '/aparat/aparatlar', label: 'Aparatlar', desc: 'Fırça, kanal açma' },
  { href: '/aparat/kimyasallar', label: 'Kimyasallar', desc: 'Yağ sökücü, otomat' },
];
```

**Step 2: Navigation links güncelle**

Edit: navLinks (marka ve aparat dropdown'a çevir)

```typescript
const navLinks = [
  { href: '/urun', label: 'Ürünler' },
  { href: '/marka/viper', label: 'Markalar', hasDropdown: true, dropdownItems: brandItems },
  { href: '/aparat/padler', label: 'Temizlik Aparatları', hasDropdown: true, dropdownItems: accessoryItems },
  { href: '/temizlik-makinesi-kiralama', label: 'Kiralama' },
  { href: '/servis', label: 'Servis' },
  { href: '/sektorler', label: 'Sektörler' },
  { href: '/blog', label: 'Blog' },
  { href: '/iletisim', label: 'İletişim' },
];
```

**Step 3: Dropdown UI ekle**

Desktop navigasyonda her link için hover durumunda dropdown göster.

**Step 4: Commit**

```bash
git add src/components/layout/Header.tsx
git commit -m "feat: add dropdown navigation to header"
```

---

## Task 6: Arama Sayfası Oluşturma

**Files:**
- Create: `src/app/arama/page.tsx`
- Create: `src/app/arama/components/SearchFilters.tsx`
- Create: `src/app/arama/components/ProductGrid.tsx`

**Step 1: Ana arama sayfası**

```typescript
// src/app/arama/page.tsx
'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { products } from '@/data/products';
import { Product } from '@/types';
import { useState, useEffect } from 'react';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  
  const [filters, setFilters] = useState({
    kullanim: searchParams.get('kullanim')?.split(',') || [],
    kapasite: searchParams.get('kapasite')?.split(',') || [],
    alan: searchParams.get('alan') || '',
    guc: searchParams.get('guc')?.split(',') || [],
    temizlik: searchParams.get('temizlik')?.split(',') || [],
  });

  const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);

  // Filtreleme mantığı
  useEffect(() => {
    let result = [...products];
    
    if (filters.kullanim.length) {
      result = result.filter(p => filters.kullanim.some(k => 
        p.specifications['Kullanım Tipi']?.toLowerCase().includes(k.toLowerCase())
      ));
    }
    // ... diğer filtreler
    
    setFilteredProducts(result);
  }, [filters]);

  // URL güncelleme
  const updateFilter = (key: string, value: string | string[]) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    
    const params = new URLSearch.entries(newFilters).forEach(([Params();
    Object => {
      if (vk, v]) && (Array.isArray(v) ? v.length : v)) {
        params.set(k, Array.isArray(v) ? v.join(',') : v);
      }
    });
    router.push(`/arama?${params.toString()}`);
  };

  return (
    <div className="container-custom py-8">
      <h1 className="text-3xl font-bold mb-8">Gelişmiş Arama</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sol Sidebar - Filtreler */}
        <aside className="lg:col-span-1">
          <SearchFilters filters={filters} onFilterChange={updateFilter} />
        </aside>
        
        {/* Sağ Taraf - Sonuçlar */}
        <main className="lg:col-span-3">
          <ProductGrid products={filteredProducts} />
        </main>
      </div>
    </div>
  );
}
```

**Step 2: SearchFilters bileşeni**

Her filtre için checkbox/radio componentleri.

**Step 3: ProductGrid bileşeni**

Ürün kartları + WhatsApp butonu.

**Step 4: Commit**

```bash
git add src/app/arama/
git commit -m "feat: add advanced search page with filters"
```

---

## Task 7: Arama Linklerini Navigasyona Ekleme

**Files:**
- Modify: `src/components/layout/Header.tsx`

**Step 1: Arama ikonu ve linki ekle**

Header'da sağ tarafa arama butonu ekle: `/arama`

**Step 2: Commit**

```bash
git add src/components/layout/Header.tsx
git commit -m "feat: add search button to navigation"
```

---

## Task 8: Marka Sayfalarını Filtreleme Desteği

**Files:**
- Modify: `src/app/marka/[marka]/page.tsx`

**Step 1: Marka sayfasına filtreler ekle**

Mevcut marka sayfasını güncelle: filtreler (kullanım tipi, kapasite, güç kaynağı).

**Step 2: Commit**

```bash
git add src/app/marka/[marka]/page.tsx
git commit -m "feat: add filters to brand pages"
```

---

## Task 9: Test ve Doğrulama

**Step 1: Geliştirme sunucusunu çalıştır**

```bash
npm run dev
```

**Step 2: Test senaryoları:**

1. `/arama` sayfasını aç - filtreler görünmeli
2. Marka dropdown hover - tüm markalar görünmeli
3. Aparatlar dropdown hover - alt kategoriler görünmeli
4. Filtre seçimi - ürünler filtre edilmeli
5. WhatsApp butonu - tıklandığında doğru link açılmalı

**Step 3: Commit**

```bash
git add .
git commit -m "feat: complete navigation and search implementation"
```
