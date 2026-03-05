import { Metadata } from 'next';
import Link from 'next/link';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export const metadata: Metadata = {
  title: 'İletişim - Aktem Makine',
  description: 'Aktem Makine iletişim bilgileri. Telefon, e-posta ve adres bilgileri. Endüstriyel temizlik makineleri için teklif alın.',
  keywords: ['iletişim', 'adres', 'telefon', 'e-posta', 'aktem makine'],
};

export default function ContactPage() {
  return (
    <div className="bg-background min-h-screen">
      {/* Header */}
      <div className="bg-secondary text-white py-16">
        <div className="container-custom">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">İletişim</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Bizimle iletişime geçin. Sizin için en uygun çözümü birlikte bulalım.
          </p>
        </div>
      </div>

      {/* Contact Info */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Telefon</h3>
              <a href="tel:+905016422022" className="text-gray-600 hover:text-primary">
                +90 501 642 20 22
              </a>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold mb-2">E-posta</h3>
              <a href="mailto:satis@aktemmakine.com" className="text-gray-600 hover:text-primary">
                satis@aktemmakine.com
              </a>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Adres</h3>
              <p className="text-gray-600">Gebze, Kocaeli, Türkiye</p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-bold mb-2">Çalışma Saatleri</h3>
              <p className="text-gray-600">Pazartesi - Cumartesi<br />08:00 - 18:00</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-background">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Hemen İletişime Geçin</h2>
          <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
            İhtiyacınız olan temizlik makinesi için hemen teklif alın.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/teklif-al"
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
      </section>
    </div>
  );
}
