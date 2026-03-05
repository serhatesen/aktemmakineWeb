'use client';

import { MessageCircle, FileText, Phone } from 'lucide-react';
import Link from 'next/link';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '905016422022';

interface FloatingButtonsProps {
  productName?: string;
}

export default function FloatingButtons({ productName }: FloatingButtonsProps) {
  const defaultMessage = productName
    ? `Merhaba, Aktem Makine web sitesinden yazıyorum. ${productName} hakkında teklif almak istiyorum.`
    : 'Merhaba, Aktem Makine web sitesinden yazıyorum. Size ulaşmak istiyorum.';

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      {/* Phone */}
      <a
        href="tel:+905016422022"
        className="bg-secondary text-white p-3 rounded-full shadow-lg hover:bg-primary transition flex items-center justify-center"
        aria-label="Ara"
        title="Ara"
      >
        <Phone size={20} />
      </a>

      {/* WhatsApp */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition"
        aria-label="WhatsApp ile iletişim"
        title="WhatsApp"
      >
        <MessageCircle size={24} />
      </a>

      {/* Teklif Al */}
      <Link
        href={productName ? `/teklif-al?urun=${encodeURIComponent(productName)}` : '/teklif-al'}
        className="bg-primary text-white px-4 py-3 rounded-full shadow-lg hover:bg-blue-700 transition flex items-center gap-2"
        aria-label="Teklif al"
      >
        <FileText size={20} />
        <span className="font-semibold text-sm">Teklif Al</span>
      </Link>
    </div>
  );
}
