/**
 * ÜRÜN GÖRSELİ KAYNAK LİSTESİ
 * ===========================
 * Yeni bir ürün görseli eklemek için PRODUCT_IMAGE_SOURCES listesine kayıt ekleyin.
 *
 * Alanlar:
 * - slug      : Veritabanındaki ürün slug'ı (src/data/products.ts içinde görünür)
 * - brand     : Marka anahtarı (aşağıdaki BRAND_SOURCES)
 * - page      : Ürünün resmi marka sitesindeki sayfası (og:image buradan okunur)
 * - image     : (Opsiyonel) Doğrudan resmi görsel URL'si
 * - file      : (Opsiyonel) Kaydedilecek dosya adı (örn. "t-7-1-classic.jpg")
 * - overwrite : (Opsiyonel) true ise mevcut gerçek görselin üzerine yazar.
 *
 * Güvenlik kuralları:
 * - Yalnızca bu listedeki ürünler işlenir, diğer ürünlere dokunulmaz.
 * - Mevcut görsel gerçek bir fotoğrafsa (svg olmayan ve diskte varsa) atlanır.
 * - Sayfa adresi, markanın resmi alan adlarından biri olmak zorundadır.
 *
 * Kullanım: npm run images:fetch
 */
export type BrandKey = 'karcher' | 'nilfisk' | 'viper' | 'nilfisk-viper' | 'orka'

export const BRAND_SOURCES: Record<
  BrandKey,
  { folder: string; domains: string[] }
> = {
  karcher: { folder: 'karcher', domains: ['karcher.com', 'kaercher.com'] },
  nilfisk: { folder: 'nilfisk', domains: ['nilfisk.com'] },
  viper: {
    folder: 'nilfisk-viper',
    domains: ['vipercleaning.com', 'vipercleaning.eu', 'nilfisk.com'],
  },
  'nilfisk-viper': {
    folder: 'nilfisk-viper',
    domains: ['vipercleaning.com', 'vipercleaning.eu', 'nilfisk.com'],
  },
  // Orka'nın resmi makine sitesi (eski ürün sayfaları 404 olsa da görseller
  // resmi WordPress medya kütüphanesinden alınır).
  orka: { folder: 'orka', domains: ['orkamak.com'] },
}

export interface ProductImageSource {
  slug: string
  brand: BrandKey
  page: string
  image?: string
  file?: string
  overwrite?: boolean
}

export const PRODUCT_IMAGE_SOURCES: ProductImageSource[] = [
  {
    slug: 'karcher-t-7-1-classic',
    brand: 'karcher',
    page: 'https://www.karcher.com/tr/tr/profesyonel/urunler/t-7-1-classic-p15272230',
    file: 't-7-1-classic.jpg',
  },
  {
    slug: 'karcher-nt-22-1-alp',
    brand: 'karcher',
    // Kärcher TR'de model adı "NT 22/1 Ap" olarak geçiyor.
    page: 'https://www.karcher.com/tr/tr/profesyonel/urunler/nt-22-1-ap-islak-kuru-elektrikli-supurge-p13786000',
    file: 'nt-22-1-alp.jpg',
  },
  {
    slug: 'karcher-b-110-r-classic',
    brand: 'karcher',
    page: 'https://www.kaercher.com/int/professional/floor-scrubbers-scrubber-driers/ride-on-step-on-scrubber-driers/b-110-r-classic-bp-pack-d75-11614330.html',
    file: 'b-110-r-classic.jpg',
  },
  {
    slug: 'karcher-kwd-3-s-v-17-4-20-anniversary',
    brand: 'karcher',
    page: 'https://www.kaercher.com/au/home-garden/wet-and-dry-vacuum-cleaners/kwd-3-s-v-17-4-20-anniversary-edition-16284520.html',
    file: 'kwd-3-s-v-17-4-20-anniversary.jpg',
  },
  {
    slug: 'karcher-k-6-comfort-premium',
    brand: 'karcher',
    page: 'https://www.karcher.com/tr/tr/ev-bahce/urunler/k-6-comfort-premium-p13249000',
    file: 'k-6-comfort-premium.jpg',
  },
  {
    slug: 'karcher-puzzi-4-30-classic',
    brand: 'karcher',
    page: 'https://www.karcher.com/tr/tr/profesyonel/urunler/puzzi-4-30-classic-p11002790',
    file: 'puzzi-4-30-classic.jpg',
  },
  {
    slug: 'karcher-puzzi-4-20',
    brand: 'karcher',
    page: 'https://www.karcher.com/gr/el/professional/products/puzzi-4-20-classic-p11002780',
    file: 'puzzi-4-20.jpg',
  },

  // ÖRNEK (gerekirse açın):
  // {
  //   slug: 'nilfisk-ornek-model',
  //   brand: 'nilfisk',
  //   page: 'https://www.nilfisk.com/...',
  // },
  {
    slug: 'orka-m50-e',
    brand: 'orka',
    page: 'https://orkamak.com/product/orclean-m50b-kablosuz-zemin-yikama-makinesi/',
    image: 'http://orkamak.com/wp-content/uploads/2025/06/ORKA-50B-4-1.png',
    file: 'm50-e/1.png',
  },
  {
    slug: 'orka-k70-t',
    brand: 'orka',
    page: 'https://orkamak.com/product/orka-k70-binilebilir-zemin-yikama-makinasi/',
    image: 'http://orkamak.com/wp-content/uploads/2025/06/14.jpg',
    file: 'k70-t/1.jpg',
  },
  {
    slug: 'orka-703c',
    brand: 'orka',
    page: 'https://orkamak.com/product/orka-703-c-yeni-nesil-ticari-supurge/',
    image: 'http://orkamak.com/wp-content/uploads/2025/06/2.png',
    file: '703c/1.png',
  },
  {
    slug: 'orka-cg-4080',
    brand: 'orka',
    page: 'https://orkamak.com/product/orka-cg-4080-endustriyel-vakum-makinasi/',
    image: 'http://orkamak.com/wp-content/uploads/2025/06/%E4%B8%BB%E5%9B%BE6.png',
    file: 'cg-4080/1.png',
  },
  {
    slug: 'orka-cg-55100',
    brand: 'orka',
    page: 'https://orkamak.com/product/orka-cg-55100-endustriyel-vakum-makinasi/',
    image: 'http://orkamak.com/wp-content/uploads/2025/06/%E4%B8%BB%E5%9B%BE5-1.jpg',
    file: 'cg-55100/1.jpg',
  },
  {
    slug: 'orka-sf3',
    brand: 'orka',
    page: 'https://orkamak.com/product/sf3-hali-koltuk-yikama-maknesi/',
    image: 'http://orkamak.com/wp-content/uploads/2026/03/Basliksiz-2-02.jpg',
    file: 'sf3/1.jpg',
  },
]
