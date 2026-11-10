// One-off migration: ev/ticari/sanayi → ev/profesyonel + ürün düzenlemeleri
// Kullanım: npx tsx scripts/migrate-ev-profesyonel.ts
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Kaldırılacak ürünler (28)
const DELETED_SLUGS = [
  // Nilfisk
  'nilfisk-s1-pet-care-plus',
  'nilfisk-core-150-10-powercontrol',
  'nilfisk-premium-200-15-eu',
  // Smart
  'smart-ar-t7',
  // Rottest (yalnızca ST200 PS, ST250 PS, ST2000 PS kalır)
  'rottest-st180-mcs',
  'rottest-st180-mps',
  'rottest-st200-cs',
  'rottest-st200-ps-60hz',
  'rottest-st250-cs',
  'rottest-st300-cs',
  'rottest-st2500-ps',
  'rottest-st1800-e-p',
  // Orka basınçlı yıkama makineleri
  'orka-st180mcs',
  'orka-st180mps',
  'orka-st200cs',
  'orka-st200ps',
  'orka-st250cs',
  'orka-st250ps',
  'orka-st300cs',
  'orka-st2000p',
  'orka-st2500p',
  'orka-st1800e',
  'orka-mc-2c-150',
  'orka-mc-5m-200',
  'orka-mc-6p-250',
  'orka-excellent-160',
  'orka-premium-200',
]

// 'ev' olarak kalacak ürünler (yeni Classic 150 hariç — aşağıda oluşturuluyor)
const EV_SLUGS = [
  // Nilfisk
  'nilfisk-aero21',
  'nilfisk-vp300',
  'nilfisk-multi-ii-18',
  'nilfisk-multi-ii-30t-inox',
  'nilfisk-s1-allergy-plus',
  'nilfisk-excellent-160-10-eu',
  // Viper
  'viper-dsu15',
  // Karcher
  'karcher-vcc-6-cyclonex-dualcontrol-bw',
  'karcher-k-5-classic',
  'karcher-se-5',
  'karcher-k-6-comfort-premium',
  'karcher-sc-2-easyfix',
  'karcher-sc-2-deluxe',
  'karcher-sc-3-easyfix',
  'karcher-sc-4-easyfix',
  'karcher-sc-5-easyfix-i-ron-plug',
  // Orka (basınçlı yıkama olmayan, halihazırda ev tipi olanlar)
  'orka-flexi',
  'orka-m30-b',
  'orka-703c',
  'orka-sf3',
]

// Hatalı/eski relatedProducts referansları → düzeltme veya çıkarma
const RELATED_FIXES: Record<string, string | null> = {
  'nilfisk-core-150-10': null, // hiç var olmadı (yanlış slug)
  'nilfisk-core-150-10-powercontrol': null, // silindi
  'nilfisk-premium-200': null, // hiç var olmadı; premium silindi
  'nilfisk-premium-200-15-eu': null, // silindi
  'nilfisk-s1-pet-care-plus': null,
  'smart-ar-t7': null,
  'nilfisk-excellent-160': 'nilfisk-excellent-160-10-eu', // yanlış slug → doğru slug
}

async function main() {
  const before = await prisma.product.count()
  console.log(`Migration öncesi ürün sayısı: ${before}`)

  // 1) Silinecek ürünleri kaldır
  const deleted: string[] = []
  for (const slug of DELETED_SLUGS) {
    const r = await prisma.product.deleteMany({ where: { slug } })
    if (r.count) deleted.push(slug)
  }
  console.log(`✓ ${deleted.length} ürün silindi`)

  // 2) usageArea: ev listesinde olmayan her şey → profesyonel
  const evPlusNew = [...EV_SLUGS, 'nilfisk-classic-150']
  const toPro = await prisma.product.updateMany({
    where: { slug: { notIn: evPlusNew } },
    data: { usageArea: 'profesyonel' },
  })
  console.log(`✓ ${toPro.count} ürün 'profesyonel' yapıldı`)

  const toEv = await prisma.product.updateMany({
    where: { slug: { in: EV_SLUGS } },
    data: { usageArea: 'ev' },
  })
  console.log(`✓ ${toEv.count} ürün 'ev' yapıldı`)

  // 3) Yeni ürün: Nilfisk Classic 150
  const yikama = await prisma.category.findUnique({ where: { slug: 'yikama' } })
  if (!yikama) throw new Error('yikama kategorisi bulunamadı')

  const classicSpecs = {
    'Basınç': '150 bar',
    'Debi': '510 L/saat (maks) / 372 L/saat (IEC)',
    'Güç': '2200W',
    'Motor': 'Universal',
    'Voltaj': '220-240V / 1~ / 50-60Hz',
    'Hortum': '8 m',
    'Kablo': '5 m',
    'Ağırlık': '10,5 kg',
    'Boyutlar (UxGxY)': '87,1 x 38,3 x 29,9 cm',
    'Maks. Giriş Suyu Sıcaklığı': '40°C',
    'Ürün No': '128471514',
  }

  await prisma.product.upsert({
    where: { slug: 'nilfisk-classic-150' },
    create: {
      id: 'nilfisk-classic-150',
      slug: 'nilfisk-classic-150',
      name: 'Nilfisk Classic 150',
      brandId: 'nilfisk',
      categoryId: yikama.id,
      shortDescription: 'Ev tipi basınçlı yıkama makinesi',
      description:
        'Nilfisk Classic 150, ev ve bahçe temizliği için tasarlanmış kompakt basınçlı yıkama makinesidir. 150 bar basınç ve 510 L/saat debi ile araç, teras, bahçe mobilyaları ve dış cephe temizliğinde etkili sonuç sağlar. 8 m yüksek basınç hortumu ve köpük püskürtücü ile kullanım alanınıza göre pratik temizlik yapar.',
      features: JSON.stringify([
        '150 bar basınç gücü',
        '8 m yüksek basınç hortumu',
        'Köpük püskürtücü (foam sprayer) dahil',
        'Uzatma lansı ve G3 tabanca dahil',
        'Kompakt ve hafif tasarım (10,5 kg)',
      ]),
      specifications: JSON.stringify(classicSpecs),
      usageAreas: JSON.stringify(['Ev', 'Bahçe', 'Araç Yıkama', 'Teras', 'Balkon']),
      usageArea: 'ev',
      images: JSON.stringify(['/images/products/nilfisk/classic-150.jpg']),
      featured: false,
      relatedProducts: JSON.stringify([
        'nilfisk-excellent-160-10-eu',
        'karcher-k-5-classic',
        'karcher-k-6-comfort-premium',
      ]),
      status: 'published',
    },
    update: {
      usageArea: 'ev',
      status: 'published',
    },
  })
  console.log('✓ Nilfisk Classic 150 eklendi (ev tipi)')

  // 4) relatedProducts temizliği
  const remaining = await prisma.product.findMany({
    select: { id: true, relatedProducts: true },
  })
  let cleaned = 0
  for (const p of remaining) {
    let list: string[]
    try {
      list = JSON.parse(p.relatedProducts || '[]')
    } catch {
      list = []
    }
    const fixed = list
      .map((s) => (s in RELATED_FIXES ? RELATED_FIXES[s] : s))
      .filter((s): s is string => Boolean(s))
      .filter((s) => !DELETED_SLUGS.includes(s))
    // dedup, sıra korunur
    const deduped = [...new Set(fixed)]
    if (JSON.stringify(deduped) !== JSON.stringify(list)) {
      await prisma.product.update({
        where: { id: p.id },
        data: { relatedProducts: JSON.stringify(deduped) },
      })
      cleaned++
    }
  }
  console.log(`✓ ${cleaned} üründe relatedProducts referansları temizlendi`)

  // Özet
  const after = await prisma.product.count()
  const byArea = await prisma.product.groupBy({
    by: ['usageArea'],
    _count: { _all: true },
  })
  console.log(`\nMigration sonrası ürün sayısı: ${after}`)
  console.log('Kullanım alanı dağılımı:', JSON.stringify(byArea))
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())
