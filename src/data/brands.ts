import { Brand } from '@/types';

export const brands: Brand[] = [
  {
    id: 'viper',
    name: 'Viper',
    slug: 'viper',
    logo: '/images/brands/viper.png',
    description: 'Profesyonel zemin temizleme ve yıkama makineleri',
  },
  {
    id: 'nilfisk',
    name: 'Nilfisk',
    slug: 'nilfisk',
    logo: '/images/brands/nilfisk.png',
    description: 'Endüstriyel temizlik ekipmanları ve vakum makineleri',
  },
  {
    id: 'karcher',
    name: 'Karcher',
    slug: 'karcher',
    logo: '/images/brands/karcher.png',
    description: 'Dünya lideri temizlik teknolojisi ve yüksek basınçlı yıkama sistemleri',
  },
  {
    id: 'rottest',
    name: 'Rottest',
    slug: 'rottest',
    logo: '/images/brands/rottest.png',
    description: 'Yüksek basınçlı yıkama sistemleri ve profesyonel ekipmanlar',
  },
  {
    id: 'smart',
    name: 'Smart',
    slug: 'smart',
    logo: '/images/brands/smart.png',
    description: 'Innovatif temizlik çözümleri ve endüstriyel ekipmanlar',
  },
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}
