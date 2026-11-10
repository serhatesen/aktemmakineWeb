# Kullanım Alanı Filtresi ve Ürün Verileri Güncelleme

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** PDF'lerden ürün verilerini sisteme entegre etmek ve ev/ticari/sanayi kullanım alanı filtresini tüm sayfalara eklemek.

**Architecture:** ProductType alanı UsageArea olarak değiştirilecek (ev/ticari/sanayi). Tüm filtre bileşenleri 3 seçenekli toggle olarak güncellenecek. PDF'lerdeki ürünler products.ts'e eklenecek/güncellenecek.

**Tech Stack:** Vue 3, TypeScript, Vue Router, Lucide Icons

---

## Task 1: Type Tanımlarını Güncelle

**Files:**
- Modify: `src/types/index.ts`

**Step 1: ProductType'ı UsageArea olarak değiştir**

Mevcut type'ı güncelle:

```typescript
// ESKI (satır 1):
export type ProductType = 'ev' | 'sanayi'

// YENI:
export type UsageArea = 'ev' | 'ticari' | 'sanayi'
```

**Step 2: Product interface'ini güncelle**

```typescript
// ESKI (satır 40):
productType: ProductType

// YENI:
usageArea: UsageArea
```

**Step 3: Commit**

```bash
git add src/types/index.ts
git commit -m "refactor: rename ProductType to UsageArea with ev/ticari/sanayi options"
```

---

## Task 2: products.ts Dosyasındaki Mevcut Ürünleri Güncelle

**Files:**
- Modify: `src/data/products.ts`

**Step 1: Tüm productType alanlarını usageArea olarak değiştir**

Bul-değiştir yap:
- `productType: 'ev'` → `usageArea: 'ev'`
- `productType: 'sanayi` → `usageArea: 'sanayi'`

**Step 2: Volt bilgisini specifications'a ekle**

Her ürüne specifications içine volt ekle (format: `'Volt': '220V (Ev Tipi)'`):
- Ev tipi ürünler için: `'Volt': '220V (Ev Tipi)'`
- Sanayi tipi ürünler için: `'Volt': '380V (Sanayi Tipi)'`

**Step 3: Commit**

```bash
git add src/data/products.ts
git commit -m "refactor: update products to use usageArea field"
```

---

## Task 3: Yeni Ürünleri Ekle (Vakum/Temizlik - aktemÜrün.pdf)

**Files:**
- Modify: `src/data/products.ts`

**Step 1: Aşağıdaki ürünleri dosyaya ekle**

Her ürün için şu formatı kullan:

```typescript
{
  id: 'dop-DSU15',
  slug: 'dop-dsu15',
  name: 'DSU 15',
  brand: 'dop',
  category: 'vakum',
  shortDescription: 'Kuru vakum süpürge - Ev ve ticari kullanım',
  description: 'DSU 15, ev ve ticari alanlar için tasarlanmış kuru vakum süpürge makinesidir. 1200W motor gücü ile etkili temizlik sağlar.',
  features: ['1200W motor gücü', '15 lt toz torbası', '5.65 kg boş ağırlık', '220V (Ev Tipi)'],
  specifications: {
    'Volt': '220V (Ev Tipi)',
    'Güç': '1.200 W (ECO: 880 W)',
    'Boş Ağırlık': '5,65 kg',
    'Dolu Ağırlık': '~20 kg',
    'Toz Torbası': '15 lt'
  },
  usageAreas: ['Ev', 'Ofis', 'Küçük İşletmeler'],
  images: ['/images/products/dop/dsu15.jpg'],
  usageArea: 'ev',
  featured: false,
  relatedProducts: [],
},
```

Eklenecek ürünler (marka: dop - yeni marka):
- DSU 15 (vakum, ev)
- LSU 375 (vakum, ticari)
- ROS 1300 (supurucu, sanayi)
- LS160 (cilalama, ticari)
- Wolf 130 (hali-yikama, ticari)
- CAR 275 (hali-yikama, ticari)
- CEX 410 (hali-yikama, ticari)

Viper ürünleri (mevcut ürünleri güncelle):
- AS380B → usageArea: 'ticari'
- AS4325B → usageArea: 'ticari'
- AS4335C → usageArea: 'ticari'
- AS430C → usageArea: 'ticari'
- AS510B → usageArea: 'sanayi'
- AS5160 → yeni ekle (sanayi)
- AS5160T → yeni ekle (sanayi)
- AS530R → yeni ekle (sanayi)
- AS850R → yeni ekle (sanayi)
- AS1050R → yeni ekle (sanayi)

Smart ürünleri (marka: smart):
- Smart S-1150 (supurucu, sanayi)
- Smart AR-T7 (zemin-temizleme, sanayi)
- Smart AR-T5 (zemin-temizleme, ticari)
- Smart MS-50 (supurucu, ticari)

Nilfisk ürünleri:
- S3B L100 (vakum, sanayi)
- T30S L100 (vakum, sanayi)
- Multi II 18 (vakum, ticari)
- Multi II 30T (vakum, ticari)
- Aero 21 (vakum, ticari)
- VP300 (vakum, ticari)
- S1 Allergy Plus (vakum, ev)
- S1 Pet Care Plus (vakum, ev)

**Step 2: Commit**

```bash
git add src/data/products.ts
git commit -m "feat: add vacuum and cleaning products from PDF"
```

---

## Task 4: Yeni Ürünleri Ekle (Basınçlı Yıkama - aktemBasınc.pdf)

**Files:**
- Modify: `src/data/products.ts`

**Step 1: Orka markasını brands.ts'e ekle (yoksa)**

**Step 2: Basınçlı yıkama ürünlerini ekle**

Her ürün için format:

```typescript
{
  id: 'orka-ST180MCS',
  slug: 'orka-st180mcs',
  name: 'Orka ST180MCS',
  brand: 'orka',
  category: 'basincli-yikama',
  shortDescription: 'Soğuk basınçlı yıkama - 180 bar - Ticari kullanım',
  description: 'ST180MCS, ticari kullanım için tasarlanmış soğuk basınçlı yıkama makinesidir. 180 bar basınç ve 3000W motor gücü ile etkili temizlik sağlar.',
  features: ['180 bar basınç', '3000W motor (4 hp)', '510 lt/saat debi', 'Tetiksiz sistem', '220V (Ticari)'],
  specifications: {
    'Volt': '220V (Ticari)',
    'Basınç': '180 bar',
    'Debi': '510 lt/saat (8 lt/dk)',
    'Güç': '~3.000 W (4 hp)',
    'Ağırlık': '~55 kg',
    'Sistem': 'Tetiksiz'
  },
  usageAreas: ['Oto Yıkama', 'Fabrika', 'İnşaat'],
  images: ['/images/products/orka/st180mcs.jpg'],
  usageArea: 'ticari',
  featured: false,
  relatedProducts: ['orka-ST180MPS', 'orka-ST200CS'],
},
```

Eklenecek ürünler:
- ST180MCS (ticari)
- ST180MPS (ticari)
- ST200CS (sanayi)
- ST200PS (sanayi)
- ST200PS 60Hz (sanayi)
- ST250CS (sanayi)
- ST250PS (sanayi)
- ST300CS (sanayi)
- ST2000P (sanayi - sıcak/soğuk)
- ST2500P (sanayi - sıcak/soğuk)
- ST1800E (sanayi - elektrik ısıtmalı)
- MC 2C-150/650 (ticari)
- MC 5M-200 (sanayi)
- MC 6P-250 (sanayi)
- Excellent 160-10 EU (ev)
- Premium 200-15 EU (ev/ticari)

**Step 3: Commit**

```bash
git add src/data/products.ts
git commit -m "feat: add pressure washer products from PDF"
```

---

## Task 5: brands.ts'e Orka Markasını Ekle

**Files:**
- Modify: `src/data/brands.ts`

**Step 1: Orka markasını ekle**

```typescript
{
  id: 'orka',
  name: 'Orka',
  slug: 'orka',
  logo: '/images/orka-logo.png',
  description: 'Basınçlı yıkama makineleri',
}
```

**Step 2: Commit**

```bash
git add src/data/brands.ts
git commit -m "feat: add Orka brand"
```

---

## Task 6: Header.vue Filtrelerini Güncelle

**Files:**
- Modify: `src/components/layout/Header.vue`

**Step 1: searchProductType'ı searchUsageArea olarak değiştir**

```typescript
// ESKI (satır 476):
const searchProductType = ref<'ev' | 'sanayi' | ''>('')

// YENI:
const searchUsageArea = ref<'ev' | 'ticari' | 'sanayi' | ''>('')
```

**Step 2: Tip select'i güncelle (satır 249-257)**

```vue
<!-- ESKI -->
<select
  v-model="searchProductType"
  class="border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary min-w-32"
>
  <option value="">Tüm Tipler</option>
  <option value="ev">Ev Tipi (220V)</option>
  <option value="sanayi">Sanayi (380V)</option>
</select>

<!-- YENI -->
<select
  v-model="searchUsageArea"
  class="border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary min-w-32"
>
  <option value="">Tüm Alanlar</option>
  <option value="ev">Ev</option>
  <option value="ticari">Ticari</option>
  <option value="sanayi">Sanayi</option>
</select>
```

**Step 3: Mobile select'i güncelle (satır 306-313)**

```vue
<!-- ESKI -->
<select
  v-model="searchProductType"
  class="w-full mt-2 bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-sm"
>
  <option value="">Tüm Tipler</option>
  <option value="ev">Ev Tipi (220V)</option>
  <option value="sanayi">Sanayi (380V)</option>
</select>

<!-- YENI -->
<select
  v-model="searchUsageArea"
  class="w-full mt-2 bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-sm"
>
  <option value="">Tüm Alanlar</option>
  <option value="ev">Ev</option>
  <option value="ticari">Ticari</option>
  <option value="sanayi">Sanayi</option>
</select>
```

**Step 4: handleSearch fonksiyonunu güncelle (satır 506-517)**

```typescript
// ESKI:
const searchProductType = ref<'ev' | 'sanayi' | ''>('')
// ...
if (searchProductType.value) params.set('tip', searchProductType.value)

// YENI:
const searchUsageArea = ref<'ev' | 'ticari' | 'sanayi' | ''>('')
// ...
if (searchUsageArea.value) params.set('kullanim', searchUsageArea.value)
```

**Step 5: Commit**

```bash
git add src/components/layout/Header.vue
git commit -m "feat: update Header filter to use usageArea (ev/ticari/sanayi)"
```

---

## Task 7: ProductsPage.vue Filtrelerini Güncelle

**Files:**
- Modify: `src/views/ProductsPage.vue`

**Step 1: Import ve state'i güncelle**

```typescript
// ESKI:
import { Home, Factory } from 'lucide-vue-next'
const selectedProductType = ref<'ev' | 'sanayi' | ''>((route.query.tip as 'ev' | 'sanayi' | '') || '')

// YENI:
import { Home, Building2, Factory } from 'lucide-vue-next'
const selectedUsageArea = ref<'ev' | 'ticari' | 'sanayi' | ''>((route.query.kullanim as 'ev' | 'ticari' | 'sanayi' | '') || '')
```

**Step 2: Filtre butonlarını güncelle (satır 21-46)**

```vue
<!-- ESKI -->
<div class="flex gap-2">
  <button @click="toggleProductType('ev')" ... >
    <Home :size="16" />
    Ev Tipi
  </button>
  <button @click="toggleProductType('sanayi')" ... >
    <Factory :size="16" />
    Sanayi Tipi
  </button>
</div>

<!-- YENI -->
<div class="flex gap-2">
  <button
    @click="toggleUsageArea('ev')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedUsageArea === 'ev'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Home :size="16" />
    Ev
  </button>
  <button
    @click="toggleUsageArea('ticari')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedUsageArea === 'ticari'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Building2 :size="16" />
    Ticari
  </button>
  <button
    @click="toggleUsageArea('sanayi')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedUsageArea === 'sanayi'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Factory :size="16" />
    Sanayi
  </button>
</div>
```

**Step 3: filteredProducts ve toggle fonksiyonunu güncelle**

```typescript
// ESKI:
const filteredProducts = computed(() => {
  return products.filter(p => {
    if (selectedProductType.value && p.productType !== selectedProductType.value) return false
    // ...
  })
})

const toggleProductType = (type: 'ev' | 'sanayi') => {
  if (selectedProductType.value === type) {
    selectedProductType.value = ''
  } else {
    selectedProductType.value = type
  }
}

// YENI:
const filteredProducts = computed(() => {
  return products.filter(p => {
    if (selectedUsageArea.value && p.usageArea !== selectedUsageArea.value) return false
    // ...
  })
})

const toggleUsageArea = (area: 'ev' | 'ticari' | 'sanayi') => {
  if (selectedUsageArea.value === area) {
    selectedUsageArea.value = ''
  } else {
    selectedUsageArea.value = area
  }
}
```

**Step 4: Commit**

```bash
git add src/views/ProductsPage.vue
git commit -m "feat: update ProductsPage filter to use usageArea (ev/ticari/sanayi)"
```

---

## Task 8: SearchPage.vue Filtrelerini Güncelle

**Files:**
- Modify: `src/views/SearchPage.vue`

**Step 1: Import ve state'i güncelle**

```typescript
// ESKI:
import { Search, Home, Factory } from 'lucide-vue-next'
const selectedProductType = ref<'ev' | 'sanayi' | ''>('')

// YENI:
import { Search, Home, Building2, Factory } from 'lucide-vue-next'
const selectedUsageArea = ref<'ev' | 'ticari' | 'sanayi' | ''>('')
```

**Step 2: Filtre butonlarını güncelle (satır 32-58)**

```vue
<!-- ESKI -->
<div class="flex gap-2">
  <button @click="toggleProductType('ev')" ... >Ev Tipi</button>
  <button @click="toggleProductType('sanayi')" ... >Sanayi Tipi</button>
</div>

<!-- YENI -->
<div class="flex gap-2">
  <button
    @click="toggleUsageArea('ev')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedUsageArea === 'ev'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Home :size="16" />
    Ev
  </button>
  <button
    @click="toggleUsageArea('ticari')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedUsageArea === 'ticari'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Building2 :size="16" />
    Ticari
  </button>
  <button
    @click="toggleUsageArea('sanayi')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedUsageArea === 'sanayi'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Factory :size="16" />
    Sanayi
  </button>
</div>
```

**Step 3: readQueryParams, filteredProducts, applyFilters, clearFilters, toggleUsageArea fonksiyonlarını güncelle**

```typescript
// readQueryParams:
const tip = route.query.kullanim as 'ev' | 'ticari' | 'sanayi' | ''
selectedUsageArea.value = tip || ''

// hasFilters:
return searchQuery.value || selectedBrand.value || selectedCategory.value || selectedUsageArea.value

// filteredProducts:
if (selectedUsageArea.value && p.usageArea !== selectedUsageArea.value) return false

// applyFilters:
if (selectedUsageArea.value) params.set('kullanim', selectedUsageArea.value)

// clearFilters:
selectedUsageArea.value = ''

// toggleUsageArea:
const toggleUsageArea = (area: 'ev' | 'ticari' | 'sanayi') => {
  if (selectedUsageArea.value === area) {
    selectedUsageArea.value = ''
  } else {
    selectedUsageArea.value = area
  }
  applyFilters()
}
```

**Step 4: Commit**

```bash
git add src/views/SearchPage.vue
git commit -m "feat: update SearchPage filter to use usageArea (ev/ticari/sanayi)"
```

---

## Task 9: HomePage.vue Filtrelerini Güncelle

**Files:**
- Modify: `src/views/HomePage.vue`

**Step 1: Import ve state'i güncelle**

```typescript
// ESKI:
import { ArrowRight, Sparkles, Truck, Wrench, Home, Factory } from 'lucide-vue-next'
const selectedProductType = ref<'ev' | 'sanayi' | ''>('')

// YENI:
import { ArrowRight, Sparkles, Truck, Wrench, Home, Building2, Factory } from 'lucide-vue-next'
const selectedUsageArea = ref<'ev' | 'ticari' | 'sanayi' | ''>('')
```

**Step 2: Filtre butonlarını güncelle (satır 89-115)**

```vue
<!-- ESKI -->
<div class="flex justify-center gap-2 mt-6">
  <button @click="toggleProductType('ev')" ... >Ev Tipi</button>
  <button @click="toggleProductType('sanayi')" ... >Sanayi Tipi</button>
</div>

<!-- YENI -->
<div class="flex justify-center gap-2 mt-6">
  <button
    @click="toggleUsageArea('ev')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedUsageArea === 'ev'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Home :size="16" />
    Ev
  </button>
  <button
    @click="toggleUsageArea('ticari')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedUsageArea === 'ticari'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Building2 :size="16" />
    Ticari
  </button>
  <button
    @click="toggleUsageArea('sanayi')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedUsageArea === 'sanayi'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Factory :size="16" />
    Sanayi
  </button>
</div>
```

**Step 3: featuredProducts ve toggleUsageArea fonksiyonlarını güncelle**

```typescript
// ESKI:
const featuredProducts = computed(() => {
  let filtered = products.filter(p => p.featured)
  if (selectedProductType.value) {
    filtered = filtered.filter(p => p.productType === selectedProductType.value)
  }
  return filtered.slice(0, 8)
})

const toggleProductType = (type: 'ev' | 'sanayi') => {
  if (selectedProductType.value === type) {
    selectedProductType.value = ''
  } else {
    selectedProductType.value = type
  }
}

// YENI:
const featuredProducts = computed(() => {
  let filtered = products.filter(p => p.featured)
  if (selectedUsageArea.value) {
    filtered = filtered.filter(p => p.usageArea === selectedUsageArea.value)
  }
  return filtered.slice(0, 8)
})

const toggleUsageArea = (area: 'ev' | 'ticari' | 'sanayi') => {
  if (selectedUsageArea.value === area) {
    selectedUsageArea.value = ''
  } else {
    selectedUsageArea.value = area
  }
}
```

**Step 4: Commit**

```bash
git add src/views/HomePage.vue
git commit -m "feat: update HomePage filter to use usageArea (ev/ticari/sanayi)"
```

---

## Task 10: SEO Meta Tag'lerini Güncelle

**Files:**
- Modify: `src/views/SearchPage.vue`

**Step 1: SEO description'ı güncelle**

```typescript
// ESKI:
content: 'Sanayi ve ev tipi temizlik makineleri arasında arama yapın. Ev tipi (220V) ve sanayi tipi (380V) ürünleri filtreleyin.'

// YENI:
content: 'Ev, ticari ve sanayi tipi temizlik makineleri arasında arama yapın. Kullanım alanına göre ürünleri filtreleyin.'
```

**Step 2: Commit**

```bash
git add src/views/SearchPage.vue
git commit -m "docs: update SEO meta for usageArea filter"
```

---

## Task 11: Build ve Test

**Step 1: TypeScript hatası kontrol et**

```bash
npm run build
```

Expected: Build başarılı, hata yok

**Step 2: Dev server başlat ve test et**

```bash
npm run dev
```

Test checklist:
- [ ] Header'da Kullanım Alanı filtresi çalışıyor (Ev/Ticari/Sanayi)
- [ ] ProductsPage'de filtre çalışıyor
- [ ] SearchPage'de filtre çalışıyor
- [ ] HomePage'de filtre çalışıyor
- [ ] URL parametreleri doğru (`?kullanim=ev`)
- [ ] Yeni ürünler listede görünüyor
- [ ] Ürün detay sayfasında volt bilgisi doğru formatta

**Step 3: Final commit**

```bash
git add -A
git commit -m "feat: complete usageArea filter and product data update

- Rename ProductType to UsageArea (ev/ticari/sanayi)
- Add pressure washer products from aktemBasınc.pdf
- Add vacuum/cleaning products from aktemÜrün.pdf
- Update all filter components (Header, HomePage, ProductsPage, SearchPage)
- Update SEO meta tags"
```