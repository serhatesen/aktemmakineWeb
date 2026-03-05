# AKTEM MAKİNE WEB SİTESİ - DETAYLI İMPLEMENTASYON PLANI

**Tarih:** 2026-03-05  
**Versiyon:** 1.0  
**Kapsam:** 50+ ürünlük e-ticaret mantığında ürün katalog sitesi

---

## 1. PROJE YAPISI

### 1.1 Teknoloji Stack
- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS 3.4+
- **Form:** React Hook Form + Server Actions
- **Email:** Nodemailer
- **Validation:** Zod
- **Deployment:** Vercel
- **Language:** TypeScript

### 1.2 Klasör Yapısı
```
aktemmakine/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Ana sayfa
│   │   ├── globals.css         # Global stiller
│   │   ├── urun/
│   │   │   ├── page.tsx        # Ürün listesi
│   │   │   └── [slug]/
│   │   │       └── page.tsx    # Ürün detay
│   │   ├── marka/
│   │   │   └── [marka]/
│   │   │       └── page.tsx    # Marka sayfası
│   │   ├── temizlik-makinesi-kiralama/
│   │   │   └── page.tsx
│   │   ├── servis/
│   │   │   └── page.tsx
│   │   ├── sektorler/
│   │   │   └── page.tsx
│   │   ├── blog/
│   │   │   └── page.tsx
│   │   ├── iletisim/
│   │   │   └── page.tsx
│   │   ├── teklif-al/
│   │   │   └── page.tsx
│   │   ├── api/
│   │   │   └── teklif/
│   │   │       └── route.ts    # Teklif API
│   │   ├── sitemap.ts
│   │   └── robots.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── FloatingButtons.tsx
│   │   ├── product/
│   │   │   ├── ProductCard.tsx
│   │   │   ├── ProductGallery.tsx
│   │   │   ├── ProductSpecs.tsx
│   │   │   └── SimilarProducts.tsx
│   │   ├── form/
│   │   │   └── QuoteForm.tsx
│   │   ├── seo/
│   │   │   ├── LocalBusinessSchema.tsx
│   │   │   └── ProductSchema.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── Input.tsx
│   │       └── Modal.tsx
│   ├── lib/
│   │   ├── email.ts            # Nodemailer config
│   │   └── rate-limit.ts       # Rate limiting
│   ├── data/
│   │   ├── products.ts        # Ürün verileri
│   │   └── brands.ts          # Marka verileri
│   └── types/
│       └── index.ts           # TypeScript types
├── public/
│   └── images/
│       ├── products/           # Ürün görselleri
│       └── brands/             # Marka logoları
├── package.json
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── .env.local
```

### 1.3 Tailwind Config
```typescript
// tailwind.config.ts
export default {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#0B5ED7",
        secondary: "#2F3E46",
        accent: "#17A2B8",
        background: "#F5F7FA",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}
```

### 1.4 Root Layout
- Sticky header (logo + navigasyon)
- Ana içerik alanı
- Footer
- Floating WhatsApp + Teklif Al butonları
- LocalBusiness Schema
- Google Analytics (opsiyonel)

---

## 2. ROUTING

### 2.1 Sayfa Listesi
| Route | Component | Static/SSG |
|-------|-----------|-------------|
| `/` | HomePage | SSG |
| `/urun` | ProductListPage | SSG |
| `/urun/[slug]` | ProductDetailPage | SSG |
| `/marka/[marka]` | BrandPage | SSG |
| `/temizlik-makinesi-kiralama` | RentalPage | SSG |
| `/servis` | ServicePage | SSG |
| `/sektorler` | SectorsPage | SSG |
| `/blog` | BlogPage | SSG |
| `/iletisim` | ContactPage | SSG |
| `/teklif-al` | QuotePage | SSR |
| `/api/teklif` | TeklifAPI | API Route |

### 2.2 Dynamic Routes
- `[slug]` → Ürün detay (products data'dan generateStaticParams)
- `[marka]` → Marka sayfası (brands data'dan generateStaticParams)

---

## 3. COMPONENT YAPISI

### 3.1 Layout Components

#### Header.tsx
- Logo (AKTEM MAKİNE)
- Desktop navigasyon (Ürünler, Markalar, Kiralama, Servis, Sektörler, Blog, İletişim)
- Mobil hamburger menü
- Sticky pozisyon

#### Footer.tsx
- Logo + kısa açıklama
- Hızlı linkler
- İletişim bilgileri
- Çalışma saatleri
- Copyright

#### FloatingButtons.tsx
- WhatsApp butonu (sağ alt, sabit)
- Teklif Al butonu (WhatsApp'ın solunda)
- Z-index: 50

### 3.2 Product Components

#### ProductCard.tsx
- Ürün görseli (Next/Image)
- Marka + Ürün adı
- Kısa açıklama
- "Teklif Al" butonu
- Link to: /urun/[slug]

#### ProductGallery.tsx
- Ana görsel (buyuk)
- Thumbnail'lar (3-6 adet)
- Next/Image ile lazy load
- Lightbox özelliği (opsiyonel)

#### ProductSpecs.tsx
- Tablo formatında teknik özellikler
- Responsive tasarım

#### SimilarProducts.tsx
- Aynı markadan 4 ürün
- Veya aynı kategoriden 4 ürün

### 3.3 Form Components

#### QuoteForm.tsx
- Alanlar:
  - Ad Soyad (required)
  - Telefon (required)
  - E-posta (required)
  - Firma (optional)
  - Mesaj (optional)
  - Ürün adı (hidden, prop olarak gelir)
- Honeypot: `website` alanı (gizli)
- Turnstile widget
- Server Action veya API call

### 3.4 SEO Components

#### LocalBusinessSchema.tsx
- @type: LocalBusiness
- name, description, telephone, email
- address (ülke: TR)
- openingHours
- priceRange: "$$$"

#### ProductSchema.tsx
- @type: Product
- name, description, image
- brand
- offers: { priceSpecified: false }

---

## 4. ÜRÜN VERİ YAPISI

### 4.1 TypeScript Types
```typescript
// src/types/index.ts

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: BrandSlug;
  shortDescription: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  usageAreas: string[];
  images: string[];
  category?: string;
}

export type BrandSlug = 'viper' | 'nilfisk' | 'karcher' | 'rottest' | 'smart';

export interface Brand {
  id: BrandSlug;
  name: string;
  slug: BrandSlug;
  logo: string;
  description: string;
}
```

### 4.2 Products Data (Örnek - 5 ürün PoC)
```typescript
// src/data/products.ts
import { Product } from '@/types';

export const products: Product[] = [
  {
    id: "viper-as530r",
    slug: "viper-as530r",
    name: "Viper AS530R",
    brand: "viper",
    shortDescription: "Akülü iticili zemin temizleme makinesi",
    description: "Viper AS530R, geniş alanlar için tasarlanmış yüksek performanslı akülü zemin temizleme makinesidir. ...",
    features: [
      "Akülü güç kaynağı",
      "53 cm temizlik genişliği",
      "50 litre su tankı",
      "Sessiz çalışma",
    ],
    specifications: {
      "Temizlik Genişliği": "53 cm",
      "Tank Kapasitesi": "50 L",
      "Pil Ömrü": "4 saat",
      "Motor Gücü": "500W",
      "Ağırlık": "25 kg",
    },
    usageAreas: ["AVM", "Fabrika", "Depo", "Otel", "Hastane"],
    images: [
      "/images/products/viper-as530r-1.jpg",
      "/images/products/viper-as530r-2.jpg",
      "/images/products/viper-as530r-3.jpg",
    ],
  },
  // ... 4 ürün daha eklenecek
];

export const brands = [
  { id: "viper", name: "Viper", slug: "viper", logo: "/images/brands/viper.png", description: "Profesyonel zemin temizleme" },
  { id: "nilfisk", name: "Nilfisk", slug: "nilfisk", logo: "/images/brands/nilfisk.png", description: "Endüstriyel temizlik" },
  { id: "karcher", name: "Karcher", slug: "karcher", logo: "/images/brands/karcher.png", description: "Dünya lideri" },
  { id: "rottest", name: "Rottest", slug: "rottest", logo: "/images/brands/rottest.png", description: "Yüksek basınç" },
  { id: "smart", name: "Smart", slug: "smart", logo: "/images/brands/smart.png", description: "Innovatif çözümler" },
];
```

### 4.3 Kısıtlar (CRITICAL)
- ❌ `price` alanı ÜRÜN VERİSİNDE BİLE OLMAYACAK
- ❌ UI'da hiçbir yerde fiyat gösterilmeyecek
- ✅ Sadece "Teklif Al" butonu

---

## 5. FORM SİSTEMİ

### 5.1 QuoteForm Component
```tsx
// src/components/form/QuoteForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";

interface Props {
  productName?: string;
}

export default function QuoteForm({ productName }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data: any) => {
    const res = await fetch("/api/teklif", {
      method: "POST",
      body: JSON.stringify({ ...data, urun: productName }),
    });
    if (res.ok) setSubmitted(true);
  };

  if (submitted) return <SuccessMessage />;

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Honeypot - gizli alan */}
      <input type="text" {...register("website")} className="hidden" tabIndex={-1} />
      
      {/* Form alanları */}
      <input {...register("adSoyad", { required: true })} placeholder="Ad Soyad *" />
      <input {...register("telefon", { required: true })} placeholder="Telefon *" />
      <input {...register("email", { required: true })} placeholder="E-posta *" />
      <input {...register("firma")} placeholder="Firma" />
      <textarea {...register("mesaj")} placeholder="Mesajınız" />
      
      {/* Turnstile */}
      <div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}></div>
      
      <button type="submit" disabled={isSubmitting}>Teklif İste</button>
    </form>
  );
}
```

### 5.2 API Route
```typescript
// src/app/api/teklif/route.ts
import { NextResponse } from "next/server";
import { sendTeklifEmail } from "@/lib/email";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { urun, adSoyad, telefon, email, firma, mesaj, website } = body;

    // Honeypot kontrolü
    if (website) {
      return NextResponse.json({ error: "Spam" }, { status: 400 });
    }

    // Validation
    if (!urun || !adSoyad || !telefon || !email) {
      return NextResponse.json({ error: "Zorunlu alanlar" }, { status: 400 });
    }

    await sendTeklifEmail({ urun, adSoyad, telefon, email, firma, mesaj });

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Sunucu hatası" }, { status: 500 });
  }
}
```

### 5.3 Email Service
```typescript
// src/lib/email.ts
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT),
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export async function sendTeklifEmail(data: {
  urun: string;
  adSoyad: string;
  telefon: string;
  email: string;
  firma?: string;
  mesaj?: string;
}) {
  return transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: "satis@aktemmakine.com",
    subject: `WEB SİTESİ TEKLİF TALEBİ – ${data.urun}`,
    text: `
Ürün: ${data.urun}
Ad Soyad: ${data.adSoyad}
Telefon: ${data.telefon}
E-posta: ${data.email}
Firma: ${data.firma || "-"}
Mesaj: ${data.mesaj || "-"}
    `.trim(),
  });
}
```

### 5.4 Rate Limiting
- Upstash Redis ile IP bazlı rate limit
- 10 istek/dakika

---

## 6. SEO

### 6.1 Metadata API
```typescript
// src/app/urun/[slug]/page.tsx
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = products.find(p => p.slug === params.slug);
  
  return {
    title: `${product.name} Zemin Temizleme Makinesi | Aktem Makine`,
    description: `${product.name} ${product.shortDescription}. ${product.usageAreas.join(", ")} için uygun. Profesyonel temizlik çözümleri için teklif alın.`,
    alternates: {
      canonical: `https://aktemmakine.com/urun/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} | Aktem Makine`,
      description: product.shortDescription,
      images: [product.images[0]],
    },
  };
}
```

### 6.2 Sitemap
```typescript
// src/app/sitemap.ts
import { MetadataRoute from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aktemmakine.com";
  
  return [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/urun`, lastModified: new Date() },
    ...products.map(p => ({
      url: `${baseUrl}/urun/${p.slug}`,
      lastModified: new Date(),
    })),
    ...brands.map(b => ({
      url: `${baseUrl}/marka/${b.slug}`,
      lastModified: new Date(),
    })),
  ];
}
```

### 6.3 Robots.txt
```typescript
// src/app/robots.ts
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://aktemmakine.com/sitemap.xml",
  };
}
```

### 6.4 Schema Markup
- **Product Schema:** @type: Product, name, description, image, offers.priceSpecified: false
- **LocalBusiness Schema:** @type: LocalBusiness, name, telephone, email, address, openingHours

---

## 7. DEPLOY PLANI

### 7.1 Vercel Deploy
```bash
# 1. Vercel CLI kurulumu
npm i -g vercel

# 2. Login
vercel login

# 3. Deploy
vercel

# 4. Production deploy
vercel --prod
```

### 7.2 Environment Variables (.env.local)
```env
# Email (SMTP)
EMAIL_HOST=smtp.yourprovider.com
EMAIL_PORT=465
EMAIL_USER=satis@aktemmakine.com
EMAIL_PASS=your-smtp-password

# WhatsApp
NEXT_PUBLIC_WHATSAPP_NUMBER=905016422022

# Cloudflare Turnstile
NEXT_PUBLIC_TURNSTILE_SITE_KEY=your-site-key
TURNSTILE_SECRET_KEY=your-secret-key

# Rate Limiting (Upstash Redis)
UPSTASH_REDIS_REST_URL=your-redis-url
UPSTASH_REDIS_REST_TOKEN=your-redis-token
```

### 7.3 Domain Yönlendirme
1. Vercel dashboard → Settings → Domains
2. aktemmakine.com ekle
3. DNS ayarlarını güncelle (Vercel nameservers veya CNAME)
4. SSL otomatik (Let's Encrypt)

### 7.4 Post-Deploy Kontrol
- [ ] sitemap.xml çalışıyor mu?
- [ ] robots.txt çalışıyor mu?
- [ ] Ürün sayfaları indekslenmiş mi?
- [ ] Form gönderimi çalışıyor mu?
- [ ] WhatsApp butonu çalışıyor mu?

---

## POÇ SIRASI (5 ÜRÜN)

Başlangıçta sadece 5 ürün ile PoC yapılacak:

1. **Viper AS530R** - Akülü iticili zemin temizleme
2. **Viper AS710** - Binicili zemin temizleme
3. **Nilfisk LSU 375** - Endüstriyel vakum
4. **Karcher MC 5M** - Yüksek basınçlı yıkama
5. **Rottest ST 200 PS** - Tetikli yıkama

Tüm ürün listesi (50+) sonradan eklenecek.

---

## KISITLAR (CRITICAL - ASLA İHLAL EDİLMEYECEK)

❌ **YASAK:**
- Fiyat gösterimi (TL, ₺, "Satış fiyatı", "Kampanya")
- `price` alanı veri yapısında bile YOK
- "Sepete ekle" yok, sadece "Teklif Al"

✅ **İZİNLİ:**
- "Teklif Al" butonu
- WhatsApp butonu
- Arama butonu
- Kiralama bilgisi (fiyatsız)

---

## TAKVİM TAHMİNİ

| Task | Tahmini Süre |
|------|--------------|
| 1. Proje yapısı | 30 dk |
| 2. Routing + Pages | 1 saat |
| 3. Components | 1 saat |
| 4. Form sistemi | 30 dk |
| 5. SEO | 30 dk |
| 6. Deploy | 30 dk |
| **Toplam** | **~4 saat** |

---

**Planı onaylarsanız implementasyona başlayabiliriz.**
