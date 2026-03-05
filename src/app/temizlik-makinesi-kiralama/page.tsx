import { Metadata } from 'next';
import Link from 'next/link';
import { Check, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Zemin Temizleme Makinesi Kiralama | Aktem Makine',
  description: 'Endüstriyel zemin temizleme makineleri günlük, haftalık ve aylık kiralama seçenekleri ile Aktem Makine\'de. Uygun fiyatlı kiralama hizmeti.',
  keywords: ['temizlik makinesi kiralama', 'zemin temizleme makinesi kiralama', 'endüstriyel temizlik makinesi kiralama', 'kiralama hizmeti'],
};

const rentalBenefits = [
  'Düşük başlangıç maliyeti',
  'Bakım ve servis included',
  'İhtiyaca göre değişebilir',
  'Test imkanı',
];

const rentalTypes = [
  { title: 'Günlük Kiralama', description: 'Kısa süreli projeler için ideal', icon: '📅' },
  { title: 'Haftalık Kiralama', description: 'Orta vadeli işler için uygun', icon: '📆' },
  { title: 'Aylık Kiralama', description: 'Uzun süreli kullanım için ekonomik', icon: '🗓️' },
];

export default function RentalPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-accent text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Zemin Temizleme Makinesi Kiralama
          </h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Endüstriyel temizlik makinelerini kiralayın. 
            Esnek seçenekler, uygun fiyatlar, profesyonel destek.
          </p>
        </div>
      </div>

      {/* Benefits */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Kiralama Avantajları</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {rentalBenefits.map((benefit, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Check className="w-4 h-4 text-green-600" />
                </div>
                <p className="text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rental Types */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Kiralama Seçenekleri</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rentalTypes.map((type, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-md text-center">
                <div className="text-4xl mb-4">{type.icon}</div>
                <h3 className="text-xl font-bold mb-2">{type.title}</h3>
                <p className="text-gray-600">{type.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-secondary text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Kiralama İçin Teklif Alın</h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            İhtiyacınıza en uygun kiralama paketi için hemen iletişime geçin.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/teklif-al"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-blue-600 px-8 py-4 rounded-lg font-semibold transition"
            >
              Teklif Al
              <ArrowRight size={20} />
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '905016422022'}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 px-8 py-4 rounded-lg font-semibold transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
