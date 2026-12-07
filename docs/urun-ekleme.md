# Ürün Ekleme ve Görsel Yönetimi

Veritabanı tek kaynaktır; `src/data/products.ts` dosyası `npm run generate` ile
otomatik üretilir, elle düzenlenmez.

## 1) Yeni ürün ekleme

1. `scripts/products.config.ts` dosyasındaki `NEW_PRODUCTS` listesine kayıt ekleyin.
2. Çalıştırın:

```bash
npm run products:add
```

Komut ürünü veritabanına ekler/günceller ve `src/data/products.ts` dosyasını yeniler.
`brand` ve `category` alanları veritabanındaki slug değerleridir
(örn. `karcher`, `nilfisk`, `nilfisk-viper`, `orka` / `vakum`, `zemin-temizleme`).

## 2) Ürün görseli ekleme

1. `scripts/product-images.config.ts` dosyasındaki `PRODUCT_IMAGE_SOURCES` listesine
   ürünün slug'ı ve **resmi marka sitesindeki** ürün sayfasını ekleyin.
2. Çalıştırın:

```bash
npm run images:fetch
```

- Yalnızca listedeki ürünler işlenir; diğer ürünlere dokunulmaz.
- Gerçek fotoğrafı olan ürünler otomatik atlanır.
- Görsel, sayfanın `og:image` etiketinden indirilir.
- Sayfa adresi markanın resmi alan adlarından biri olmak zorundadır
  (`karcher.com`, `nilfisk.com`, `vipercleaning.com`, `orkamak.com`).
- Tüm görselleri yenilemek için: `npm run images:fetch -- --force`

Orka'nın sitesinde eski ürün sayfaları 404 döndüğü için doğrudan resmi medya
kütüphanesi görsel URL'si `image` alanıyla verilebilir. Nilfisk/Viper için
`viper` veya `nilfisk-viper` marka anahtarı kullanılabilir.

## 3) Ürün spesifikasyonları

Teknik özellikler iki kaynaktan yönetilir:

- `scripts/specs/karcher.json` → Kärcher resmi ürün sayfalarındaki teknik veriler
- `scripts/specs/manual.ts` → Nilfisk, Viper, Orka, Rottest ve Smart için
  doğrulanmış teknik veriler

Değişiklikten sonra:

```bash
npm run specs:apply
```

Komut, ilgili ürünlerin `specifications` alanını temiz verilerle değiştirir ve
`src/data/products.ts` dosyasını yeniden üretir.

## 4) Logo ve üst bar

- Orijinal logo: `public/images/aktem-logo.jpg`
- Header: `src/components/layout/Header.vue`
- Üst bar siyah (`bg-black`), solda orijinal Aktem Makine logosu kullanılır.

