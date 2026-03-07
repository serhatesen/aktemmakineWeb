'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types';
import WhatsAppIcon from '@/components/ui/WhatsAppIcon';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '905016422022';
const DEFAULT_USAGE_AREAS_LIMIT = 3;

interface ProductGridProps {
  products: Product[];
}

export default function ProductGrid({ products }: ProductGridProps) {
  const createWhatsAppLink = (productName: string) => {
    const message = `Ürün hakkında bilgi almak istiyorum: ${productName}`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  if (products.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-md p-12 text-center">
        <div className="text-gray-400 mb-4">
          <svg
            className="w-16 h-16 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-800 mb-2">
          Ürün Bulunamadı
        </h3>
        <p className="text-gray-600 mb-6">
          Seçtiğiniz kriterlere uygun ürün bulunmuyor. Farklı filtreler deneyebilirsiniz.
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Ürünler hakkında bilgi almak istiyorum')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors"
        >
          <WhatsAppIcon className="w-5 h-5" />
          WhatsApp ile İletişime Geç
        </a>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-4 flex items-center justify-between">
        <p className="text-gray-600">
          <span className="font-semibold text-primary">{products.length}</span> ürün bulundu
        </p>
        <a
          href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(`Toplam ${products.length} ürün hakkında bilgi almak istiyorum`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-sm"
        >
          <WhatsAppIcon className="w-4 h-4" />
          WhatsApp
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all group"
          >
            <Link href={`/urun/${product.slug}`}>
              <div className="relative h-56 bg-gray-100">
                {product.images && product.images[0] ? (
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                    sizes="(max-width: 768px) 50vw, 33vw"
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
            </Link>
            <div className="p-5">
              <Link href={`/urun/${product.slug}`}>
                <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                  {product.name}
                </h3>
              </Link>
              <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                {product.shortDescription}
              </p>
              <div className="flex flex-wrap gap-1 mb-4">
                {product.usageAreas && product.usageAreas.length > 0 && product.usageAreas.slice(0, DEFAULT_USAGE_AREAS_LIMIT).map((area) => (
                  <span
                    key={area}
                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                  >
                    {area}
                  </span>
                ))}
              </div>
              <a
                href={createWhatsAppLink(product.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 transition-colors text-sm"
              >
                <WhatsAppIcon className="w-4 h-4" />
                WhatsApp ile İletişim
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
