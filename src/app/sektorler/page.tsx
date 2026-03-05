import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Sektörler - Endüstriyel Temizlik Çözümleri | Aktem Makine',
  description: 'AVM, fabrika, otel, hastane, depo ve daha birçok sektöre özel endüstriyel temizlik makinesi çözümleri.',
  keywords: ['AVM temizlik', 'fabrika temizlik', 'otel temizlik', 'hastane temizlik', 'depo temizlik', 'sektörel temizlik'],
};

const sectors = [
  {
    name: 'AVM',
    description: 'Alışveriş merkezleri için zemin temizleme ve yıkama sistemleri. Büyük alanlarda verimli temizlik.',
    products: ['Binicili süpürücüler', 'Otomatik zemin temizleme', 'Yüksek vakum'],
  },
  {
    name: 'Fabrika',
    description: 'Üretim tesisleri için endüstriyel temizlik ekipmanları. Ağır kir ve yağ temizliği için özel çözümler.',
    products: ['Yüksek basınçlı yıkama', 'Endüstriyel vakum', 'Zemin yıkama'],
  },
  {
    name: 'Otel',
    description: 'Otel ve konaklama tesisleri için profesyonel temizlik makineleri. Sessiz ve etkili temizlik.',
    products: ['Halı yıkama', 'Zemin temizleme', 'Döşeme temizliği'],
  },
  {
    name: 'Hastane',
    description: 'Sağlık kuruluşları için hijyenik temizlik ekipmanları. Dezenfekte özellikli sistemler.',
    products: ['Yüzey temizleme', 'Zemin yıkama', 'Özel filtrasyon'],
  },
  {
    name: 'Depo',
    description: 'Lojistik depolar için hızlı ve etkili temizlik çözümleri. Geniş alanlar için ideal.',
    products: ['Manuel süpürücüler', 'Otomatik süpürücüler', 'Endüstriyel vakum'],
  },
  {
    name: 'Otopark',
    description: 'Kapalı otoparklar için toz ve kir temizleme sistemleri. Egzoz gazı temizliği için özel vakum.',
    products: ['Endüstriyel vakum', 'Yıkama sistemleri', 'Süpürücüler'],
  },
];

export default function SectorsPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-secondary text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Sektörel Çözümler</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Her sektöre özel endüstriyel temizlik makinesi çözümleri. 
            İhtiyacınıza uygun ekipmanları keşfedin.
          </p>
        </div>
      </div>

      {/* Sectors Grid */}
      <section className="py-16">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {sectors.map((sector, index) => (
              <div key={index} className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition">
                <h3 className="text-2xl font-bold mb-3">{sector.name}</h3>
                <p className="text-gray-600 mb-4">{sector.description}</p>
                <div className="mb-4">
                  <p className="text-sm font-semibold text-gray-700 mb-2">Önerilen Ürünler:</p>
                  <ul className="space-y-1">
                    {sector.products.map((product, i) => (
                      <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {product}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href="/urun"
                  className="inline-flex items-center gap-2 text-primary font-medium hover:underline"
                >
                  Ürünleri Görüntüle <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Sektörünüze Özel Çözüm</h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            İşletmeniz için en uygun temizlik makinesi çözümü için uzmanlarımızla görüşün.
          </p>
          <Link
            href="/teklif-al"
            className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Teklif Al
          </Link>
        </div>
      </section>
    </div>
  );
}
