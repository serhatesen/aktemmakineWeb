# Kullanım Alanı Filtresi ve Ürün Verileri Güncelleme

## Tarih: 2026-03-14

## Özet
PDF'lerdeki (aktemBasınc.pdf, aktemÜrün.pdf) ürün bilgilerini sisteme entegre etmek ve kullanım alanı filtresini genişletmek.

## Değişiklikler

### 1. Type Sistemi Güncellemesi

**src/types/index.ts:**
```typescript
// ESKI:
type ProductType = 'ev' | 'sanayi'

// YENI:
type UsageArea = 'ev' | 'ticari' | 'sanayi'
```

- `productType` alanı `usageArea` olarak yeniden adlandırılacak
- 3 seçenek: ev, ticari, sanayi

### 2. Product Interface Güncellemesi

**src/types/index.ts:**
```typescript
export interface Product {
  // ... mevcut alanlar
  usageArea: UsageArea  // productType -> usageArea
  // ...
}
```

### 3. Specifications Formatı

Volt bilgisi şu formatta yazılacak:
```
'Volt': '220V (Ev Tipi)'
'Volt': '380V (Sanayi Tipi)'
'Volt': 'Akülü 24V (Ticari)'
```

### 4. Filtre Bileşenleri

**Etkilenecek dosyalar:**
- src/views/HomePage.vue
- src/views/ProductsPage.vue
- src/views/SearchPage.vue
- src/components/layout/Header.vue (arama dropdown)

**Yeni filtre yapısı:**
- 3 butonlu toggle: Ev | Ticari | Sanayi
- Mevcut Ev/Sanayi filtreleri bu yeni yapı ile değiştirilecek

### 5. Kategori Sistemi

Mevcut kategoriler kullanılacak:
- `basincli-yikama` - Basınçlı yıkama makineleri
- `vakum` - Vakum makineleri
- `zemin-temizleme` - Scrubber makineler
- `supurucu` - Süpürücüler
- `cilalama` - Cila makineleri
- `hali-yikama` - Halı yıkama makineleri

### 6. PDF'lerden Eklenecek Ürünler

#### aktemÜrün.pdf (Vakum/Temizlik):

| Ürün Adı | Kategori | Kullanım Alanı | Volt |
|----------|----------|----------------|------|
| DSU 15 | vakum | ev/ticari | 220V |
| LSU 375 | vakum | ticari | 220V |
| ROS 1300 | supurucu | sanayi | Akülü 24V |
| LS160 | cilalama | ticari | 220V |
| Wolf 130 | hali-yikama | ticari | 220V |
| CAR 275 | hali-yikama | ticari | 220V |
| CEX 410 | hali-yikama | ticari | 220V |
| AS380B | zemin-temizleme | ticari | Akülü 24V |
| AS4325B | zemin-temizleme | ticari | Akülü 24V |
| AS4335C | zemin-temizleme | ticari | 220V |
| AS430C | zemin-temizleme | ticari | 220V |
| AS510B | zemin-temizleme | sanayi | Akülü 24V |
| AS5160 | zemin-temizleme | sanayi | Akülü 24V |
| AS5160T | zemin-temizleme | sanayi | Akülü 24V |
| AS530R | zemin-temizleme | sanayi | Akülü 24V |
| AS850R | zemin-temizleme | sanayi | Akülü 24V |
| AS1050R | zemin-temizleme | sanayi | Akülü 36V |
| Smart S-1150 | supurucu | sanayi | Akülü 48V |
| Smart AR-T7 | zemin-temizleme | sanayi | Akülü 24V |
| Smart AR-T5 | zemin-temizleme | ticari | Akülü 24V |
| Smart MS-50 | supurucu | ticari | Manuel |
| S3B L100 | vakum | sanayi | 220V |
| T30S L100 | vakum | sanayi | 380V |
| Multi II 18 | vakum | ticari | 220V |
| Multi II 30T | vakum | ticari | 220V |
| Aero 21 | vakum | ticari | 220V |
| VP300 | vakum | ticari | 220V |
| S1 Allergy Plus | vakum | ev | Akülü 29.6V |
| S1 Pet Care Plus | vakum | ev | Akülü 29.6V |

#### aktemBasınc.pdf (Basınçlı Yıkama):

| Ürün Adı | Kategori | Kullanım Alanı | Volt | Basınç |
|----------|----------|----------------|------|--------|
| ST180MCS | basincli-yikama | ticari | 220V | 180 bar |
| ST180MPS | basincli-yikama | ticari | 220V | 180 bar |
| ST200CS | basincli-yikama | sanayi | 380V | 200 bar |
| ST200PS | basincli-yikama | sanayi | 380V | 200 bar |
| ST250CS | basincli-yikama | sanayi | 380V | 250 bar |
| ST250PS | basincli-yikama | sanayi | 380V | 250 bar |
| ST300CS | basincli-yikama | sanayi | 380V | 300 bar |
| ST2000P | basincli-yikama | sanayi | 380V | 200 bar (sıcak/soğuk) |
| ST2500P | basincli-yikama | sanayi | 380V | 250 bar (sıcak/soğuk) |
| ST1800E | basincli-yikama | sanayi | 380V | 180 bar (elektrik ısıtmalı) |
| MC 2C-150/650 | basincli-yikama | ticari | 220V | 150 bar |
| MC 5M-200 | basincli-yikama | sanayi | 400V | 200 bar |
| MC 6P-250 | basincli-yikama | sanayi | 400V | 250 bar |
| Excellent 160-10 | basincli-yikama | ev | 220V | 160 bar |
| Premium 200-15 | basincli-yikama | ev/ticari | 220V | 200 bar |

## Uygulama Sırası

1. Type tanımlarını güncelle (src/types/index.ts)
2. Mevcut products.ts dosyasındaki productType → usageArea değişikliğini yap
3. PDF'lerden yeni ürünleri ekle ve mevcut ürünleri güncelle
4. Vue bileşenlerindeki filtreleri güncelle (HomePage, ProductsPage, SearchPage, Header)
5. SEO meta tag'lerini güncelle
6. Test et