# Ev Tipi / Endüstri Tipi Ürün Filtresi Tasarımı

## Özet

Arama sayfasında ürünleri voltaj bazlı "ev tipi" (220V) ve "endüstri tipi" (380V) olarak filtreleme özelliği eklemek.

## Motivasyon

Müşteriler evde kullanabilecekleri ürünler ile sanayi elektriği gerektiren ürünleri ayırt etmek istiyor. Bu, kullanıcı deneyimini iyileştirecek ve doğru ürünü bulmayı kolaylaştıracak.

## Sınıflandırma Kriterleri

### Voltaj Bazlı Ayrım
- **Ev Tipi (220V)**: Güç tüketimi < 3000W olan ürünler
- **Endüstri Tipi (380V)**: Güç tüketimi >= 3000W olan ürünler

### Kullanım Alanı Desteği
- `usageAreas` alanında "Ev" geçen ürünler otomatik olarak ev tipi sınıflandırılır

### Kategori Bazlı Varsayılan
- Halı yıkama, kompresör gibi ağır kategoriler varsayılan olarak endüstri tipi

## Veri Yapısı Değişiklikleri

### types/index.ts

```typescript
export type ProductType = 'ev' | 'endustri';

export interface Product {
  // ... mevcut alanlar
  productType: ProductType;
}
```

### Sınıflandırma Fonksiyonu

```typescript
function classifyProduct(product: Product): ProductType {
  // 1. Kullanım alanında "Ev" varsa ev tipi
  if (product.usageAreas.some(area => area.includes('Ev'))) return 'ev';

  // 2. Güç değerine göre
  const power = product.specifications['Güç'] || product.specifications['Motor Gücü'];
  if (power) {
    const watts = parseInt(power.replace(/\D/g, ''));
    return watts < 3000 ? 'ev' : 'endustri';
  }

  // 3. Kategori bazlı varsayılan
  const industrialCategories = ['hali-yikama', 'kompresor'];
  return industrialCategories.includes(product.category) ? 'endustri' : 'ev';
}
```

## UI Tasarımı

### Filtre Bileşeni

```
┌─────────────────────────────────────────────────────┐
│  [🔍 Ürün ara...]                                   │
├─────────────────────────────────────────────────────┤
│  [🏠 Ev Tipi]  [🏭 Endüstri Tipi]                   │
│                                                     │
│  Marka: [Tümü ▼]    Kategori: [Tümü ▼]    Temizle  │
└─────────────────────────────────────────────────────┘
```

### Toggle Buton Davranışı
- Tıklanan buton aktif hale gelir (primary renk)
- Aktif buton tekrar tıklandığında filtre kaldırılır
- URL parametresi: `?tip=ev` veya `?tip=endustri`

## Değişecek Dosyalar

| Dosya | Değişiklik |
|-------|-----------|
| `src/types/index.ts` | ProductType tipi ekle |
| `src/data/products.ts` | Her ürüne productType alanı ekle |
| `src/views/SearchPage.vue` | Toggle butonlar ve filtreleme mantığı |

## SEO Etkileri

- URL parametreleri ile indexlenebilir filtreler
- Mevcut canonical URL yapısı korunacak

## Test Senaryoları

1. Ev tipi butonuna tıklandığında sadece ev tipi ürünler görünmeli
2. Endüstri tipi butonuna tıklandığında sadece endüstri ürünleri görünmeli
3. Aktif buton tekrar tıklandığında filtre kaldırılmalı
4. URL parametresi ile doğrudan filtreli sayfa açılabilmeli
5. Marka/kategori filtreleri ile kombinasyon çalışmalı