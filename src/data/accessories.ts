import { Accessory } from '../types';

export const accessories: Accessory[] = [
  {
    id: 'ped-35cm-3m',
    name: '35 CM PED - 3M',
    slug: 'ped-35cm-3m',
    category: 'pad',
    brand: 'viper',
    description: '',
    images: [],
    compatibleProducts: [],
  },
  {
    id: 'ped-43cm-niagara',
    name: '43 CM PED - NİAGARA',
    slug: 'ped-43cm-niagara',
    category: 'pad',
    brand: 'viper',
    description: '',
    images: [],
    compatibleProducts: [],
  },
  {
    id: 'ped-51cm-niagara',
    name: '51 CM PED - NİAGARA',
    slug: 'ped-51cm-niagara',
    category: 'pad',
    brand: 'viper',
    description: '',
    images: [],
    compatibleProducts: [],
  },
  {
    id: 'kimyasal-otomat',
    name: 'OTOMAT KİMYASALI (10 LT)',
    slug: 'kimyasal-otomat',
    category: 'kimyasal',
    brand: 'viper',
    description: '',
    images: [],
    compatibleProducts: [],
  },
  {
    id: 'kimyasal-yag-sokucu',
    name: 'AĞIR KİR VE YAĞ SÖKÜCÜ (30 LT)',
    slug: 'kimyasal-yag-sokucu',
    category: 'kimyasal',
    brand: 'viper',
    description: '',
    images: [],
    compatibleProducts: [],
  },
  {
    id: 'aparat-cati-temizleme',
    name: 'ÇATI TEMİZLEME APARATI',
    slug: 'aparat-cati-temizleme',
    category: 'aparat',
    brand: 'viper',
    description: '',
    images: [],
    compatibleProducts: [],
  },
];

export function getAccessoryBySlug(slug: string): Accessory | undefined {
  return accessories.find((accessory) => accessory.slug === slug);
}

export function getAccessoriesByCategory(category: string): Accessory[] {
  return accessories.filter((accessory) => accessory.category === category);
}
