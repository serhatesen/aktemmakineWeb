import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { getProductBySlug, getRelatedProducts, products } from '@/data/products';
import { getBrandBySlug } from '@/data/brands';
import QuoteForm from '@/components/form/QuoteForm';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {};
  }

  const brand = getBrandBySlug(product.brand);

  return {
    title: `${product.name} Zemin Temizleme Makinesi | Aktem Makine`,
    description: `${product.name} ${product.shortDescription}. ${product.usageAreas.join(', ')} için uygun. Profesyonel temizlik çözümleri için Aktem Makine'den teklif alın.`,
    keywords: [
      product.name,
      product.brand,
      'zemin temizleme makinesi',
      'endüstriyel temizlik makinesi',
      'sanayi tipi temizlik makinesi',
      brand?.name || '',
    ],
    alternates: {
      canonical: `https://aktemmakine.com/urun/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | Aktem Makine`,
      description: product.shortDescription,
      images: product.images.length > 0 ? [product.images[0]] : [],
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const brand = getBrandBySlug(product.brand);
  const relatedProducts = getRelatedProducts(product.id);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    brand: {
      '@type': 'Brand',
      name: product.brand.charAt(0).toUpperCase() + product.brand.slice(1),
    },
    offers: {
      '@type': 'Offer',
      priceSpecified: false,
      availability: 'https://schema.org/InStock',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      
      <div className="bg-background min-h-screen">
        {/* Breadcrumb */}
        <div className="bg-white border-b">
          <div className="container-custom py-3">
            <nav className="text-sm text-gray-600">
              <Link href="/" className="hover:text-primary">Anasayfa</Link>
              <span className="mx-2">/</span>
              <Link href="/urun" className="hover:text-primary">Ürünler</Link>
              <span className="mx-2">/</span>
              <Link href={`/marka/${product.brand}`} className="hover:text-primary">
                {brand?.name || product.brand}
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">{product.name}</span>
            </nav>
          </div>
        </div>

        {/* Product Hero */}
        <div className="container-custom py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Gallery */}
            <div>
              <div className="relative h-96 bg-white rounded-xl shadow-md overflow-hidden mb-4">
                {product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    priority
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                    <span className="text-lg">Ürün Görseli</span>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-3 gap-4">
                {product.images.slice(1, 4).map((img, i) => (
                  <div key={i} className="relative h-24 bg-white rounded-lg shadow-sm overflow-hidden">
                    {img ? (
                      <Image
                        src={img}
                        alt={`${product.name} - Görsel ${i + 2}`}
                        fill
                        className="object-contain p-2"
                        sizes="(max-width: 768px) 33vw, 16vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-xs">
                        Görsel {i + 2}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Info */}
            <div>
              <div className="mb-4">
                <Link
                  href={`/marka/${product.brand}`}
                  className="text-sm text-primary font-medium hover:underline"
                >
                  {brand?.name || product.brand.toUpperCase()}
                </Link>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold mb-4">{product.name}</h1>
              
              <p className="text-lg text-gray-600 mb-6">{product.shortDescription}</p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="font-semibold mb-3">Öne Çıkan Özellikler</h3>
                <ul className="space-y-2">
                  {product.features.slice(0, 4).map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-700">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Usage Areas */}
              <div className="mb-8">
                <h3 className="font-semibold mb-3">Kullanım Alanları</h3>
                <div className="flex flex-wrap gap-2">
                  {product.usageAreas.map((area) => (
                    <Link
                      key={area}
                      href="/sektorler"
                      className="bg-gray-100 hover:bg-primary hover:text-white px-3 py-1 rounded-full text-sm transition"
                    >
                      {area}
                    </Link>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href={`/teklif-al?urun=${encodeURIComponent(product.name)}`}
                  className="flex-1 bg-primary hover:bg-blue-600 text-white text-center py-4 px-6 rounded-lg font-semibold transition"
                >
                  Teklif Al
                </Link>
                <a
                  href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '905016422022'}?text=${encodeURIComponent(`Merhaba, ${product.name} hakkında teklif almak istiyorum.`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-green-500 hover:bg-green-600 text-white text-center py-4 px-6 rounded-lg font-semibold transition"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Details */}
        <div className="bg-white py-12">
          <div className="container-custom">
            {/* Description */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Ürün Açıklaması</h2>
              <div className="prose max-w-none text-gray-700 leading-relaxed">
                <p>{product.description}</p>
              </div>
            </section>

            {/* All Features */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Tüm Özellikler</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {product.features.map((feature, i) => (
                  <div key={i} className="flex items-center gap-3 bg-gray-50 p-3 rounded-lg">
                    <span className="w-2 h-2 bg-accent rounded-full flex-shrink-0" />
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Specifications */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Teknik Özellikler</h2>
              <div className="bg-white rounded-xl shadow-md overflow-hidden border">
                <table className="w-full">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value], i) => (
                      <tr key={key} className={i % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                        <td className="py-4 px-6 font-semibold text-gray-800 w-1/2">{key}</td>
                        <td className="py-4 px-6 text-gray-700">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Usage Areas */}
            <section className="mb-12">
              <h2 className="text-2xl font-bold mb-6">Kullanım Alanları</h2>
              <p className="text-gray-700 mb-4">
                Bu ürün aşağıdaki alanlarda profesyonel temizlik çözümleri sunar:
              </p>
              <div className="flex flex-wrap gap-2">
                {product.usageAreas.map((area) => (
                  <span
                    key={area}
                    className="bg-accent/10 text-accent px-4 py-2 rounded-full font-medium"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </section>

            {/* Quote Form */}
            <section>
              <div className="max-w-xl mx-auto">
                <h2 className="text-2xl font-bold mb-6 text-center">Teklif Alın</h2>
                <QuoteForm productName={product.name} />
              </div>
            </section>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="container-custom py-12">
            <h2 className="text-2xl font-bold mb-6">Benzer Ürünler</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((related) => (
                <Link
                  key={related.id}
                  href={`/urun/${related.slug}`}
                  className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition group"
                >
                  <div className="h-40 bg-gray-100 relative">
                    {related.images[0] ? (
                      <Image
                        src={related.images[0]}
                        alt={related.name}
                        fill
                        className="object-contain p-2"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="text-gray-400 text-sm">Ürün Görseli</span>
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="font-semibold group-hover:text-primary transition-colors">
                      {related.name}
                    </h3>
                    <p className="text-sm text-gray-600 line-clamp-1">{related.shortDescription}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
