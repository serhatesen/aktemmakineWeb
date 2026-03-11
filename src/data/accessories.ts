//Design & Development: Serhat Esen - serhatesen.com

import type { Accessory } from '@/types'

export const accessories: Accessory[] = [
  // Pedler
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
  // Kimyasallar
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
  // Aparatlar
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
  {
    id: 'aparat-patio-firca',
    slug: 'aparat-patio-firca',
    name: 'PATİO – KANAL AÇMA – FIRÇA SETİ',
    category: 'aparat',
    shortDescription: 'Patio ve kanal açma fırça seti',
    description: 'Patio temizleme ve kanal açma için özel fırça seti.',
    specifications: {
      'Tip': 'Fırça seti',
      'Kullanım': 'Patio, kanal açma',
    },
    images: [],
    featured: true,
  },
]

export function getAccessoryBySlug(slug: string): Accessory | undefined {
  return accessories.find((a) => a.slug === slug)
}

export function getAccessoriesByCategory(category: string): Accessory[] {
  return accessories.filter((a) => a.category === category)
}