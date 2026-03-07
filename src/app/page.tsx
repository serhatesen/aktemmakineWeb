import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Sparkles, Truck, Wrench } from 'lucide-react';
import { products } from '@/data/products';
import { brands } from '@/data/brands';
import { getFeaturedProducts } from '@/data/products';

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-secondary to-primary text-white py-20 lg:py-28">
        <div className="absolute inset-0 bg-black/20" />
        <div className="container-custom relative">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Endüstriyel Temizlik Makineleri
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Profesyonel zemin temizleme, yıkama ve vakum çözümleri. 
              En iyi markalarla işinizi kolaylaştırıyoruz.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                href="/urun"
                className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
              >
                Ürünleri İncele
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/temizlik-makinesi-kiralama"
                className="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-600 transition"
              >
                Kiralama Hizmeti
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Profesyonel Ekipman</h3>
              <p className="text-gray-600">
                Viper, Nilfisk, Karcher gibi dünya markalarının orijinal ürünleri
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-2">Teknik Servis</h3>
              <p className="text-gray-600">
                Profesyonel teknik destek, bakım ve yedek parça hizmeti
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="text-xl font-bold mb-2">Kiralama</h3>
              <p className="text-gray-600">
                Esnek kiralama seçenekleri ile ihtiyacınıza uygun çözümler
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Öne Çıkan Ürünler</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              En popüler ve en çok tercih edilen endüstriyel temizlik makineleri
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/urun/${product.slug}`}
                className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-48 bg-gray-100">
                  {product.images[0] ? (
                    <Image
                      src={product.images[0]}
                      alt={product.name}
                      fill
                      className="object-contain p-4"
                      sizes="(max-width: 768px) 50vw, 20vw"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                      <span className="text-sm">Ürün Görseli</span>
                    </div>
                  )}
                  <div className="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded">
                    {product.brand.toUpperCase()}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm line-clamp-2">
                    {product.shortDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              href="/urun"
              className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
            >
              Tüm ürünleri görüntüle
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Brands */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Markalarımız</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Dünya lideri temizlik makinesi markalarının Türkiye distribütörü
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {brands.map((brand) => (
              <Link
                key={brand.id}
                href={`/marka/${brand.slug}`}
                className="bg-gray-50 rounded-xl p-6 hover:bg-primary/5 transition group"
              >
                <div className="h-16 flex items-center justify-center mb-3">
                  <span className="text-2xl font-bold text-gray-400 group-hover:text-primary transition-colors">
                    {brand.name}
                  </span>
                </div>
                <p className="text-center text-sm text-gray-600">{brand.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Hemen Teklif Alın
          </h2>
          <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
            İhtiyacınıza en uygun temizlik makinesi için uzman kadromuzdan 
            detaylı bilgi ve teklif alın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/teklif-al"
              className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Teklif Al
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '905016422022'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
