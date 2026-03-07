import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { brands, getBrandBySlug } from '@/data/brands';
import { getProductsByBrand } from '@/data/products';

interface Props {
  params: Promise<{ marka: string }>;
}

export async function generateStaticParams() {
  return brands.map((brand) => ({
    marka: brand.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { marka } = await params;
  const brand = getBrandBySlug(marka);

  if (!brand) {
    return {};
  }

  return {
    title: `${brand.name} Temizlik Makineleri | Aktem Makine`,
    description: `${brand.name} endüstriyel temizlik makineleri, zemin yıkama makineleri ve profesyonel temizlik ekipmanları için Aktem Makine'den teklif alın.`,
    keywords: [brand.name, 'temizlik makinesi', 'endüstriyel temizlik', 'zemin temizleme'],
    alternates: {
      canonical: `https://aktemmakine.com/marka/${brand.slug}`,
    },
  };
}

export default async function BrandPage({ params }: Props) {
  const { marka } = await params;
  const brand = getBrandBySlug(marka);

  if (!brand) {
    notFound();
  }

  const brandProducts = getProductsByBrand(marka);

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{brand.name}</h1>
          <p className="text-xl text-white/90 max-w-2xl">{brand.description}</p>
        </div>
      </div>

      {/* Products */}
      <div className="container-custom py-12">
        <div className="mb-8">
          <h2 className="text-2xl font-bold">
            {brand.name} Ürünleri ({brandProducts.length})
          </h2>
        </div>

          {brandProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {brandProducts.map((product) => (
              <Link
                key={product.id}
                href={`/urun/${product.slug}`}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group"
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
                    {product.category}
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
        ) : (
          <div className="text-center py-16 bg-white rounded-xl">
            <p className="text-gray-500 text-lg">Bu marka için henüz ürün bulunmuyor.</p>
            <Link href="/urun" className="text-primary font-medium hover:underline mt-4 inline-block">
              Tüm ürünleri görüntüle
            </Link>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="bg-white py-12">
        <div className="container-custom text-center">
          <h2 className="text-2xl font-bold mb-4">
            {brand.name} Ürünleri Hakkında Bilgi Alın
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            {brand.name} markalı ürünler hakkında detaylı bilgi ve teklif almak için formu doldurun.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/teklif-al?urun=${encodeURIComponent(brand.name)}`}
              className="bg-primary hover:bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold transition"
            >
              Teklif Al
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '905016422022'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
