# İletişim Sayfası Adres ve Harita Güncellemesi

## Tarih
2026-03-10

## Özet
İletişim sayfasındaki adres bölümü tam adres ile güncellenecek ve harita bölümüne Google Maps Embed eklenecek.

## Mevcut Durum
- Adres: "Gebze, Kocaeli, Türkiye" (eksik)
- Harita: Placeholder metin ("Harita yüklenecek")

## Yeni Tasarım

### 1. Adres Bölümü
**Eski:**
```
Gebze, Kocaeli, Türkiye
```

**Yeni:**
```
Köşklüçeşme Mahallesi, Yeni Bağdat Caddesi, No: 293/B, Gebze/Kocaeli
```

### 2. Harita Bölümü
Google Maps Embed iframe kullanılacak:
- Responsive tasarım
- Yuvarlatılmış köşeler (12px border-radius)
- Lazy loading
- Tam ekran seçeneği (allowfullscreen)

### 3. SEO Güncellemesi
Schema.org LocalBusiness adres bilgisi güncellenecek:
```json
{
  "@type": "PostalAddress",
  "streetAddress": "Köşklüçeşme Mah., Yeni Bağdat Cad. No: 293/B",
  "addressLocality": "Gebze",
  "addressRegion": "Kocaeli",
  "addressCountry": "TR"
}
```

## Etkilenen Dosyalar
- `src/views/ContactPage.vue` - Adres metni, harita iframe, SEO schema

## Teknik Detaylar
- Google Maps Embed API key gerektirmez (embed modu)
- Iframe URL'i Google Maps üzerinden manuel olarak oluşturulacak