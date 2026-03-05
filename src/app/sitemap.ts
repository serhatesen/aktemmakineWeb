import { MetadataRoute } from 'next';
import { products } from '@/data/products';
import { brands } from '@/data/brands';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://aktemmakine.com';

  const staticPages = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 1 },
    { url: `${baseUrl}/urun`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9 },
    { url: `${baseUrl}/temizlik-makinesi-kiralama`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/servis`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/sektorler`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.7 },
    { url: `${baseUrl}/blog`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.6 },
    { url: `${baseUrl}/iletisim`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.8 },
    { url: `${baseUrl}/teklif-al`, lastModified: new Date(), changeFrequency: 'monthly' as const, priority: 0.9 },
  ];

  const productPages = products.map((product) => ({
    url: `${baseUrl}/urun/${product.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const brandPages = brands.map((brand) => ({
    url: `${baseUrl}/marka/${brand.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...productPages, ...brandPages];
}
