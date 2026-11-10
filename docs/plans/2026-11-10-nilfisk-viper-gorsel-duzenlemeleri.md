# Nilfisk Viper + Orka + Görsel Düzenlemeleri — Uygulama Planı

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Orka ev ürünlerini profesyonelleştir, Viper markasını URL'ler dahil "Nilfisk Viper" yap, 34 ürün fotoğrafını resmi kaynaklardan tedarik et.

**Architecture:** Tek idempotent DB migration scripti (kanıtlanmış `migrate-ev-profesyonel.ts` kalıbı) + görsel indirme scripti. Tüm ürün değişiklikleri `prisma/dev.db`'ye yapılır; `products.ts`/`brands.ts`/`sitemap.xml`/`redirect_*` `npm run generate` + `npm run sitemap` ile yeniden üretilir. Elle üretilmiş dosyalara asla doğrudan yazılmaz.

**Tech Stack:** Vue 3 + TypeScript + Prisma 5 (SQLite) + tsx script koşucusu. Test altyapısı yok — doğrulama `npx tsx` veri assert'leri, `npm run build` (vue-tsc tip kontrolü dahil) ve `npm run preview` smoke test ile yapılır.

**Tasarım dokümanı:** `docs/plans/2026-11-10-nilfisk-viper-gorsel-duzenlemeleri-design.md` (onaylı)

**Önemli bağlam (sıfır context varsayımı ile):**
- Bu repoda `src/data/products.ts` başlığı "Auto-generated from DB — do not edit directly" der ve öyledir.
- Marka ilişkisi `product.brandId → brand.id` üzerinden; `brand.slug` UI'da marka filtresi ve `/marka/<slug>` rotası için kullanılır.
- Viper şu an 17 ürüne sahip: 11'i "Viper XXX" adlı (AS380B…LS160 C-TR), 6'sı öneksiz (DSU 15, LSU 375, ROS 1300, Wolf 130, CAR 275, CEX 410).
- `redirect_map.json` + `redirect_nginx.conf`, `scripts/generate-sitemap.ts` içindeki `wp-*` mantığından otomatik üretilir; eski-slug redirect'leri oraya eklenmeli.
- DB'de 102 draft + 79 published ürün var; migration published/draft ayrımı yapmadan tüm satırları işler.

---

### Task 1: DB yedeği + migration scripti

**Files:**
- Create: `scripts/migrate-nilfisk-viper.ts`

**Step 1: DB yedeği al**

```bash
cp prisma/dev.db prisma/dev.db.backup-nilfisk-viper
```

Beklenen: hata çıkmaz. (Migration geri alınamaz değişiklikler yapar; yedek tek kurtarma yoludur.)

**Step 2: Migration scriptini yaz**

`scripts/migrate-nilfisk-viper.ts` (tam içerik):

```ts
// One-off migration: Orka ev→profesyonel, Orka M50 X silme, Viper → Nilfisk Viper (URL dahil)
// Kullanım: npx tsx scripts/migrate-nilfisk-viper.ts  (idempotent — tekrar çalıştırılabilir)
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const ORKA_EV_TO_PRO = ['orka-flexi', 'orka-m30-b', 'orka-703c', 'orka-sf3']
const DELETED_SLUGS = ['orka-m50-x']

function renameViperProduct(slug: string, name: string): { slug: string; name: string } {
  return {
    slug: slug.replace(/^viper-/, 'nilfisk-viper-'),
    name: name.startsWith('Viper ')
      ? name.replace(/^Viper /, 'Nilfisk Viper ')
      : `Nilfisk Viper ${name}`,
  }
}

async function main() {
  // 1) Orka ev ürünleri → profesyonel
  const r1 = await prisma.product.updateMany({
    where: { slug: { in: ORKA_EV_TO_PRO } },
    data: { usageArea: 'profesyonel' },
  })
  console.log(`✓ ${r1.count} Orka ürünü 'profesyonel' yapıldı`)

  // 2) Orka M50 X silinir
  const r2 = await prisma.product.deleteMany({ where: { slug: { in: DELETED_SLUGS } } })
  console.log(`✓ ${r2.count} Orka M50 X silindi`)

  // 3) Yeni marka 'nilfisk-viper' (yoksa oluştur)
  const oldBrand = await prisma.brand.findUnique({ where: { id: 'viper' } })
  await prisma.brand.upsert({
    where: { id: 'nilfisk-viper' },
    create: {
      id: 'nilfisk-viper',
      slug: 'nilfisk-viper',
      name: 'Nilfisk Viper',
      description: oldBrand?.description || 'Nilfisk profesyonel zemin temizleme ve yıkama makineleri',
    },
    update: { name: 'Nilfisk Viper' },
  })

  // 4) Viper ürünlerini taşı: id/slug/name/brandId/images
  const viperProducts = await prisma.product.findMany({ where: { brandId: 'viper' } })
  const slugMap: Record<string, string> = {}
  for (const p of viperProducts) {
    const { slug: newSlug, name: newName } = renameViperProduct(p.slug, p.name)
    slugMap[p.slug] = newSlug
    const images = (JSON.parse(p.images || '[]') as string[]).map((i) =>
      i.replace('/products/viper/', '/products/nilfisk-viper/')
    )
    await prisma.product.update({
      where: { id: p.id },
      data: {
        id: newSlug,
        slug: newSlug,
        name: newName,
        brandId: 'nilfisk-viper',
        images: JSON.stringify(images),
      },
    })
  }
  console.log(`✓ ${viperProducts.length} Viper ürünü 'nilfisk-viper-*' olarak taşındı`)

  // 5) Eski markayı sil (ürünleri taşındıktan sonra)
  if (oldBrand) {
    await prisma.brand.delete({ where: { id: 'viper' } }).catch(() => {})
    console.log('✓ Eski viper markası silindi')
  }

  // 6) Tüm ürünlerde relatedProducts referanslarını yeni slug'lara çevir + silinenleri çıkar
  const all = await prisma.product.findMany({ select: { id: true, relatedProducts: true } })
  let cleaned = 0
  for (const p of all) {
    let list: string[]
    try {
      list = JSON.parse(p.relatedProducts || '[]')
    } catch {
      list = []
    }
    const fixed = [...new Set(list
      .map((s) => (s in slugMap ? slugMap[s] : s))
      .filter((s) => !DELETED_SLUGS.includes(s)))]
    if (JSON.stringify(fixed) !== JSON.stringify(list)) {
      await prisma.product.update({ where: { id: p.id }, data: { relatedProducts: JSON.stringify(fixed) } })
      cleaned++
    }
  }
  console.log(`✓ ${cleaned} üründe relatedProducts güncellendi`)

  // Özet
  const byBrand = await prisma.product.groupBy({ by: ['brandId'], _count: { _all: true } })
  const byArea = await prisma.product.groupBy({ by: ['usageArea'], _count: { _all: true } })
  console.log('Marka dağılımı:', JSON.stringify(byBrand))
  console.log('Kullanım alanı:', JSON.stringify(byArea))
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(() => prisma.$disconnect())
```

**Step 3: Commit**

```bash
git add scripts/migrate-nilfisk-viper.ts
git commit -m "feat: Nilfisk Viper migration scripti (Orka profesyonel + tam yeniden adlandırma)"
```

---

### Task 2: Migration'ı çalıştır + DB doğrulama

**Step 1: Çalıştır**

```bash
npx tsx scripts/migrate-nilfisk-viper.ts
```

Beklenen çıktı (ilk çalıştırmada): 4 Orka profesyonel, 1 silinen, 17 taşınan ürün, marka dağılımında `viper` yok / `nilfisk-viper: 17`, kullanım alanında `ev` sayısı öncekinden 4 az.

**Step 2: DB assert'leri**

```bash
npx tsx -e "
import { PrismaClient } from '@prisma/client'
const prisma = new PrismaClient()
async function main() {
  const oldBrand = await prisma.brand.findUnique({ where: { id: 'viper' } })
  const newBrand = await prisma.brand.findUnique({ where: { id: 'nilfisk-viper' } })
  const oldProds = await prisma.product.count({ where: { slug: { startsWith: 'viper-' } } })
  const newProds = await prisma.product.findMany({ where: { brandId: 'nilfisk-viper' }, select: { slug: true, name: true, images: true } })
  const orkaEv = await prisma.product.count({ where: { brandId: 'orka', usageArea: 'ev' } })
  const m50x = await prisma.product.count({ where: { slug: 'orka-m50-x' } })
  console.assert(oldBrand === null, 'ESKİ MARKA DURUYOR')
  console.assert(newBrand?.name === 'Nilfisk Viper', 'YENİ MARKA ADI YANLIŞ')
  console.assert(oldProds === 0, 'ESKİ viper-* SLUG DURUYOR')
  console.assert(newProds.length === 17, 'URÜN SAYISI 17 DEĞİL: ' + newProds.length)
  console.assert(orkaEv === 0, 'ORKA EV ÜRÜNÜ KALDI')
  console.assert(m50x === 0, 'M50 X DURUYOR')
  newProds.forEach(p => console.log(p.slug, '|', p.name, '|', p.images))
  console.log('DOĞRULANDI')
}
main().catch(e => { console.error(e); process.exit(1) }).finally(() => prisma.\$disconnect())
"
```

Beklenen: `DOĞRULANDI` ve 17 satır; tüm isimler "Nilfisk Viper ..." ile başlar, görsel yolları `/images/products/nilfisk-viper/...`.

**Not:** Assertion başarısızsa migration hatalı demektir — yedeği geri yükle (`cp prisma/dev.db.backup-nilfisk-viper prisma/dev.db`), scripti düzelt, tekrar dene. `products.ts` henüz üretilmediği için site etkilenmez.

---

### Task 3: Görsel klasörlerini taşı ve temizle

**Step 1: viper klasörünü taşı**

```bash
mv public/images/products/viper public/images/products/nilfisk-viper
ls public/images/products/nilfisk-viper | wc -l   # beklenen: 17 (16 ürün jpg + yetim as710r.jpg)
```

**Step 2: Boş/yetim Orka klasörlerini sil**

```bash
rmdir public/images/products/orka/m50-x public/images/products/orka/220-car
```

`rmdir` yalnızca boş klasörlerde çalışır — dolu olsalardı hata verir ve durur (güvenli).

---

### Task 4: Kod değişiklikleri (tip + Header + Footer)

**Files:**
- Modify: `src/types/index.ts:3`
- Modify: `src/components/layout/Header.vue:479`
- Modify: `src/components/layout/Footer.vue:117`

**Step 1: BrandSlug tipi**

```ts
// eski:
export type BrandSlug = 'viper' | 'nilfisk' | 'karcher' | 'rottest' | 'smart' | 'orka'
// yeni:
export type BrandSlug = 'nilfisk-viper' | 'nilfisk' | 'karcher' | 'rottest' | 'smart' | 'orka'
```

**Step 2: Header.vue (~satır 479)** — marka listesi girdisi:

```ts
// eski:
{ href: '/marka/viper', label: 'Viper', slug: 'viper', logo: 'https://www.endustriyeltemizlikmakinalari.org/wp-content/uploads/viper-logo.png' },
// yeni:
{ href: '/marka/nilfisk-viper', label: 'Nilfisk Viper', slug: 'nilfisk-viper', logo: 'https://www.endustriyeltemizlikmakinalari.org/wp-content/uploads/viper-logo.png' },
```

**Step 3: Footer.vue (~satır 117)**:

```ts
// eski: { href: '/marka/viper', label: 'Viper' },
// yeni: { href: '/marka/nilfisk-viper', label: 'Nilfisk Viper' },
```

**Step 4: Kodda başka viper referansı olmadığını doğrula**

```bash
grep -rn "'viper'\|\"viper\"\|/marka/viper\|products/viper" src scripts --include="*.vue" --include="*.ts" | grep -v "nilfisk-viper" | grep -v node_modules
```

Beklenen: çıktı yok (`src/data/products.ts` ve `brands.ts` Task 8'de yeniden üretileceği için onlardaki eski değerler bu aşamada normaldir — grep bunları da listeleyebilir; products.ts/brands.ts satırları hariç çıktı olmamalı).

**Step 5: Commit**

```bash
git add src/types/index.ts src/components/layout/Header.vue src/components/layout/Footer.vue
git commit -m "refactor: Viper marka referanslarını Nilfisk Viper yap"
```

---

### Task 5: Eski-slug redirect'leri (generate-sitemap.ts)

**Files:**
- Modify: `scripts/generate-sitemap.ts` (redirect üretim bloğu, ~satır 87-116)

**Step 1: Kalıcı redirect haritası ekle**

Dosyanın redirect üretim bölümüne, `redirectMap` oluşturulduktan ve `wp-*` girdileri eklendikten sonra, nginx dosyası yazılmadan ÖNCE şu bloğu ekle:

```ts
// Kalıcı slug redirect'leri (Nilfisk Viper yeniden adlandırma, 2026-11)
const legacySlugRedirects: Record<string, string> = {
  '/marka/viper': '/marka/nilfisk-viper',
  '/urun/viper-as380b': '/urun/nilfisk-viper-as380b',
  '/urun/viper-as430c': '/urun/nilfisk-viper-as430c',
  '/urun/viper-as4325b': '/urun/nilfisk-viper-as4325b',
  '/urun/viper-as4335c': '/urun/nilfisk-viper-as4335c',
  '/urun/viper-as510b': '/urun/nilfisk-viper-as510b',
  '/urun/viper-as5160': '/urun/nilfisk-viper-as5160',
  '/urun/viper-as5160t': '/urun/nilfisk-viper-as5160t',
  '/urun/viper-as530r': '/urun/nilfisk-viper-as530r',
  '/urun/viper-as850r': '/urun/nilfisk-viper-as850r',
  '/urun/viper-as1050r': '/urun/nilfisk-viper-as1050r',
  '/urun/viper-ls160-ctr': '/urun/nilfisk-viper-ls160-ctr',
  '/urun/viper-dsu15': '/urun/nilfisk-viper-dsu15',
  '/urun/viper-lsu375': '/urun/nilfisk-viper-lsu375',
  '/urun/viper-ros1300': '/urun/nilfisk-viper-ros1300',
  '/urun/viper-wolf130': '/urun/nilfisk-viper-wolf130',
  '/urun/viper-car275': '/urun/nilfisk-viper-car275',
  '/urun/viper-cex410': '/urun/nilfisk-viper-cex410',
}
Object.assign(redirectMap, legacySlugRedirects)
```

**Step 2: Doğrulama (sitemap çalıştırma Task 8'de — burada tip kontrolü yeterli)**

```bash
npx tsx --eval "import('./scripts/generate-sitemap.ts')" 2>&1 | head -3
```

Bu script'i tam çalıştırmak DB'den ürün çeker ve dosyaları yazar — Task 8'e bırakmak yerine burada çalıştırmak da zararsızdır (idempotent üretim). Çalıştırdıysan `redirect_map.json` içinde 18 `viper` anahtarı olduğunu kontrol et:

```bash
grep -c "viper" redirect_map.json   # beklenen: >= 18 (eski wp redirect hedefleri hariç anahtar olarak)
```

**Step 3: Commit**

```bash
git add scripts/generate-sitemap.ts redirect_map.json redirect_nginx.conf
git commit -m "feat: viper eski URL'leri nilfisk-viper'a yönlendiren redirect'ler"
```

---

### Task 6: AS530R görseli (media.nilfisk.com)

**Step 1: Görsel URL'ini bul**

Viper, Nilfisk'in markasıdır; `media.nilfisk.com` aynı kalıptan sunar. Önce doğrudan dene, olmazsa Nilfisk sitemap'inden Viper ürün sayfasını bul:

```bash
curl -s "https://www.nilfisk.com/sitemap_global.xml" | grep -io "https://[^<\" ]*as530[^<\" ]*"
```

Bulunan ürün sayfasını curl'le açıp görsel URL'lerini listele:

```bash
curl -sL "<ürün-sayfası>" -A "Mozilla/5.0" | grep -oiE 'https://media\.nilfisk\.com[^"'"'"' ]*\.(jpg|png|webp)' | sort -u
```

**Step 2: İndir**

```bash
curl -sL "<bulunan-görsel-url>" -o public/images/products/nilfisk-viper/as530r.jpg
file public/images/products/nilfisk-viper/as530r.jpg   # beklenen: JPEG image data
```

DB'de görsel yolu zaten `/images/products/nilfisk-viper/as530r.jpg` (Task 1'de klasör yolu güncellendi) — ek DB değişikliği gerekmez.

---

### Task 7: Kärcher 26 fotoğrafı (karcher.com)

**Files:**
- Create: `scripts/fetch-karcher-images.ts`

**Step 1: Görsel URL'lerini keşfet**

Kärcher ürün sayfalarının kalıbı: `https://www.karcher.com/tr/tr/...` veya global site. Kärcher sitemap'inden 26 ürünün sayfa URL'lerini bul (ürün adlarından arama yap — ör. `k-5-classic`, `puzzi-10-1`, `sc-3-easyfix`):

```bash
curl -s "https://www.karcher.com/sitemap.xml" | head -50   # sitemap index — çocuk sitemap'leri bul
```

Her ürün sayfası HTML'inde `media.karcher.com` veya `/medias/` görselleri aranır:

```bash
curl -sL "<ürün-sayfası>" -A "Mozilla/5.0" | grep -oiE 'https://[^"'"'"' ]*karcher[^"'"'"' ]*\.(jpg|jpeg|png|webp)' | sort -u | head -10
```

**Step 2: İndirme scriptini yaz ve doldur**

`scripts/fetch-karcher-images.ts` — `MAPPING` tablosuna keşfedilen URL'leri yaz (slug'lar DB'deki cari slugs ile birebir; Task 2 sonrası karcher slug'ları değişmedi):

```ts
// Kärcher resmi ürün fotoğraflarını indirir ve DB görsel yollarını .svg → .jpg günceller
// Kullanım: npx tsx scripts/fetch-karcher-images.ts
import { PrismaClient } from '@prisma/client'
import fs from 'fs'
import path from 'path'
import { execSync } from 'child_process'

const prisma = new PrismaClient()

// Keşif adımından doldur: DB slug → karcher.com görsel URL
const MAPPING: Record<string, string> = {
  'karcher-k-5-classic': '<URL>',
  // ... 26 ürün
}

async function main() {
  let ok = 0, fail: string[] = []
  for (const [slug, url] of Object.entries(MAPPING)) {
    const dest = path.resolve(`public/images/products/karcher/${slug}.jpg`)
    try {
      execSync(`curl -sL "${url}" -A "Mozilla/5.0" -o "${dest}"`)
      const head = fs.readFileSync(dest).subarray(0, 3).toString('latin1')
      if (head !== '\xff\xd8\xff') throw new Error('JPEG değil: ' + head)
      // DB yolunu güncelle (.svg → .jpg)
      const p = await prisma.product.findUnique({ where: { slug } })
      if (!p) throw new Error('DB ürün yok')
      const images = (JSON.parse(p.images || '[]') as string[]).map(i => i.replace(/\.svg$/, '.jpg'))
      await prisma.product.update({ where: { slug }, data: { images: JSON.stringify(images) } })
      ok++
    } catch (e) {
      fail.push(`${slug}: ${e}`)
    }
  }
  console.log(`✓ ${ok}/26 indirildi`)
  if (fail.length) { console.error('BAŞARISIZ:', fail); process.exitCode = 1 }
}

main().catch(e => { console.error(e); process.exit(1) }).finally(() => prisma.$disconnect())
```

**Step 3: Çalıştır ve SVG'leri sil**

```bash
npx tsx scripts/fetch-karcher-images.ts        # beklenen: ✓ 26/26
rm public/images/products/karcher/*.svg         # eski yer tutucular
```

Başarısız URL varsa: o ürünün sayfasından farklı bir görsel seç, MAPPING'i düzelt, scripti yeniden çalıştır (idempotent).

**Step 4: Commit**

```bash
git add scripts/fetch-karcher-images.ts public/images/products/karcher/
git commit -m "feat: Kärcher ürün fotoğrafları resmi siteden eklendi (26)"
```

---

### Task 8: Orka 7 makinesi için görsel araştırma

**Step 1: Kaynak araştır**

Eksik görseller: `m50-e` (1.jpg), `k70-t` (1.jpg), `k90-c` (6.jpg, 7.jpg, 8.jpg, 9.jpg — 1-5 mevcut), `703c` (1.jpg), `cg-4080` (1.jpg), `cg-55100` (1.jpg), `sf3` (1.jpg).

Önce Orka'nın resmi sitesini araştır (`orka` + "temizlik makinaları" araması; `orka.com.tr` benzeri alan adları). Resmi site yoksa/bulunamazsa dağıtıcı/e-ticaret siteleri. **Bulunan kaynakları indirmeden önce kullanıcıya raporla** (tasarım kararı).

**Step 2: İndir**

Orka görselleri mevcut düzeni izler — alt klasör + sıra numarası:

```bash
curl -sL "<URL>" -o public/images/products/orka/m50-e/1.jpg
# ... diğer 8 dosya için aynı şekilde
file public/images/products/orka/m50-e/1.jpg   # JPEG doğrula
```

DB görsel yolları zaten bu dosya adlarına işaret ediyor — DB değişikliği gerekmez (Task 1'de yolları bozulmadı).

**Step 3: Commit**

```bash
git add public/images/products/orka/
git commit -m "feat: eksik Orka ürün görselleri eklendi"
```

---

### Task 9: Yeniden üretim + tam doğrulama

**Step 1: Verileri yeniden üret**

```bash
npm run generate && npm run sitemap
```

Beklenen: 78 published ürün (79 - 1 silinen M50 X), sitemap 102 URL.

**Step 2: Veri assert'leri**

```bash
npx tsx -e "
import {products} from './src/data/products'
const fs = require('fs')
const ev = products.filter(p=>p.usageArea==='ev')
console.assert(ev.every(p=>p.brand!=='orka'), 'EV İÇİNDE ORKA VAR')
console.assert(products.every(p=>p.brand!=='viper'), 'VIPER MARKASI DURUYOR')
const viper = products.filter(p=>p.brand==='nilfisk-viper')
console.assert(viper.length===17, 'NILFISK VIPER 17 DEĞIL: '+viper.length)
console.assert(viper.every(p=>p.name.startsWith('Nilfisk Viper')), 'ISIM ONEKSI URUN')
let missing=0
for (const p of products) for (const img of p.images) if (!fs.existsSync('public'+img)) { missing++; console.log('eksik:', p.slug, img) }
console.assert(missing===0, 'EKSIK GORSEL: '+missing)
const slugs = new Set(products.map(p=>p.slug))
let dangling=0
for (const p of products) for (const r of p.relatedProducts) if (!slugs.has(r)) { dangling++; console.log('dangling:', p.slug, r) }
console.assert(dangling===0, 'DANGLING: '+dangling)
console.log('ev:', ev.length, '| profesyonel:', products.length-ev.length, '| DOĞRULANDI')
"
```

Beklenen: `ev: 17` (Nilfisk 7 + Kärcher 9 + DSU 15), `DOĞRULANDI`.

**Step 3: Build**

```bash
npm run build
```

Beklenen: vue-tsc hatasız, `✓ built in ...`.

**Step 4: Preview smoke test**

```bash
npm run preview -- --port 4173 & sleep 3
for p in / /urun /marka/nilfisk-viper /urun/nilfisk-viper-as530r /urun/nilfisk-viper-dsu15 /marka/orka /arama; do
  printf "%s -> %s\n" "$p" "$(curl -s -o /dev/null -w '%{http_code}' http://localhost:4173$p)"
done
# beklenen: hepsi 200; eski /marka/viper SPA'da 200 döner ama redirect nginx'te üretildi (prod'da 301) —
# redirect_nginx.conf içeriğini kontrol et:
grep -c "nilfisk-viper" redirect_nginx.conf   # beklenen: >= 18
kill %1
```

**Step 5: Son commit**

```bash
git add -A src/data public/sitemap.xml redirect_map.json redirect_nginx.conf public/images
git commit -m "feat: Nilfisk Viper yeniden adlandırma, Orka profesyonel geçiş ve yeni ürün fotoğrafları"
```

---

## Görev öncesi kontrol listesi (uygulayıcı için)

- [ ] Task 2 sonrası `products.ts` HENÜZ yeniden üretilmedi — site eski veriyle çalışır, sorun değil; Task 9 düzeltir
- [ ] Kärcher/Orka görsel URL'leri Task 7-8'in keşif adımlarında bulunur; plana önceden yazılamaz
- [ ] Herhangi bir adımda DB bozulursa: `cp prisma/dev.db.backup-nilfisk-viper prisma/dev.db` ile geri yükle
- [ ] Kärcher sitesi bot koruması takılırsa: `curl -A "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"` kullan; WebFetch alternatifi düşün
- [ ] Orka kaynakları belirsizse kullanıcıya sor — varsayım ile indirme yapma
