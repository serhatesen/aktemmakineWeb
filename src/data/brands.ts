// Auto-generated from DB — do not edit directly

import type { Brand } from '@/types'

export const brands: Brand[] = [
  {
    "id": "viper",
    "name": "Viper",
    "slug": "viper",
    "description": "Profesyonel zemin temizleme ve yıkama makineleri"
  },
  {
    "id": "nilfisk",
    "name": "Nilfisk",
    "slug": "nilfisk",
    "description": "Endüstriyel temizlik ekipmanları ve vakum makineleri"
  },
  {
    "id": "rottest",
    "name": "Rottest",
    "slug": "rottest",
    "description": "Yüksek basınçlı yıkama sistemleri ve profesyonel ekipmanlar"
  },
  {
    "id": "smart",
    "name": "Smart",
    "slug": "smart",
    "description": "İnovatif temizlik çözümleri ve endüstriyel ekipmanlar"
  },
  {
    "id": "karcher",
    "name": "Karcher",
    "slug": "karcher",
    "description": "Dünya lideri temizlik teknolojisi"
  },
  {
    "id": "orka",
    "name": "Orka",
    "slug": "orka",
    "logo": "/images/orka-logo.png",
    "description": "Basınçlı yıkama makineleri"
  }
]

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug)
}
