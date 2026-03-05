# AKTEM MAKİNE WEB SİTESİ İMPLEMENTASYON PLANI

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Endüstriyel temizlik makineleri için modern, SEO optimize, mobil uyumlu ürün katalog sitesi oluşturmak. E-ticaret mantığında fiyat gösterilmeden "Teklif Al" formu ile teklif toplama.

**Architecture:** Next.js 14 App Router ile modern, performanslı ve SEO dostu bir web sitesi. Tailwind CSS ile responsive tasarım. Server Actions ile form işlemleri. Nodemailer ile email gönderimi.

**Tech Stack:** Next.js 14, Tailwind CSS, React Hook Form, Nodemailer, Cloudflare Turnstile, TypeScript

---

## Ön Koşullar

1. Node.js 18+ yüklü olmalı
2. Vercel hesabı oluşturulmalı (deployment için)
3. Cloudflare Turnstile site key alınmalı

---

## Task 1: Next.js Projesi Oluşturma

**Files:**
- Create: `package.json`
- Create: `next.config.js`
- Create: `tailwind.config.ts`
- Create: `tsconfig.json`
- Create: `.env.local`

**Step 1: package.json oluştur**

```json
{
  "name": "aktemmakine",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "14.2.5",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.52.1",
    "nodemailer": "^6.9.14",
    "@hookform/resolvers": "^3.9.0",
    "zod": "^3.23.8",
    "lucide-react": "^0.416.0"
  },
  "devDependencies": {
    "typescript": "^5.5.3",
    "@types/node": "^20.14.12",
    "@types/react": "^18.3.3",
    "@types/react-dom": "^18.3.0",
    "@types/nodemailer": "^6.4.15",
    "tailwindcss": "^3.4.7",
    "postcss": "^8.4.39",
    "autoprefixer": "^10.4.19",
    "eslint": "^8.57.0",
    "eslint-config-next": "14.2.5"
  }
}
```

**Step 2: next.config.js oluştur**

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig
```

**Step 3: tailwind.config.ts oluştur**

```typescript
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0B5ED7",
        secondary: "#2F3E46",
        accent: "#17A2B8",
        background: "#F5F7FA",
      },
    },
  },
  plugins: [],
};
export default config;
```

**Step 4: tsconfig.json oluştur**

```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./src/*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**Step 5: .env.local oluştur**

```env
EMAIL_USER=satis@aktemmakine.com
EMAIL_PASS=your-email-password
WHATSAPP_NUMBER=905016422022
TURNSTILE_SITE_KEY=your-turnstile-site-key
TURNSTILE_SECRET_KEY=your-turnstile-secret-key
```

**Step 6: Install dependencies**

```bash
npm install
```

**Step 7: Commit**

```bash
git add .
git commit -m "feat: initialize Next.js project with Tailwind CSS"
```

---

## Task 2: Proje Yapısı ve Temel Sayfalar

**Files:**
- Create: `src/app/layout.tsx`
- Create: `src/app/page.tsx`
- Create: `src/app/globals.css`
- Create: `src/components/Header.tsx`
- Create: `src/components/Footer.tsx`
- Create: `src/components/FloatingButtons.tsx`

**Step 1: src/app/globals.css oluştur**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --primary: #0B5ED7;
  --secondary: #2F3E46;
  --accent: #17A2B8;
  --background: #F5F7FA;
}

body {
  background-color: var(--background);
  color: var(--secondary);
}

@layer utilities {
  .text-primary { color: var(--primary); }
  .bg-primary { background-color: var(--primary); }
  .bg-secondary { background-color: var(--secondary); }
  .bg-accent { background-color: var(--accent); }
}
```

**Step 2: src/app/layout.tsx oluştur**

```tsx
import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";

export const metadata: Metadata = {
  title: "Aktem Makine - Endüstriyel Temizlik Makineleri",
  description: "Endüstriyel temizlik makineleri, zemin temizleme makinesi, zemin yıkama makinesi ve profesyonel temizlik ekipmanları için Aktem Makine'den teklif alın.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingButtons />
      </body>
    </html>
  );
}
```

**Step 3: src/components/Header.tsx oluştur**

```tsx
import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-secondary text-white sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold">
            AKTEM MAKİNE
          </Link>
          <nav className="hidden md:flex space-x-6">
            <Link href="/urun" className="hover:text-accent">Ürünler</Link>
            <Link href="/marka/viper" className="hover:text-accent">Viper</Link>
            <Link href="/marka/nilfisk" className="hover:text-accent">Nilfisk</Link>
            <Link href="/marka/karcher" className="hover:text-accent">Karcher</Link>
            <Link href="/temizlik-makinesi-kiralama" className="hover:text-accent">Kiralama</Link>
            <Link href="/servis" className="hover:text-accent">Servis</Link>
            <Link href="/sektorler" className="hover:text-accent">Sektörler</Link>
            <Link href="/blog" className="hover:text-accent">Blog</Link>
            <Link href="/iletisim" className="hover:text-accent">İletişim</Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
```

**Step 4: src/components/Footer.tsx oluştur**

```tsx
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-secondary text-white py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">AKTEM MAKİNE</h3>
            <p className="text-sm">Endüstriyel temizlik makineleri sektöründe lider firma.</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Hızlı Linkler</h4>
            <ul className="space-y-2">
              <li><Link href="/urun">Ürünler</Link></li>
              <li><Link href="/marka/viper">Viper</Link></li>
              <li><Link href="/temizlik-makinesi-kiralama">Kiralama</Link></li>
              <li><Link href="/servis">Servis</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">İletişim</h4>
            <p>Tel: +90 501 642 20 22</p>
            <p>Email: satis@aktemmakine.com</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">Çalışma Saatleri</h4>
            <p>Pazartesi - Cumartesi: 08:00 - 18:00</p>
          </div>
        </div>
        <div className="mt-8 pt-4 border-t text-center text-sm">
          © 2026 Aktem Makine. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
}
```

**Step 5: src/components/FloatingButtons.tsx oluştur**

```tsx
"use client";

import { MessageCircle, FileText } from "lucide-react";

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "905016422022";

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
      <a
        href={`https://wa.me/${WHATSAPP_NUMBER}`}
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
      <Link
        href="/teklif-al"
        className="bg-primary text-white px-4 py-3 rounded-full shadow-lg hover:bg-blue-700 transition flex items-center gap-2"
      >
        <FileText size={20} />
        <span className="font-semibold">Teklif Al</span>
      </Link>
    </div>
  );
}

import Link from "next/link";
```

**Step 6: src/app/page.tsx oluştur**

```tsx
import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Endüstriyel Temizlik Makineleri
          </h1>
          <p className="text-xl mb-8">
            Profesyonel zemin temizleme ve yıkama çözümleri için teklif alın.
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/urun"
              className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Ürünleri İncele
            </Link>
            <Link
              href="/temizlik-makinesi-kiralama"
              className="bg-secondary text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition"
            >
              Kiralama
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Ürün Kategorileri</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Zemin Temizleme", slug: "zemin-temizleme", icon: "🧹" },
              { name: "Halı Yıkama", slug: "halı-yıkama", icon: "🧽" },
              { name: "Vakum", slug: "vakum", icon: "🔌" },
            ].map((cat) => (
              <Link
                key={cat.slug}
                href={`/urun?kategori=${cat.slug}`}
                className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition text-center"
              >
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h3 className="text-xl font-semibold">{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
```

**Step 7: Commit**

```bash
git add .
git commit -m "feat: add project structure and basic pages"
```

---

## Task 3: Ürün Verileri ve Types

**Files:**
- Create: `src/types/product.ts`
- Create: `src/data/products.ts`

**Step 1: src/types/product.ts oluştur**

```typescript
export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  shortDescription: string;
  description: string;
  features: string[];
  specifications: Record<string, string>;
  usageAreas: string[];
  images: string[];
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string;
  description: string;
}
```

**Step 2: src/data/products.ts oluştur**

```typescript
import { Product, Brand } from "@/types/product";

export const brands: Brand[] = [
  {
    id: "viper",
    name: "Viper",
    slug: "viper",
    logo: "/images/brands/viper.png",
    description: "Profesyonel zemin temizleme makineleri",
  },
  {
    id: "nilfisk",
    name: "Nilfisk",
    slug: "nilfisk",
    logo: "/images/brands/nilfisk.png",
    description: "Endüstriyel temizlik ekipmanları",
  },
  {
    id: "karcher",
    name: "Karcher",
    slug: "karcher",
    logo: "/images/brands/karcher.png",
    description: "Dünya lideri temizlik teknolojisi",
  },
  {
    id: "rottest",
    name: "Rottest",
    slug: "rottest",
    logo: "/images/brands/rottest.png",
    description: "Yüksek basınçlı yıkama sistemleri",
  },
  {
    id: "smart",
    name: "Smart",
    slug: "smart",
    logo: "/images/brands/smart.png",
    description: "Innovatif temizlik çözümleri",
  },
];

export const products: Product[] = [
  {
    id: "viper-as530r",
    slug: "viper-as530r",
    name: "Viper AS530R",
    brand: "viper",
    shortDescription: "Akülü iticili zemin temizleme makinesi",
    description: "Viper AS530R zemin temizleme makinesi, profesyonel endüstriyel temizlik için tasarlanmış yüksek performanslı bir cihazdır. Geniş alanlarda etkili temizlik sağlar.",
    features: [
      "Akülü güç",
      "Otomatik su dağıtımı",
      "Sessiz çalışma",
    ],
    specifications: {
      "Temizlik Genişliği": "53 cm",
      "Tank Kapasitesi": "50 L",
      "Pil Ömrü": "4 saat",
    },
    usageAreas: ["AVM", "Fabrika", "Depo", "Otel"],
    images: ["/images/products/viper-as530r-1.jpg"],
  },
  // Diğer ürünler ekle...
];
```

**Step 3: Commit**

```bash
git add .
git commit -feat: add product types and data
```

---

## Task 4: Ürün Sayfası

**Files:**
- Create: `src/app/urun/[slug]/page.tsx`
- Create: `src/components/ProductGallery.tsx`
- Create: `src/components/TeklifFormu.tsx`

**Step 1: src/app/urun/[slug]/page.tsx oluştur**

```tsx
import { products } from "@/data/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import TeklifFormu from "@/components/TeklifFormu";
import Link from "next/link";

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  if (!product) return {};
  
  return {
    title: `${product.name} Zemin Temizleme Makinesi | Aktem Makine`,
    description: `${product.name} ${product.shortDescription}. ${product.usageAreas.join(", ")} için uygun. Profesyonel temizlik çözümleri için teklif alın.`,
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductPage({ params }: Props) {
  const product = products.find((p) => p.slug === params.slug);
  
  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-4 text-sm text-gray-600">
        <Link href="/">Anasayfa</Link> / <Link href="/urun">Ürünler</Link> / {product.name}
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
        {/* Gallery */}
        <div>
          <div className="relative h-96 bg-gray-200 rounded-lg overflow-hidden">
            <Image
              src={product.images[0]}
              alt={`${product.name} ${product.brand} endüstriyel temizlik makinesi`}
              fill
              className="object-cover"
            />
          </div>
        </div>
        
        {/* Info */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
          <p className="text-lg text-gray-600 mb-6">{product.shortDescription}</p>
          
          <div className="flex gap-4 mb-6">
            <Link
              href={`/teklif-al?urun=${product.slug}`}
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Teklif Al
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}?text=${encodeURIComponent(`Merhaba, ${product.name} hakkında teklif almak istiyorum.`)}`}
              className="bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
      
      {/* Description */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Ürün Açıklaması</h2>
        <p className="text-gray-700 leading-relaxed">{product.description}</p>
      </section>
      
      {/* Specifications */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Teknik Özellikler</h2>
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="w-full">
            <tbody>
              {Object.entries(product.specifications).map(([key, value]) => (
                <tr key={key} className="border-b">
                  <td className="py-3 px-4 font-semibold bg-gray-50">{key}</td>
                  <td className="py-3 px-4">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      
      {/* Usage Areas */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Kullanım Alanları</h2>
        <div className="flex flex-wrap gap-2">
          {product.usageAreas.map((area) => (
            <span key={area} className="bg-accent text-white px-4 py-2 rounded-full">
              {area}
            </span>
          ))}
        </div>
      </section>
      
      {/* Teklif Formu */}
      <section className="mb-12">
        <TeklifFormu productName={product.name} />
      </section>
    </div>
  );
}
```

**Step 2: src/components/TeklifFormu.tsx oluştur**

```tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@/hook-form-resolvers/zod";
import { useState } from "react";

interface Props {
  productName: string;
}

export default function TeklifFormu({ productName }: Props) {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = async (data: any) => {
    const res = await fetch("/api/teklif", {
      method: "POST",
      body: JSON.stringify({ ...data, urun: productName }),
    });
    
    if (res.ok) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
        <p className="font-bold">Teşekkürler!</p>
        <p>Talebiniz alınmıştır. En kısa sürede size dönüş yapacağız.</p>
      </div>
    );
  }

  return (
    <div className="bg-white p-8 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Teklif Al</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input type="hidden" {...register("urun")} value={productName} />
        
        {/* Honeypot */}
        <input type="text" name="website" {...register("website")} className="hidden" tabIndex={-1} autoComplete="off" />
        
        <div>
          <label className="block text-sm font-medium mb-1">Ad Soyad *</label>
          <input
            {...register("adSoyad", { required: true })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
          />
          {errors.adSoyad && <span className="text-red-500 text-sm">Zorunlu alan</span>}
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Telefon *</label>
          <input
            {...register("telefon", { required: true })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">E-posta *</label>
          <input
            {...register("email", { required: true })}
            type="email"
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Firma</label>
          <input
            {...register("firma")}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-1">Mesaj</label>
          <textarea
            {...register("mesaj")}
            rows={4}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary"
          />
        </div>
        
        <div className="cf-turnstile" data-sitekey={process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY}></div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50"
        >
          {isSubmitting ? "Gönderiliyor..." : "Teklif İste"}
        </button>
      </form>
    </div>
  );
}
```

**Step 3: Commit**

```bash
git add .
git commit -m "feat: add product page with teklif form"
```

---

## Task 5: Teklif API Endpoint

**Files:**
- Create: `src/app/api/teklif/route.ts`
- Create: `src/lib/email.ts`

**Step 1: src/lib/email.ts oluştur**

```typescript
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
  const mailOptions = {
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
  };

  return transporter.sendMail(mailOptions);
}
```

**Step 2: src/app/api/teklif/route.ts oluştur**

```typescript
import { NextResponse } from "next/server";
import { sendTeklifEmail } from "@/lib/email";
import rateLimit from "@/lib/rate-limit";

const limiter = rateLimit({
  interval: 60 * 1000,
  uniqueTokenPerInterval: 500,
});

export async function POST(request: Request) {
  try {
    await limiter.check(request, 10, "TEKLIF_API");
    
    const body = await request.json();
    const { urun, adSoyad, telefon, email, firma, mesaj, website } = body;
    
    // Honeypot check
    if (website) {
      return NextResponse.json({ error: "Spam detected" }, { status: 400 });
    }
    
    // Validation
    if (!urun || !adSoyad || !telefon || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }
    
    await sendTeklifEmail({ urun, adSoyad, telefon, email, firma, mesaj });
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Teklif API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
```

**Step 3: src/lib/rate-limit.ts oluştur**

```typescript
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, "1 m"),
  analytics: true,
});

export default ratelimit;
```

**Step 4: Commit**

```bash
git add .
git commit -m "feat: add teklif API endpoint with rate limiting"
```

---

## Task 6: Marka Sayfaları

**Files:**
- Create: `src/app/marka/[marka]/page.tsx`
- Create: `src/app/urun/page.tsx` (ürün listesi)

**Step 1: src/app/marka/[marka]/page.tsx oluştur**

```tsx
import { brands, products } from "@/data/products";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";

interface Props {
  params: { marka: string };
}

export async function generateMetadata({ params }: Props) {
  const brand = brands.find((b) => b.slug === params.marka);
  if (!brand) return {};
  
  return {
    title: `${brand.name} Temizlik Makineleri | Aktem Makine`,
    description: `${brand.name} endüstriyel temizlik makineleri, zemin yıkama makineleri ve profesyonel temizlik ekipmanları için Aktem Makine'den teklif alın.`,
  };
}

export async function generateStaticParams() {
  return brands.map((brand) => ({ marka: brand.slug }));
}

export default function BrandPage({ params }: Props) {
  const brand = brands.find((b) => b.slug === params.marka);
  
  if (!brand) {
    notFound();
  }
  
  const brandProducts = products.filter((p) => p.brand === brand.slug);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">{brand.name}</h1>
        <p className="text-lg text-gray-600">{brand.description}</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {brandProducts.map((product) => (
          <Link
            key={product.id}
            href={`/urun/${product.slug}`}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition"
          >
            <div className="relative h-48 bg-gray-200">
              <Image
                src={product.images[0]}
                alt={`${product.name} ${brand.name} endüstriyel temizlik makinesi`}
                fill
                className="object-cover"
              />
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-lg">{product.name}</h3>
              <p className="text-gray-600 text-sm">{product.shortDescription}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
```

**Step 2: Commit**

```bash
git add .
git commit -m "feat: add brand pages"
```

---

## Task 7: Diğer Sayfalar

**Files:**
- Create: `src/app/temizlik-makinesi-kiralama/page.tsx`
- Create: `src/app/servis/page.tsx`
- Create: `src/app/sektorler/page.tsx`
- Create: `src/app/blog/page.tsx`
- Create: `src/app/iletisim/page.tsx`
- Create: `src/app/teklif-al/page.tsx`

**Step 1: Kiralama sayfası**

```tsx
export const metadata = {
  title: "Zemin Temizleme Makinesi Kiralama | Aktem Makine",
  description: "Endüstriyel zemin temizleme makineleri günlük, haftalık ve aylık kiralama seçenekleri ile Aktem Makine'de.",
};

export default function KiralamaPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-6">Kiralama Hizmetleri</h1>
      <p className="text-lg text-gray-600 mb-8">
        Endüstriyel temizlik makinesi kiralama, zemin temizleme makinesi kiralama hizmetlerimiz ile tanışın.
      </p>
    </div>
  );
}
```

**Step 2: Diğer sayfalar benzer şekilde oluştur.**

**Step 3: Commit**

```bash
git add .
git commit -m "feat: add static pages (kiralama, servis, sektorler, blog, iletisim, teklif-al)"
```

---

## Task 8: SEO Teknik

**Files:**
- Create: `src/app/sitemap.ts`
- Create: `src/app/robots.ts`

**Step 1: src/app/sitemap.ts oluştur**

```typescript
import { MetadataRoute from "next";
import { products, brands } from "@/data/products";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://aktemmakine.com";
  
  const staticPages = [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/urun`, lastModified: new Date() },
    { url: `${baseUrl}/temizlik-makinesi-kiralama`, lastModified: new Date() },
    { url: `${baseUrl}/servis`, lastModified: new Date() },
    { url: `${baseUrl}/sektorler`, lastModified: new Date() },
    { url: `${baseUrl}/blog`, lastModified: new Date() },
    { url: `${baseUrl}/iletisim`, lastModified: new Date() },
    { url: `${baseUrl}/teklif-al`, lastModified: new Date() },
  ];
  
  const productPages = products.map((product) => ({
    url: `${baseUrl}/urun/${product.slug}`,
    lastModified: new Date(),
  }));
  
  const brandPages = brands.map((brand) => ({
    url: `${baseUrl}/marka/${brand.slug}`,
    lastModified: new Date(),
  }));
  
  return [...staticPages, ...productPages, ...brandPages];
}
```

**Step 2: src/app/robots.ts oluştur**

```typescript
import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://aktemmakine.com/sitemap.xml",
  };
}
```

**Step 3: Commit**

```bash
git add .
git commit -m "feat: add sitemap and robots.txt"
```

---

## Task 9: Schema Markup

**Files:**
- Create: `src/components/LocalBusinessSchema.tsx`
- Modify: `src/app/layout.tsx`

**Step 1: src/components/LocalBusinessSchema.tsx oluştur**

```tsx
export default function LocalBusinessSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Aktem Makine",
    "description": "Endüstriyel temizlik makineleri satış ve servis",
    "telephone": "+905016422022",
    "email": "satis@aktemmakine.com",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "TR",
    },
    "openingHours": "Mo-Fr 08:00-18:00",
    "priceRange": "$$$",
  };
  
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
```

**Step 2: src/app/layout.tsx'e ekle**

```tsx
import LocalBusinessSchema from "@/components/LocalBusinessSchema";

// Body içine ekle:
<LocalBusinessSchema />
```

**Step 3: Commit**

```bash
git add .
git commit -m "feat: add local business schema"
```

---

## Task 10: Ürün Görselleri

Bu task ürün görsellerinin internetten araştırılıp indirilmesini içerir.

**Her ürün için:**
1. Üretici resmi sitesinden görsel ara
2. `/public/images/products/` klasörüne kaydet
3. `products.ts` dosyasında görsel yolunu güncelle

**Araştırılacak kaynaklar:**
- viper-cleaning.com
- nilfisk.com
- karcher.com
- distribütör web siteleri

---

## Task 11: Build ve Deploy

**Step 1: Build test**

```bash
npm run build
```

**Step 2: Vercel deploy**

```bash
npm i -g vercel
vercel
```

**Adımlar:**
1. Vercel hesabına login
2. Projeyi deploy et
3. Environment variables ekle
4. Domain ayarla (aktemmakine.com)

**Step 3: Commit**

```bash
git add .
git commit -m "feat: deploy to production"
```

---

## Plan Complete

Plan complete and saved to `docs/plans/2026-03-05-aktem-makine-implementation-plan.md`.

**Two execution options:**

1. **Subagent-Driven (this session)** - I dispatch fresh subagent per task, review between tasks, fast iteration

2. **Parallel Session (separate)** - Open new session with executing-plans, batch execution with checkpoints

**Which approach?**
