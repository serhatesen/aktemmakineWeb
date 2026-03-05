# AKTEM MAKİNE WEB SİTESİ TASARIM DOKÜMANI

**Tarih:** 2026-03-05  
**Versiyon:** 1.0  
**Status:** Onaylandı

---

## 1. Proje Özeti

**Amaç:** Endüstriyel temizlik makineleri için modern, SEO optimize, mobil uyumlu ürün katalog sitesi. E-ticaret mantığında fiyat gösterilmeden "Teklif Al" formu ile teklif toplama.

**Domain:** aktemmakine.com

---

## 2. Teknoloji Altyapısı

| Katman | Teknoloji |
|--------|-----------|
| Frontend | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Form | React Hook Form + Server Actions |
| Email | Nodemailer |
| SEO | Next.js Metadata API |
| Deployment | Vercel |
| Spam Koruma | Honeypot + Rate Limit + Turnstile |

---

## 3. Marka Renkleri

| Renk | Kod | Kullanım |
|------|-----|----------|
| Primary | #0B5ED7 | Butonlar, linkler |
| Secondary | #2F3E46 | Header, footer |
| Accent | #17A2B8 | Vurgular, ikonlar |
| Background | #F5F7FA | Ana arka plan |

---

## 4. Sayfa Yapısı

| URL | Açıklama |
|-----|-----------|
| / | Ana Sayfa |
| /urun/[slug] | Ürün Detay (50+ sayfa) |
| /marka/[marka] | Marka Sayfaları (Viper, Nilfisk, Karcher, Rottest, Smart) |
| /temizlik-makinesi-kiralama | Kiralama |
| /servis | Teknik servis, bakım, yedek parça |
| /sektorler | AVM, fabrika, otel, hastane, depolar |
| /blog | Blog yazıları |
| /iletisim | İletişim + Harita |

---

## 5. Ürün Listesi

### Viper
- DSU 15
- LSU 375
- PS 480 Manuel Süpürücü
- ROS 1300 Binicili Süpürücü
- WOLF 130
- LS160 C-TR Cila Makinesi
- CAR 275
- CEX 410 Halı Yıkama
- AS 380 B Akülü
- AS 4335 C Kablolu
- AS 4325 B Akülü
- AS 430 C Kablolu
- AS 510 B Akülü
- AS 5160 Akülü
- AS 5160 T Akülü Sürüş Motorlu
- AS 530 R
- AS 850 R
- AS 1050 R
- SMART S - 1150 Binicili Süpürücü
- SMART AR - T7 Binicili
- SMART AR - T5 İticili
- SMART MS - 50 Manuel Süpürücü

### Rottest
- Rottest ST 180 MCS (Tetiksiz)
- Rottest ST 180 MPS (Tetikli)
- Rottest ST 200 CS (Tetiksiz)
- Rottest ST 200 PS (Tetikli)
- Rottest ST 200 PS 60HZ (Tetikli)
- Rottest ST 250 CS (Tetiksiz)
- Rottest ST 250 PS (Tetikli)
- Rottest ST 300 CS (Tetiksiz)
- Rottest ST 2000 PS (Tetikli)
- Rottest ST 2500 PS (Tetikli)
- Rottest ST 1800 E (P)

### Karcher
- KOMPRESÖR 100 LT
- KÖPÜM TANKI
- S3B L100 Kit Dahil
- T30S L100 Kit Dahil
- Core 150-10 PowerControl - EU
- Excellent 160-10 EU
- PREMIUM 200-15 EU
- PATİO - KANAL AÇMA - FIRÇA SETİ
- MC 2C-150/650 EU
- MC 5M-200/1050 FA
- MC 6P-250/1100 FA
- MULTI II 18
- MULTI II 30T INOX
- VP 300
- AERO 21
- S1 ALLERGY PLUS
- S1 PET CARE PLUS
- ÇATI TEMİZLEME APARATI
- OTOMAT KİMYASALI (10 LT)
- AĞIR KİR VE YAĞ SÖKÜCÜ (30 LT)
- 35 CM PED - 3M
- 43 CM PED - NİAGARA
- 51 CM PED - NİAGARA

---

## 6. Ürün Sayfası Şablonu

### Bölümler
1. Ürün Görselleri (slider, en az 3 görsel)
2. Ürün Kısa Açıklaması
3. "Teklif Al" Butonu (CTA)
4. Detaylı Açıklama
5. Teknik Özellikler (tablo)
6. Kullanım Alanları
7. Öne Çıkan Özellikler
8. Benzer Ürünler

### Görsel Alt Text
`[MARKA] [ÜRÜN ADI] endüstriyel temizlik makinesi`

---

## 7. Form Entegrasyonu

**Mail Adresi:** satis@aktemmakine.com

**Mail Başlığı:**
WEB SİTESİ TEKLİF TALEBİ – [ÜRÜN ADI]

**Mail İçeriği:**
Ürün: [ÜRÜN ADI]
Ad Soyad: [AD]
Telefon: [TELEFON]
E-posta: [MAIL]
Firma: [FIRMA]
Mesaj: [MESAJ]

---

## 8. WhatsApp Entegrasyonu

**Numara:** +90501 642 2022  
**URL:** https://wa.me/905016422022

**Konum:** Sabit buton (sağ alt köşe)  
**Varsayılan Mesaj:** Merhaba, Aktem Makine web sitesinden yazıyorum. [ÜRÜN ADI] hakkında teklif almak istiyorum.

---

## 9. Kritrik Kurallar

YASAK:
- TL, ₺, "Satış fiyatı", "Kampanya", "Fiyat" kelimeleri
- Hiçbir yerde fiyat gösterimi

İZİNLİ:
- "Teklif Al" butonu
- WhatsApp butonu
- Arama butonu

---

## 10. SEO Stratejisi

### URL Yapısı
- Ürün: /urun/viper-as530r
- Marka: /marka/viper

### Meta Title Örneği
Viper AS530R Zemin Temizleme Makinesi | Aktem Makine

### Meta Description Örneği
Viper AS530R zemin temizleme makinesi teknik özellikleri, kullanım alanları ve profesyonel temizlik çözümleri için Aktem Makine'den teklif alın.

### Anahtar Kelimeler
- zemin temizleme makinesi
- endüstriyel temizlik makinesi
- zemin yıkama makinesi
- sanayi tipi temizlik makinesi
- temizlik makinesi kiralama
- zemin temizleme makinesi kiralama

### Schema Markup
- Product Schema (fiyat alanı boş)
- LocalBusiness Schema
- Navigation/ItemList Schema

### Teknik SEO
- Otomatik sitemap.xml
- robots.txt
- Canonical URL'ler
- Next.js Image Optimization + Lazy Load

---

## 11. İç SEO

Her ürün sayfası şu sayfalara link verecek:
- Kiralama sayfası
- Marka sayfası
- Benzer ürünler
- İletişim sayfası

---

## 12. Spam Koruması

- Honeypot (gizli alan)
- Server-side rate limit (IP bazlı)
- Cloudflare Turnstile entegrasyonu

---

## 13. Tasarım Özellikleri

- Modern kurumsal endüstriyel tasarım
- Mobil uyumlu (responsive)
- Sticky header
- Floating WhatsApp butonu
- Floating "Teklif Al" butonu
- Hızlı yükleme (Next.js optimization)

---

## 14. Blog İçerikleri

- Endüstriyel Temizlik Makinesi Nasıl Seçilir
- Zemin Temizleme Makinesi Nedir
- AVM Temizlik Makineleri
- Fabrika Temizlik Makineleri
