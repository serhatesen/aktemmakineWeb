import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import { brands } from '@/data/brands';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Ürünlerimiz - Endüstriyel Temizlik Makineleri',
  description: 'Endüstriyel temizlik makineleri, zemin temizleme makinesi, vakum ve süpürücüler. Viper, Nilfisk, Karcher markaları. Teklif alın.',
  keywords: ['endüstriyel temizlik makinesi', 'zemin temizleme makinesi', 'vakum makinesi', 'supurucu', 'viper', 'nilfisk', 'karcher'],
};

export default function ProductsPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-secondary text-white py-12">
        <div className="container-custom">
          <h1 className="text-4xl font-bold mb-4">Ürünlerimiz</h1>
          <p className="text-white/80 max-w-2xl">
            Endüstriyel temizlik makineleri, zemin temizleme ve yıkama sistemleri. 
            Profesyonel çözümler için doğru adres.
          </p>
        </div>
      </div>

      {/* Brands Filter */}
      <div className="container-custom py-8">
        <div className="flex flex-wrap gap-3">
          <Link
            href="/urun"
            className="px-4 py-2 bg-primary text-white rounded-full text-sm font-medium"
          >
            Tümü
          </Link>
          {brands.map((brand) => (
            <Link
              key={brand.id}
              href={`/marka/${brand.slug}`}
              className="px-4 py-2 bg-white text-gray-700 rounded-full text-sm font-medium hover:bg-primary hover:text-white transition"
            >
              {brand.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="container-custom pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/urun/${product.slug}`}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all group"
            >
              <div className="relative h-56 bg-gray-100">
                {product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <span className="text-sm px-4 text-center">Ürün Görseli</span>
                  </div>
                )}
                <div className="absolute top-3 right-3 bg-primary text-white text-xs px-3 py-1 rounded-full">
                  {product.brand.toUpperCase()}
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                  {product.shortDescription}
                </p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.usageAreas.slice(0, 3).map((area) => (
                    <span
                      key={area}
                      className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                    >
                      {area}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center text-primary font-medium text-sm group-hover:underline">
                  Detayları Görüntüle →
                </span>
              </div>
            </Link>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">Ürün bulunamadı.</p>
          </div>
        )}
      </div>
    </div>
  );
}
