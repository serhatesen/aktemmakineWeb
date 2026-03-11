# Ev Tipi / Endüstri Tipi Ürün Filtresi Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Arama sayfasında ürünleri voltaj bazlı "ev tipi" ve "endüstri tipi" olarak filtrelemek.

**Architecture:** Product tipine yeni bir alan ekleyerek ürünleri sınıflandıracağız. SearchPage'de toggle butonlar ile filtreleme yapılacak. Runtime hesaplama yerine ön hesaplama kullanılacak.

**Tech Stack:** Vue 3, TypeScript, Vue Router

---

## Sınıflandırma Mantığı

- **Ev Tipi (220V):** Güç < 3000W VEYA usageAreas'da "Ev" var
- **Endüstri Tipi (380V):** Güç >= 3000W VEYA ağır kategoriler (hali-yikama, kompresor)

---

### Task 1: ProductType Tipi Ekle

**Files:**
- Modify: `src/types/index.ts`

**Step 1: ProductType tipini tanımla**

`src/types/index.ts` dosyasının başına ekle:

```typescript
export type ProductType = 'ev' | 'endustri'
```

**Step 2: Product interface'ine productType ekle**

Product interface'ine `images` alanından sonra ekle:

```typescript
export interface Product {
  // ... mevcut alanlar
  images: string[]
  productType: ProductType
  featured: boolean
  relatedProducts: string[]
}
```

**Step 3: Commit**

```bash
git add src/types/index.ts
git commit -m "feat: add ProductType to Product interface"
```

---

### Task 2: Ürünleri Sınıflandır ve productType Ekle

**Files:**
- Modify: `src/data/products.ts`

**Step 1: Her ürüne productType alanı ekle**

Her ürün objesine `productType` ekle. Sınıflandırma kriterleri:

**Ev Tipi (220V) ürünler:**
- Güç < 3000W olanlar
- usageAreas'da "Ev" geçenler

**Endüstri Tipi (380V) ürünler:**
- Güç >= 3000W olanlar
- Halı yıkama makineleri (wolf130, car275, cex410)
- Kompresörler

Örnek değişiklikler:

```typescript
// Viper AS380B - Ev tipi (kompakt, küçük alanlar, düşük güç)
{
  id: 'viper-as380b',
  // ...
  productType: 'ev',
  featured: false,
}

// Viper AS530R - Endüstri tipi (yüksek güç, büyük alanlar)
{
  id: 'viper-as530r',
  // ...
  productType: 'endustri',
  featured: true,
}

// Nilfisk Core 150-10 - Ev tipi (ev kullanımı için)
{
  id: 'nilfisk-core-150-10-powercontrol',
  // ...
  productType: 'ev',
  featured: false,
}

// Nilfisk Premium 200-15 - Endüstri tipi (3000W)
{
  id: 'nilfisk-premium-200-15-eu',
  // ...
  productType: 'endustri',
  featured: true,
}
```

**Sınıflandırma listesi:**

**Ev Tipi ürünler:**
- viper-as380b, viper-as430c, viper-as510b
- viper-dsu15
- nilfisk-aero21, nilfisk-vp300, nilfisk-multi-ii-18, nilfisk-multi-ii-30t-inox
- nilfisk-s1-allergy-plus, nilfisk-s1-pet-care-plus
- nilfisk-core-150-10-powercontrol, nilfisk-excellent-160-10-eu
- smart-ms50

**Endüstri Tipi ürünler:**
- viper-as4325b, viper-as4335c, viper-as5160, viper-as5160t, viper-as530r
- viper-as710r, viper-as850r, viper-as1050r
- viper-lsu375
- viper-wolf130, viper-car275, viper-cex410 (halı yıkama)
- viper-ls160-ctr
- nilfisk-mc-2c-150-650, nilfisk-mc-5m-200-1050-fa, nilfisk-mc-6p-250-1100-fa
- nilfisk-premium-200-15-eu
- rottest-st180-mcs, rottest-st180-mps, rottest-st200-cs, rottest-st200-ps
- rottest-st200-ps-60hz, rottest-st250-cs, rottest-st250-ps, rottest-st300-cs
- rottest-st2000-ps, rottest-st2500-ps, rottest-st1800-e-p
- smart-s1150, smart-ar-t7, smart-ar-t5

**Step 2: Commit**

```bash
git add src/data/products.ts
git commit -m "feat: add productType field to all products"
```

---

### Task 3: SearchPage'e Toggle Butonlar Ekle

**Files:**
- Modify: `src/views/SearchPage.vue`

**Step 1: productType state ve import ekle**

Script bölümüne ekle:

```typescript
const selectedProductType = ref<'ev' | 'endustri' | ''>('')
```

**Step 2: hasFilters computed'ı güncelle**

```typescript
const hasFilters = computed(() => {
  return searchQuery.value || selectedBrand.value || selectedCategory.value || selectedProductType.value
})
```

**Step 3: filteredProducts computed'ı güncelle**

```typescript
const filteredProducts = computed(() => {
  return products.filter(p => {
    if (selectedProductType.value && p.productType !== selectedProductType.value) return false
    if (selectedBrand.value && p.brand !== selectedBrand.value) return false
    if (selectedCategory.value && p.category !== selectedCategory.value) return false
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      return p.name.toLowerCase().includes(query) ||
             p.shortDescription.toLowerCase().includes(query) ||
             p.brand.toLowerCase().includes(query)
    }
    return true
  })
})
```

**Step 4: URL parametrelerini oku**

`readQueryParams` fonksiyonuna ekle:

```typescript
const readQueryParams = () => {
  const q = route.query.q as string
  const marka = route.query.marka as string
  const kategori = route.query.kategori as string
  const tip = route.query.tip as 'ev' | 'endustri' | ''

  searchQuery.value = q || ''
  selectedBrand.value = marka || ''
  selectedCategory.value = kategori || ''
  selectedProductType.value = tip || ''
}
```

**Step 5: applyFilters fonksiyonunu güncelle**

```typescript
const applyFilters = () => {
  const params = new URLSearchParams()
  if (searchQuery.value) params.set('q', searchQuery.value)
  if (selectedBrand.value) params.set('marka', selectedBrand.value)
  if (selectedCategory.value) params.set('kategori', selectedCategory.value)
  if (selectedProductType.value) params.set('tip', selectedProductType.value)

  const queryString = params.toString()
  router.replace(`/arama${queryString ? '?' + queryString : ''}`)
}
```

**Step 6: clearFilters fonksiyonunu güncelle**

```typescript
const clearFilters = () => {
  searchQuery.value = ''
  selectedBrand.value = ''
  selectedCategory.value = ''
  selectedProductType.value = ''
  router.replace('/arama')
}
```

**Step 7: Commit**

```bash
git add src/views/SearchPage.vue
git commit -m "feat: add productType filter logic to SearchPage"
```

---

### Task 4: Toggle Buton UI Ekle

**Files:**
- Modify: `src/views/SearchPage.vue`

**Step 1: Home ve Factory ikonlarını import et**

```typescript
import { Search, Home, Factory } from 'lucide-vue-next'
```

**Step 2: Toggle buton HTML'ini ekle**

Search input'tan sonra, Marka filtresinden önce ekle:

```html
<!-- Product Type Filter -->
<div class="flex gap-2">
  <button
    @click="toggleProductType('ev')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedProductType === 'ev'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Home :size="16" />
    Ev Tipi
  </button>
  <button
    @click="toggleProductType('endustri')"
    :class="[
      'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
      selectedProductType === 'endustri'
        ? 'bg-primary text-white shadow-md'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
    ]"
  >
    <Factory :size="16" />
    Endüstri Tipi
  </button>
</div>
```

**Step 3: toggleProductType fonksiyonu ekle**

Script bölümüne ekle:

```typescript
const toggleProductType = (type: 'ev' | 'endustri') => {
  if (selectedProductType.value === type) {
    selectedProductType.value = ''
  } else {
    selectedProductType.value = type
  }
  applyFilters()
}
```

**Step 4: Commit**

```bash
git add src/views/SearchPage.vue
git commit -m "feat: add ev/endustri toggle buttons to SearchPage UI"
```

---

### Task 5: SEO Meta Güncelle

**Files:**
- Modify: `src/views/SearchPage.vue`

**Step 1: useHead meta açıklamasını güncelle**

```typescript
useHead({
  title: 'Ürün Ara - Endüstriyel Temizlik Makineleri | Aktem Makine',
  meta: [
    {
      name: 'description',
      content: 'Endüstriyel ve ev tipi temizlik makineleri arasında arama yapın. Ev tipi (220V) ve endüstri tipi (380V) ürünleri filtreleyin.',
    },
    // ... diğer meta'lar aynı kalır
  ],
})
```

**Step 2: Commit**

```bash
git add src/views/SearchPage.vue
git commit -m "feat: update SEO meta for product type filter"
```

---

### Task 6: Test ve Doğrulama

**Step 1: Dev server'ı başlat**

```bash
npm run dev
```

**Step 2: Manuel test senaryoları**

1. `/arama` sayfasına git
2. "Ev Tipi" butonuna tıkla - sadece ev tipi ürünler görünmeli
3. "Endüstri Tipi" butonuna tıkla - sadece endüstri ürünleri görünmeli
4. Aktif butonu tekrar tıkla - filtre kalkmalı
5. URL'de `?tip=ev` parametresi ile git - ev tipi ürünler görünmeli
6. Marka + Tip kombinasyonu test et

**Step 3: Build testi**

```bash
npm run build
```

**Step 4: Final commit**

```bash
git add -A
git commit -m "feat: complete ev/endustri product type filter"
```

---

## Özet

- **Task 1:** ProductType tipi ekle
- **Task 2:** Tüm ürünlere productType ekle
- **Task 3:** SearchPage filtreleme mantığı
- **Task 4:** Toggle buton UI
- **Task 5:** SEO güncelleme
- **Task 6:** Test ve doğrulama