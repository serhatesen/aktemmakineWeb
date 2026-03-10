# İletişim Sayfası Adres ve Harita Güncellemesi Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** İletişim sayfasındaki adresi tam adres ile güncellemek ve Google Maps haritası eklemek.

**Architecture:** ContactPage.vue dosyasında adres metni, harita iframe'i ve SEO schema güncellenecek. Google Maps Embed API kullanılacak (API key gerektirmez).

**Tech Stack:** Vue 3, TypeScript, Google Maps Embed API

---

### Task 1: Adres Metnini Güncelle

**Files:**
- Modify: `src/views/ContactPage.vue:54`

**Step 1: Adres paragrafını güncelle**

Mevcut kod (satır 54):
```vue
<p class="text-gray-600">Gebze, Kocaeli, Türkiye</p>
```

Yeni kod:
```vue
<p class="text-gray-600">Köşklüçeşme Mahallesi, Yeni Bağdat Caddesi, No: 293/B, Gebze/Kocaeli</p>
```

**Step 2: Değişikliği kaydet ve commit et**

```bash
git add src/views/ContactPage.vue
git commit -m "feat: update contact address with full address"
```

---

### Task 2: Google Maps Haritası Ekle

**Files:**
- Modify: `src/views/ContactPage.vue:88-93`

**Step 1: Harita placeholder'ını iframe ile değiştir**

Mevcut kod (satır 88-93):
```vue
<div class="animate__animated animate__fadeInRight">
  <h2 class="text-2xl font-bold mb-6">Konum</h2>
  <div class="bg-gray-200 rounded-xl h-96 flex items-center justify-center">
    <p class="text-gray-500">Harita yüklenecek</p>
  </div>
</div>
```

Yeni kod:
```vue
<div class="animate__animated animate__fadeInRight">
  <h2 class="text-2xl font-bold mb-6">Konum</h2>
  <div class="rounded-xl overflow-hidden h-96">
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.8437!2d29.4346!3d40.7923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caded5e5b5a5a5%3A0x5a5a5a5a5a5a5a5a!2sK%C3%B6%C5%9Fkl%C3%BC%C3%A7e%C5%9Fme%20Mah.%2C%20Yeni%20Ba%C4%9Fdat%20Cad.%20No%3A293%2FB%2C%20Gebze%2FKocaeli!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
      width="100%"
      height="100%"
      style="border:0"
      allowfullscreen=""
      loading="lazy"
      referrerpolicy="no-referrer-when-downgrade"
    ></iframe>
  </div>
</div>
```

**Step 2: Değişikliği kaydet ve commit et**

```bash
git add src/views/ContactPage.vue
git commit -m "feat: add Google Maps embed to contact page"
```

---

### Task 3: SEO Schema Adres Bilgisini Güncelle

**Files:**
- Modify: `src/views/ContactPage.vue:139-145`

**Step 1: LocalBusiness adres schema'sını güncelle**

Mevcut kod (satır 139-145):
```javascript
address: {
  '@type': 'PostalAddress',
  addressCountry: 'TR',
  addressRegion: 'Kocaeli',
  addressLocality: 'Gebze',
},
```

Yeni kod:
```javascript
address: {
  '@type': 'PostalAddress',
  streetAddress: 'Köşklüçeşme Mah., Yeni Bağdat Cad. No: 293/B',
  addressLocality: 'Gebze',
  addressRegion: 'Kocaeli',
  addressCountry: 'TR',
},
```

**Step 2: Değişikliği kaydet ve commit et**

```bash
git add src/views/ContactPage.vue
git commit -m "feat: update SEO schema with full address"
```

---

### Task 4: Uygulamayı Test Et

**Step 1: Development server'ı başlat**

```bash
npm run dev
```

**Step 2: İletişim sayfasını kontrol et**

- `http://localhost:5173/iletisim` adresine git
- Adres metninin doğru göründüğünü doğrula
- Haritanın yüklediğini doğrula
- Responsive görünümü kontrol et

**Step 3: Build kontrolü**

```bash
npm run build
```

Expected: Build başarılı olmalı, hata olmamalı.

---

### Task 5: Final Commit

**Step 1: Tüm değişiklikleri kontrol et**

```bash
git status
git diff
```

**Step 2: Son commit (eğer uncommitted değişiklik varsa)**

```bash
git add -A
git commit -m "feat: complete contact page address and map updates

- Update address to full address
- Add Google Maps embed
- Update SEO schema with street address"
```