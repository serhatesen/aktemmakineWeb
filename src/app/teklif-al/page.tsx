import { Suspense } from 'react';
import { Metadata } from 'next';
import QuoteForm from '@/components/form/QuoteForm';

interface Props {
  searchParams: Promise<{ urun?: string }>;
}

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: 'Teklif Al - Aktem Makine',
    description: 'Endüstriyel temizlik makinesi için teklif alın. Uzman kadromuz en kısa sürede size dönüş yapacaktır.',
    keywords: ['teklif al', 'fiyat teklifi', 'endüstriyel temizlik makinesi'],
  };
}

export default async function QuotePage({ searchParams }: Props) {
  const params = await searchParams;
  const productName = params.urun ? decodeURIComponent(params.urun) : undefined;

  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Teklif Al</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            İhtiyacınıza en uygun temizlik makinesi için hemen teklif alın. 
            Uzman kadromuz en kısa sürede size dönüş yapacaktır.
          </p>
        </div>
      </div>

      {/* Form */}
      <section className="py-16">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto">
            <div className="bg-white rounded-xl shadow-lg p-8">
              {productName && (
                <div className="mb-6 p-4 bg-primary/5 rounded-lg">
                  <p className="text-sm text-gray-600">İlgilendiğiniz ürün:</p>
                  <p className="text-lg font-semibold text-primary">{productName}</p>
                </div>
              )}
              
              <Suspense fallback={<div>Yükleniyor...</div>}>
                <QuoteForm productName={productName} />
              </Suspense>
            </div>

            <div className="mt-8 text-center text-gray-600">
              <p>
                Sorularınız için:{' '}
                <a href="tel:+905016422022" className="text-primary font-medium">
                  0501 642 20 22
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
