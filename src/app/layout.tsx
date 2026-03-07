import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingButtons from '@/components/layout/FloatingButtons';

export const metadata: Metadata = {
  metadataBase: new URL('https://aktemmakine.com'),
  title: {
    default: 'Aktem Makine - Endüstriyel Temizlik Makineleri',
    template: '%s | Aktem Makine',
  },
  description: 'Endüstriyel temizlik makineleri, zemin temizleme makinesi, zemin yıkama makinesi ve profesyonel temizlik ekipmanları için Aktem Makine\'den teklif alın.',
  keywords: ['zemin temizleme makinesi', 'endüstriyel temizlik makinesi', 'zemin yıkama makinesi', 'sanayi tipi temizlik makinesi', 'temizlik makinesi kiralama', 'zemin temizleme makinesi kiralama'],
  authors: [{ name: 'Aktem Makine' }],
  publisher: 'Aktem Makine',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'tr_TR',
    url: 'https://aktemmakine.com',
    siteName: 'Aktem Makine',
    title: 'Aktem Makine - Endüstriyel Temizlik Makineleri',
    description: 'Endüstriyel temizlik makineleri, zemin temizleme makinesi ve profesyonel temizlik ekipmanları için Aktem Makine\'den teklif alın.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Aktem Makine - Endüstriyel Temizlik Makineleri',
    description: 'Endüstriyel temizlik makineleri ve profesyonel temizlik ekipmanları için teklif alın.',
  },
  alternates: {
    canonical: 'https://aktemmakine.com',
  },
};

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Aktem Makine',
  description: 'Endüstriyel temizlik makineleri satış ve servis',
  telephone: '+905016422022',
  email: 'satis@aktemmakine.com',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'TR',
    addressRegion: 'Kocaeli',
    addressLocality: 'Gebze',
  },
  openingHours: ['Mo-Fr 08:00-18:00', 'Sa 08:00-14:00'],
  priceRange: '$$$',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      </head>
      <body className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
