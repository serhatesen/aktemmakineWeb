import { Brand } from '@/types';

export const brands: Brand[] = [
  {
    id: 'viper',
    name: 'Viper',
    slug: 'viper',
    description: 'Profesyonel zemin temizleme ve yıkama makineleri',
  },
  {
    id: 'nilfisk',
    name: 'Nilfisk',
    slug: 'nilfisk',
    description: 'Endüstriyel temizlik ekipmanları ve vakum makineleri',
  },
  {
    id: 'karcher',
    name: 'Karcher',
    slug: 'karcher',
    description: 'Dünya lideri temizlik teknolojisi ve yüksek basınçlı yıkama sistemleri',
  },
  {
    id: 'rottest',
    name: 'Rottest',
    slug: 'rottest',
    description: 'Yüksek basınçlı yıkama sistemleri ve profesyonel ekipmanlar',
  },
  {
    id: 'smart',
    name: 'Smart',
    slug: 'smart',
    description: 'Innovatif temizlik çözümleri ve endüstriyel ekipmanlar',
  },
  {
    id: 'orka',
    name: 'Orka',
    slug: 'orka',
    description: 'Flexi itmeli zemin temizleme makinesi - sarı tasarım',
  },
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}
