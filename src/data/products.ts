import { Product } from '@/types';

export const products: Product[] = [
  {
    id: 'viper-as530r',
    slug: 'viper-as530r',
    name: 'Viper AS530R',
    brand: 'viper',
    category: 'zemin-temizleme',
    shortDescription: 'Akülü iticili zemin temizleme makinesi - geniş alanlar için',
    description: 'Viper AS530R, profesyonel endüstriyel temizlik için tasarlanmış yüksek performanslı akülü zemin temizleme makinesidir. 53 cm temizlik genişliği ve 50 litre su tankı ile büyük alanlarda verimli temizlik sağlar. Akülü yapısı sayesinde elektrik kablosu olmadan rahatça hareket edebilir, farklı ortamlarda kullanılabilir.',
    features: [
      'Akülü güç kaynağı - kablosuz hareket özgürlüğü',
      '53 cm temizlik genişliği',
      '50 litre su tankı',
      'Sessiz çalışma teknolojisi',
      'Otomatik su dağıtım sistemi',
      'Darbe emici tekerlekler',
    ],
    specifications: {
      'Temizlik Genişliği': '53 cm',
      'Tank Kapasitesi': '50 L',
      'Pil Ömrü': '4 saat',
      'Motor Gücü': '500W',
      'Ağırlık': '25 kg',
      'Çalışma Süresi': '4-5 saat',
      'Şarj Süresi': '8 saat',
      'Voltaj': '24V',
    },
    usageAreas: ['AVM', 'Fabrika', 'Depo', 'Otel', 'Hastane', 'Okul', 'Ofis'],
    images: [
      '/images/products/viper-as530r-1.jpg',
      '/images/products/viper-as530r-2.jpg',
      '/images/products/viper-as530r-3.jpg',
    ],
    featured: true,
    relatedProducts: ['viper-as510b', 'viper-as850r', 'viper-as1050r'],
  },
  {
    id: 'viper-as710',
    slug: 'viper-as710',
    name: 'Viper AS710',
    brand: 'viper',
    category: 'zemin-temizleme',
    shortDescription: 'Binicili zemin temizleme makinesi - büyük alanlar için',
    description: 'Viper AS710, geniş endüstriyel alanlar için tasarlanmış premium binicili zemin temizleme makinesidir. Yüksek kapasitesi ve konforlu sürüşü ile büyük depolar, AVM ve fabrikalarda ideal çözüm sunar.',
    features: [
      'Binicili tasarım - uzun süre konforlu kullanım',
      '70 cm temizlik genişliği',
      '110 litre su tankı',
      'Güçlü akü sistemi',
      'LCD kontrol paneli',
      'Otomatik fırça yıkama',
    ],
    specifications: {
      'Temizlik Genişliği': '70 cm',
      'Tank Kapasitesi': '110 L',
      'Pil Ömrü': '6 saat',
      'Motor Gücü': '850W',
      'Ağırlık': '180 kg',
      'Çalışma Süresi': '6 saat',
      'Şarj Süresi': '10 saat',
      'Maksimum Hız': '8 km/s',
    },
    usageAreas: ['AVM', 'Fabrika', 'Depo', 'Otogar', 'Havalimanı', 'Spor salonu'],
    images: [
      '/images/products/viper-as710-1.jpg',
      '/images/products/viper-as710-2.jpg',
      '/images/products/viper-as710-3.jpg',
    ],
    featured: true,
    relatedProducts: ['viper-as530r', 'viper-as850r', 'smart-s1150'],
  },
  {
    id: 'nilfisk-lsu375',
    slug: 'nilfisk-lsu375',
    name: 'Nilfisk LSU 375',
    brand: 'nilfisk',
    category: 'vakum',
    shortDescription: 'Endüstriyel güçlü vakum makinesi',
    description: 'Nilfisk LSU 375, ağır sanayi ortamları için tasarlanmış yüksek performanslı endüstriyel vakum makinesidir. Güçlü motoru ve dayanıklı yapısı ile en zorlu temizlik görevlerini kolaylaştırır.',
    features: [
      'Güçlü 3 kW motor',
      '75 litre toz haznesi',
      'HEPA filtrasyon sistemi',
      'Otomatik filtre temizleme',
      'Uzun kullanım süresi',
      'Düşük ses seviyesi',
    ],
    specifications: {
      'Motor Gücü': '3000W',
      'Hazne Kapasitesi': '75 L',
      'Vakum Basıncı': '250 mbar',
      'Hava Debisi': '360 m³/s',
      'Kablo Uzunluğu': '15 m',
      'Ağırlık': '45 kg',
      'Voltaj': '380-400V',
    },
    usageAreas: ['Fabrika', 'Depo', 'Atölye', 'İnşaat', 'Oto tamircisi'],
    images: [
      '/images/products/nilfisk-lsu375-1.jpg',
      '/images/products/nilfisk-lsu375-2.jpg',
      '/images/products/nilfisk-lsu375-3.jpg',
    ],
    featured: true,
    relatedProducts: ['nilfisk-vp300', 'viper-lsu375'],
  },
  {
    id: 'karcher-mc5m',
    slug: 'karcher-mc5m',
    name: 'Karcher MC 5M-200/1050 FA',
    brand: 'karcher',
    category: 'basincli-yikama',
    shortDescription: 'Yüksek basınçlı yıkama makinesi - soğuk su',
    description: 'Karcher MC 5M, profesyonel yüksek basınçlı yıkama ihtiyaçları için tasarlanmış güçlü bir soğuk su yıkama makinesidir. Endüstriyel temizlik, araç yıkama ve yüzey temizliği için ideal çözümdür.',
    features: [
      '200 bar maksimum basınç',
      '1050 L/saat su debisi',
      '三 fazlı elektrik motoru',
      'Yüksek verimli pompa',
      'Döner nozul',
      'Entegre deterjan sistemi',
    ],
    specifications: {
      'Maksimum Basınç': '200 bar',
      'Su Debisi': '1050 L/saat',
      'Motor Gücü': '7000W',
      'Besleme Sıcaklığı': 'max 60°C',
      'Kablo Uzunluğu': '10 m',
      'Yükseklik Basınç Hortumu': '15 m',
      'Ağırlık': '65 kg',
    },
    usageAreas: ['Fabrika', 'Oto yıkama', 'İnşaat', 'Tarım', 'Gıda tesisi'],
    images: [
      '/images/products/karcher-mc5m-1.jpg',
      '/images/products/karcher-mc5m-2.jpg',
      '/images/products/karcher-mc5m-3.jpg',
    ],
    featured: true,
    relatedProducts: ['karcher-mc6p', 'karcher-core150', 'rottest-st200ps'],
  },
  {
    id: 'rottest-st200ps',
    slug: 'rottest-st200ps',
    name: 'Rottest ST 200 PS',
    brand: 'rottest',
    category: 'basincli-yikama',
    shortDescription: 'Tetikli yüksek basınçlı yıkama sistemi',
    description: 'Rottest ST 200 PS, profesyonel yüksek basınçlı yıkama uygulamaları için tasarlanmış tetikli sistemdir. Endüstriyel temizlik, araç yıkama ve makine temizliği için güvenilir performans sunar.',
    features: [
      '200 bar maksimum basınç',
      'Tetikli kontrol sistemi',
      'Yüksek kaliteli pompa',
      'Dayanıklı metal gövde',
      'Termostatik valf',
      'Geniş aksesuar yelpazesi',
    ],
    specifications: {
      'Maksimum Basınç': '200 bar',
      'Su Debisi': '900 L/saat',
      'Motor Gücü': '5500W',
      'Voltaj': '380V',
      'Giriş Sıcaklığı': 'max 50°C',
      'Ağırlık': '55 kg',
      'Hortum Uzunluğu': '20 m',
    },
    usageAreas: ['Fabrika', 'Oto tamircisi', 'Tarım', 'Gıda endüstrisi', 'Nakliye'],
    images: [
      '/images/products/rottest-st200ps-1.jpg',
      '/images/products/rottest-st200ps-2.jpg',
      '/images/products/rottest-st200ps-3.jpg',
    ],
    featured: true,
    relatedProducts: ['rottest-st250ps', 'rottest-st300cs', 'karcher-mc5m'],
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductsByBrand(brand: string): Product[] {
  return products.filter((p) => p.brand === brand);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getRelatedProducts(productId: string): Product[] {
  const product = products.find((p) => p.id === productId);
  if (!product) return [];
  return products.filter((p) => product.relatedProducts.includes(p.id)).slice(0, 4);
}
