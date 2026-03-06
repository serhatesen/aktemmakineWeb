# Aktem Makine - Gelişmiş Navigasyon ve Arama Tasarımı

**Tarih:** 2026-03-06  
**Versiyon:** 1.0  
**Durum:** Onaylandı

---

## 1. Navigasyon Yapısı

### 1.1 Ana Menü Öğeleri

| Sıra | Label | URL | Açıklama |
|------|-------|-----|----------|
| 1 | Ürünler | `/urun` | Tüm ürünler listesi |
| 2 | Markalar | (dropdown) | Marka hover menu |
| 3 | Temizlik Aparatları | (dropdown) | Aparat alt kategorileri |
| 4 | Kiralama | `/temizlik-makinesi-kiralama` | Kiralama hizmeti |
| 5 | Servis | `/servis` | Teknik servis |
| 6 | Sektörler | `/sektorler` | Sektörel çözümler |
| 7 | Blog | `/blog` | Blog yazıları |
| 8 | İletişim | `/iletisim` | İletişim bilgileri |

### 1.2 Marka Dropdown

Hover ile açılan marka menüsü:

- **Viper** - Zemin temizleme ve yıkama
- **Nilfisk** - Endüstriyel vakum ve temizlik
- **Karcher** - Yüksek basınçlı yıkama
- **Rottest** - Profesyonel yıkama sistemleri
- **Smart** - İnovatif temizlik çözümleri
- **Orka** - Flexi itmeli zemin makinesi

Her marka: Logo + İsim + Kısa açıklama

### 1.3 Temizlik Aparatları Dropdown

Hover ile açılan aparat menüsü:

- **Padler** - 35cm, 43cm, 51cm pedler
- **Aparatlar** - Fırça seti, kanal açma, çatı temizleme
- **Kimyasallar** - Otomat kimyasalı (10lt), Ağır kir ve yağ sökücü (30lt)

---

## 2. Gelişmiş Arama Sistemi

### 2.1 Arama URL
`/arama`

### 2.2 Filtreler

| Filtre | Tip | Değerler |
|--------|-----|----------|
| Kullanım Tipi | Çoklu seçim | Binicili, İticili, Manuel |
| Kapasite (lt) | Çoklu seçim | 50, 75, 110, 180, 200, 320 |
| Alan Büyüklüğü | Tek seçim | <500m², 500-1000m², 1000-2000m², >2000m² |
| Güç Kaynağı | Çoklu seçim | Akülü, Kablolu |
| Temizlik Tipi | Çoklu seçim | Zemin temizleme, Vakum, Cila, Yıkama |

### 2.3 Arama Sonuçları

- Ürün kartları grid düzeni
- Her kartta: görsel, marka, model, temel özellikler
- "WhatsApp ile İletişim" butonu (sonuçların üstünde ve her kartta)
- Filtreler URL'de saklanır (paylaşılabilir linkler)

---

## 3. Marka Sayfaları

### 3.1 URL Yapısı
`/marka/[marka-slug]`

### 3.2 İçerik
- Marka logosu ve açıklaması
- Markaya ait ürünler listesi
- Marka bazlı filtreler (kullanım tipi, kapasite, güç kaynağı)

---

## 4. Ürün Veritabanı

### 4.1 Markalar
- Viper
- Nilfisk
- Karcher
- Rottest
- Smart
- Orka (YENİ)

### 4.2 Ürün Listesi

**Viper:**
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

**Smart:**
- SMART S - 1150 Binicili Süpürücü
- SMART AR - T7 Binicili
- SMART AR - T5 İticili
- SMART MS - 50 Manuel Süpürücü

**Rottest:**
- ST 180 MCS (Tetiksiz)
- ST 180 MPS (Tetikli)
- ST 200 CS (Tetiksiz)
- ST 200 PS (Tetikli)
- ST 200 PS 60HZ (Tetikli)
- ST 250 CS (Tetiksiz)
- ST 250 PS (Tetikli)
- ST 300 CS (Tetiksiz)
- ST 2000 PS (Tetikli)
- ST 2500 PS (Tetikli)
- ST 1800 E (P)

**Karcher:**
- KOMPRESÖR 100 LT
- KÖPÜK TANKI
- S3B L100 Kit
- T30S L100 Kit
- Core 150-10 PowerControl
- Excellent 160-10 EU (Patio Set Dahil)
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

**Aparatlar:**
- ÇATI TEMİZLEME APARATI
- OTOMAT KİMYASALI (10 LT)
- AĞIR KİR VE YAĞ SÖKÜCÜ (30 LT)
- 35 CM PED - 3M
- 43 CM PED - NİAGARA
- 51 CM PED - NİAGARA

---

## 5. Teknik Notlar

### 5.1 Dropdown Menü
- CSS hover ile açılır
- Mobilde tıklama ile açılır
- 200ms geçiş animasyonu

### 5.2 Arama Sistemi
- Client-side filtreleme (ürün sayısı <100)
- URL query parametreleri ile filtreleme
- Örnek: `/arama?kullanim=binicili&kapasite=200&alan=1000-2000`

### 5.3 WhatsApp Entegrasyonu
- Sonuçların üstünde sabit WhatsApp butonu
- Her ürün kartında "WhatsApp ile Sor" butonu
- Link format: `https://wa.me/905016422022?text=Ürün hakkında bilgi almak istiyorum: [Ürün Adı]`
