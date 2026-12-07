// Auto-generated from DB — do not edit directly

import type { Brand } from '@/types'

export const brands: Brand[] = [
  {
    "id": "nilfisk",
    "name": "Nilfisk",
    "slug": "nilfisk",
    "logo": "/images/brands/nilfisk.png",
    "description": "Endüstriyel temizlik ekipmanları ve vakum makineleri"
  },
  {
    "id": "rottest",
    "name": "Rottest",
    "slug": "rottest",
    "logo": "/images/brands/rottest.png",
    "description": "Yüksek basınçlı yıkama sistemleri ve profesyonel ekipmanlar"
  },
  {
    "id": "smart",
    "name": "Smart",
    "slug": "smart",
    "logo": "/images/brands/smart.png",
    "description": "İnovatif temizlik çözümleri ve endüstriyel ekipmanlar"
  },
  {
    "id": "karcher",
    "name": "Karcher",
    "slug": "karcher",
    "logo": "/images/brands/karcher.svg",
    "description": "Dünya lideri temizlik teknolojisi"
  },
  {
    "id": "orka",
    "name": "Orka",
    "slug": "orka",
    "logo": "/images/brands/orka.png",
    "description": "Zemin temizleme, süpürme ve endüstriyel vakum makineleri"
  },
  {
    "id": "nilfisk-viper",
    "name": "Nilfisk Viper",
    "slug": "nilfisk-viper",
    "logo": "/images/brands/viper.png",
    "description": "Profesyonel zemin temizleme ve yıkama makineleri"
  }
]

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug)
}
