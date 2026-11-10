# Orka Profesyonel Geçişi + Nilfisk Viper Yeniden Adlandırma + Görsel Tedariki — Tasarım

Tarih: 2026-11-10
Durum: Onaylandı (yaklaşım A)

## Context

Önceki migration (`scripts/migrate-ev-profesyonel.ts`) ev/profesyonel filtreyi kurdu. Bu paket üç işi daha ekler:

1. **Orka ev ürünleri profesyonelleştirilir** — ev filtresi yalnızca gerçek ev tipi makineleri (Kärcher + Nilfisk) göstersin
2. **Viper markası tamamen "Nilfisk Viper" olur** — marka adı, ürün adları, slug/URL'ler ve görsel klasörü dahil (kullanıcı kararı: URL dahil tam değişim, redirect'lerle)
3. **Eksik/yer tutucu görseller gerçek fotoğraflarla değiştirilir** — AS530R (yok), 7 Orka makinesi (eksik), 26 Kärcher ürünü (SVG yer tutucu)

## Veri akışı (değişmedi)

`prisma/dev.db` → `scripts/generate-data.ts` → `src/data/products.ts` + `brands.ts` → `scripts/generate-sitemap.ts` → `public/sitemap.xml` + `redirect_map.json` + `redirect_nginx.conf`. Tüm ürün/marka değişiklikleri DB'ye yapılır, dosyalar üretilir.

## 1. Orka: ev → profesyonel + M50 X silme

- `orka-flexi`, `orka-m30-b`, `orka-703c`, `orka-sf3` → `usageArea: 'profesyonel'`
- `orka-m50-x` silinir; boş `public/images/products/orka/m50-x/` ve yetim `220-car/` klasörleri kaldırılır
- Silinen slug relatedProducts alanlarından çıkarılır (önceki migration'ın temizlik mantığı)

## 2. Nilfisk Viper — tam yeniden adlandırma

**DB (migration scripti ile):**
- Brand: `id/slug: 'viper' → 'nilfisk-viper'`, `name: 'Nilfisk Viper'` (Prisma'da brand.id ilişki anahtarı — ürünlerin `brandId`'leri birlikte güncellenir)
- 17 ürün: `slug/id: 'viper-*' → 'nilfisk-viper-*'`; isimler "Viper X" → "Nilfisk Viper X", önekli olmayanlar ("DSU 15") → "Nilfisk Viper DSU 15"
- `images` yolları `/images/products/viper/*` → `/images/products/nilfisk-viper/*`
- Ürünlerin `relatedProducts` referansları yeni slug'lara taşınır
- Viper markalı aksesuar kaydı yok (doğrulandı)

**Dosya sistemi:** `public/images/products/viper/` klasörü `nilfisk-viper/` olarak taşınır (16 jpg)

**Kod:**
- `src/types/index.ts:3` — `BrandSlug`'dan `'viper'` çıkar, `'nilfisk-viper'` ekle
- `src/components/layout/Header.vue:479` ve `Footer.vue:117` — bağlantı `/marka/nilfisk-viper`, etiket "Nilfisk Viper"

**Redirect'ler (SEO sürekliliği):**
- `scripts/generate-sitemap.ts`'e kalıcı eski-slug haritası: `/marka/viper` + 17 adet `/urun/viper-*` → yeni karşılıkları; `redirect_map.json` ve `redirect_nginx.conf` üretime dahil edilir
- Mevcut WP redirect'leri (hedefler cari slug'dan türetiliyor) yeniden üretime otomatik uyum sağlar

## 3. Görsel tedariki (34 fotoğraf)

| Kaynak | Ürünler | Not |
|---|---|---|
| `media.nilfisk.com` | AS530R | Viper, Nilfisk'in markası; Classic 150'de kullanılan resmi kaynak |
| karcher.com (resmi ürün sayfaları) | 26 Kärcher ürünü | SVG yer tutucular silinir; DB görsel yolları `.svg` → `.jpg` |
| Web araştırması (önce Orka resmi sitesi/katalog, yoksa dağıtıcı/e-ticaret) | M50 E, K70 T, K90 C (4 eksik), 703C, CG 4080, CG 55100, SF3 | İndirme öncesi bulunan kaynaklar raporlanır |

- Tüm dosyalar `public/images/products/<marka>/<ürün-slug>.jpg` düzeninde
- İndirme scripti DB `images` alanlarını güncelleyip `npm run generate` ile senkronize eder

## 4. Doğrulama

1. `npm run generate && npm run sitemap && npm run build` — tip kontrolü + build başarılı
2. Görsel varlık denetimi: ürün başına kayıp dosya = 0 (mevcut durum 12)
3. Preview smoke test: `/marka/nilfisk-viper`, `/urun/nilfisk-viper-as530r`, eski URL redirect'leri, ev/profesyonel filtre dağılımı (ev = 17: Nilfisk 7 + Kärcher 9 + DSU 15), `/marka/orka` = 19 ürün
4. Sitemap: eski viper URL'leri yok, yenileri var; redirect haritasında 18+4 giriş

## Riskler / notlar

- URL değişimi Google'da yeniden indeksleme süreci başlatır — redirect'ler bunu yönetir; Search Console'da güncelleme sonrası kontrol önerilir
- Orka resmi görsel kaynağı bulunamazsa dağıtıcı sitelerden çekim yapılacak; kaynak belirsizse indirmeden önce kullanıcıya gösterilir
- Kärcher görselleri tek/ürün (kullanıcı kararı) — sayfa hızı korunur
- Migration scripti idempotent; DB yedeği (`prisma/dev.db.backup-*`) çalışma öncesi alınır
