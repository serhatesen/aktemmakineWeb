import { PrismaClient } from '@prisma/client'
import fs from 'fs'

const prisma = new PrismaClient()

function cleanSpecs(specs: Record<string, string>): Record<string, string> {
  const cleaned: Record<string, string> = {}
  const badPrefixes = ['TEKNİK', 'MODEL', 'DAHİLİ', 'AKSESUAR', 'MİNİMUM', 'ÜRÜN KODU', 'ÜRÜN ÖZELLİKLERİ',
    'Standard', '●●', 'NNN', 'III', 'YYY', 'DDD', 'TTT', 'SSS', 'PPP', 'AAA', 'HHH', 'KKK', 'FFF', 'This =',
    'Kärcher =', 'Powerful', 'Automatic', 'Easy =', 'Home =', 'TRACTION', 'Drive type', 'Working width',
    'Fresh/dirty', 'Brush contact', 'Battery |', 'Technical data']
  const garbageEndings = ['| =', '= supply', '= and', '| Battery']
  const garbageValues = ['● ●', '○ ○', '●', '○', '● | ○', 'N/A', 'na', 'Option', '|', '=', '']

  for (const [key, value] of Object.entries(specs)) {
    let k = key.trim()
    let v = value.trim()

    // Skip obviously bad keys
    if (badPrefixes.some(p => k.startsWith(p))) continue
    if (badPrefixes.some(p => k.includes(p) && k.length < 20)) continue

    // Skip bad values
    if (garbageEndings.some(e => k.endsWith(e))) continue
    if (garbageValues.includes(v) || v.length < 2) continue

    // Clean up multi-model values - take first sensible value
    v = v.split(/\s{2,}/)[0]  // Take first value before double space
    v = v.replace(/\|/g, '/')  // Replace pipe with slash
    v = v.replace(/\s+/g, ' ').trim()

    // Skip if value is just a single character or too long
    if (v.length < 2 || v.length > 80) continue

    // Clean up key names
    k = k.replace(/\s+/g, ' ')
    k = k.replace(/[\|\\/=]+$/, '').trim()
    k = k.replace(/^\W+/, '').trim()
    k = k.replace(/\b\d{2,}\b$/, '').trim()  // Remove trailing numbers

    if (k.length < 3 || k.length > 60) continue

    cleaned[k] = v
  }

  return cleaned
}

async function main() {
  const specsPath = 'scripts/output/specs_extracted.json'
  const data = JSON.parse(fs.readFileSync(specsPath, 'utf-8'))

  console.log(`🔄 Updating ${Object.keys(data).length} products...\n`)

  let updated = 0
  let failed = 0
  let totalSpecs = 0

  for (const [slug, rawSpecs] of Object.entries(data)) {
    const product = await prisma.product.findUnique({ where: { slug } })
    if (!product) {
      console.log(`  ⚠ Not found: ${slug}`)
      failed++
      continue
    }

    const specs = cleanSpecs(rawSpecs as Record<string, string>)

    let existing: Record<string, string> = {}
    try { existing = JSON.parse(product.specifications || '{}') } catch { existing = {} }

    const merged = { ...existing, ...specs }

    await prisma.product.update({
      where: { slug },
      data: { specifications: JSON.stringify(merged) },
    })

    console.log(`  ✓ ${product.name}: ${Object.keys(specs).length} specs`)
    totalSpecs += Object.keys(specs).length
    updated++
  }

  console.log(`\n✅ Updated: ${updated}, Failed: ${failed}, Total specs: ${totalSpecs}`)
  await prisma.$disconnect()
}

main().catch(console.error).finally(() => prisma.$disconnect())
