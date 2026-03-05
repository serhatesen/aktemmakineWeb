import { Metadata } from 'next';
import Link from 'next/link';
import { Wrench, Package, Clock, ArrowRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Teknik Servis - Bakım ve Yedek Parça | Aktem Makine',
  description: 'Endüstriyel temizlik makinesi teknik servis, bakım ve yedek parça hizmetleri. Profesyonel destek için Aktem Makine.',
  keywords: ['temizlik makinesi servis', 'bakım', 'yedek parça', 'endüstriyel makine bakım'],
};

const services = [
  {
    icon: Wrench,
    title: 'Teknik Servis',
    description: 'Uzman kadromuz ile tüm marka ve model temizlik makinelerinin periyodik bakım ve arıza tamir hizmetleri.',
  },
  {
    icon: Package,
    title: 'Yedek Parça',
    description: 'Orijinal yedek parça temini. Tüm markalar için orijinal ve alternatif yedek parça seçenekleri.',
  },
  {
    icon: Clock,
    title: 'Hızlı Müdahale',
    description: 'Acil arıza durumlarında hızlı yerinde müdahale. Müşteri memnuniyeti odaklı hizmet anlayışı.',
  },
];

const process = [
  { step: 1, title: 'İletişim', description: 'Bize ulaşarak talebinizi iletin' },
  { step: 2, title: 'Değerlendirme', description: 'Uzman ekibimiz durumu analiz eder' },
  { step: 3, title: 'Teklif', description: 'Servis ve maliyet teklifi hazırlanır' },
  { step: 4, title: 'Uygulama', description: 'Profesyonel ekip ile bakım/tamir yapılır' },
];

export default function ServicePage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-secondary text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Teknik Servis</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Endüstriyel temizlik makineleriniz için profesyonel bakım, 
            tamir ve yedek parça hizmetleri.
          </p>
        </div>
      </div>

      {/* Services */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="text-center p-8 rounded-xl bg-gray-50 hover:bg-primary/5 transition">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-16 bg-background">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-center mb-12">Servis Süreci</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {item.step}
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-accent text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Servis Talebi Oluşturun</h2>
          <p className="text-xl text-white/90 mb-8">
            Makineniz için bakım veya tamir talebinizi iletin.
          </p>
          <Link
            href="/teklif-al"
            className="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition"
          >
            Servis Talebi
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
}
