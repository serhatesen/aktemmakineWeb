import fs from 'fs'
import path from 'path'

const karcherDir = path.resolve('public/images/products/karcher')

const products = [
  { name: 'SC 2 Easyfix', category: 'buharli-temizleyici' },
  { name: 'SC 2 Deluxe', category: 'buharli-temizleyici' },
  { name: 'SC 3 Easyfix', category: 'buharli-temizleyici' },
  { name: 'SC 4 Easyfix', category: 'buharli-temizleyici' },
  { name: 'SC 5 Easyfix İron Plug', category: 'buharli-temizleyici' },
  { name: 'VCC 6 CycloneX DualControl BW', category: 'vakum' },
  { name: 'K 5 Classic', category: 'basincli-yikama' },
  { name: 'SE 5', category: 'hali-yikama' },
  { name: 'NT 70/2 Me Classic', category: 'vakum' },
  { name: 'T 7/1 Classic', category: 'vakum' },
  { name: 'T 11/1 Classic', category: 'vakum' },
  { name: 'NT 22/1 Alp', category: 'vakum' },
  { name: 'Puzzi 4/30 Classic', category: 'hali-yikama' },
  { name: 'Puzzi 8/1', category: 'hali-yikama' },
  { name: 'Puzzi 10/1 Edition', category: 'hali-yikama' },
  { name: 'RM760 Tabs', category: 'kimyasal' },
  { name: 'B 110 R Classic', category: 'supurucu' },
  { name: 'HD 5/15 C Plus', category: 'basincli-yikama' },
  { name: 'HDS 8/18 4 C', category: 'basincli-yikama' },
  { name: 'HD 9/20 Classic', category: 'basincli-yikama' },
  { name: 'KWD 3 S V-17/4/20 Anniversary', category: 'vakum' },
  { name: 'K 6 Comfort Premium', category: 'basincli-yikama' },
  { name: 'Puzzi 2/1 Bp Pack', category: 'hali-yikama' },
  { name: 'BD 35/15 C', category: 'zemin-temizleme' },
  { name: 'Puzzi 4/20', category: 'hali-yikama' },
  { name: 'BDS 43/150 C', category: 'cilalama' },
]

const categoryColors: Record<string, string> = {
  'buharli-temizleyici': '#E8F5E9',
  'vakum': '#E3F2FD',
  'hali-yikama': '#FCE4EC',
  'basincli-yikama': '#FFF3E0',
  'supurucu': '#F3E5F5',
  'zemin-temizleme': '#E0F7FA',
  'cilalama': '#FFFDE7',
  'kimyasal': '#EFEBE9',
}

function silhouette(category: string): string {
  // Simple but recognizable product silhouettes
  switch (category) {
    case 'buharli-temizleyici':
      return `<g transform="translate(320,140)">
        <rect x="30" y="120" width="50" height="280" rx="8" fill="#555"/>
        <rect x="55" y="100" width="60" height="50" rx="10" fill="#444"/>
        <rect x="70" y="70" width="30" height="40" rx="4" fill="#666"/>
        <ellipse cx="110" cy="420" rx="90" ry="20" fill="#DDD"/>
        <rect x="100" y="400" width="20" height="20" rx="3" fill="#777"/>
        <line x1="85" y1="250" x2="135" y2="250" stroke="#666" stroke-width="3"/>
        <line x1="85" y1="280" x2="135" y2="280" stroke="#666" stroke-width="3"/>
        <circle cx="85" cy="360" r="8" fill="#FFED00"/>
        <circle cx="135" cy="360" r="8" fill="#FFED00"/>
        <path d="M85 160 Q60 140 50 100" stroke="#FFED00" stroke-width="6" fill="none" stroke-linecap="round"/>
      </g>`

    case 'vakum':
      return `<g transform="translate(260,200)">
        <ellipse cx="140" cy="200" rx="100" ry="80" fill="#444"/>
        <rect x="80" y="130" width="120" height="30" rx="10" fill="#555"/>
        <circle cx="200" cy="100" r="30" fill="#333"/>
        <rect x="210" y="70" width="15" height="40" rx="4" fill="#555" transform="rotate(-20,215,90)"/>
        <path d="M80 150 Q40 200 50 300 Q80 350 140 340" stroke="#777" stroke-width="12" fill="none" stroke-linecap="round"/>
        <circle cx="270" cy="220" r="20" fill="#333"/>
        <circle cx="270" cy="220" r="12" fill="#000"/>
        <circle cx="10" cy="220" r="20" fill="#333"/>
        <circle cx="10" cy="220" r="12" fill="#000"/>
        <rect x="130" y="280" width="30" height="50" rx="5" fill="#666" transform="rotate(-15,145,305)"/>
      </g>`

    case 'hali-yikama':
      return `<g transform="translate(280,180)">
        <rect x="40" y="100" width="80" height="260" rx="15" fill="#555"/>
        <rect x="15" y="70" width="130" height="50" rx="10" fill="#444"/>
        <rect x="35" y="360" width="90" height="40" rx="8" fill="#444"/>
        <path d="M160 120 L260 120 Q280 160 260 220 L160 240 Q140 200 160 120" fill="#666"/>
        <circle cx="240" cy="180" r="25" fill="#333"/>
        <circle cx="240" cy="180" r="12" fill="#000"/>
        <line x1="100" y1="160" x2="180" y2="160" stroke="#888" stroke-width="4"/>
        <line x1="100" y1="200" x2="180" y2="200" stroke="#888" stroke-width="4"/>
        <circle cx="60" cy="440" r="12" fill="#333"/>
        <circle cx="110" cy="440" r="12" fill="#333"/>
      </g>`

    case 'basincli-yikama':
      return `<g transform="translate(250,200)">
        <rect x="60" y="120" width="180" height="200" rx="15" fill="#444"/>
        <rect x="90" y="80" width="120" height="50" rx="8" fill="#555"/>
        <rect x="100" y="90" width="100" height="30" rx="4" fill="#333"/>
        <circle cx="220" cy="260" r="30" fill="#666"/>
        <circle cx="220" cy="260" r="15" fill="#FFED00"/>
        <path d="M220 260 L280 220" stroke="#888" stroke-width="8" stroke-linecap="round"/>
        <rect x="280" y="195" width="60" height="20" rx="4" fill="#555" transform="rotate(-30,280,195)"/>
        <rect x="330" y="170" width="40" height="50" rx="5" fill="#444" transform="rotate(-30,330,170)"/>
        <line x1="355" y1="140" x2="355" y2="100" stroke="#777" stroke-width="4"/>
        <circle cx="80" cy="380" r="16" fill="#333"/>
        <circle cx="80" cy="380" r="8" fill="#555"/>
        <circle cx="200" cy="380" r="16" fill="#333"/>
        <circle cx="200" cy="380" r="8" fill="#555"/>
      </g>`

    case 'supurucu':
      return `<g transform="translate(160,140)">
        <rect x="40" y="180" width="340" height="160" rx="30" fill="#444"/>
        <rect x="60" y="140" width="180" height="50" rx="10" fill="#555"/>
        <rect x="280" y="200" width="50" height="60" rx="8" fill="#666"/>
        <rect x="320" y="160" width="30" height="50" rx="5" fill="#555"/>
        <circle cx="100" cy="380" r="22" fill="#333"/>
        <circle cx="100" cy="380" r="10" fill="#555"/>
        <circle cx="300" cy="380" r="22" fill="#333"/>
        <circle cx="300" cy="380" r="10" fill="#555"/>
        <rect x="50" y="250" width="120" height="40" rx="5" fill="#333"/>
        <circle cx="110" cy="180" r="25" fill="#333" opacity="0.5"/>
      </g>`

    case 'zemin-temizleme':
      return `<g transform="translate(240,160)">
        <rect x="30" y="180" width="120" height="40" rx="10" fill="#555"/>
        <rect x="20" y="130" width="200" height="60" rx="12" fill="#444"/>
        <rect x="70" y="60" width="100" height="80" rx="8" fill="#555"/>
        <rect x="80" y="20" width="80" height="50" rx="6" fill="#666"/>
        <rect x="90" y="5" width="60" height="20" rx="4" fill="#777"/>
        <rect x="230" y="150" width="80" height="40" rx="8" fill="#333"/>
        <rect x="240" y="120" width="60" height="40" rx="5" fill="#555"/>
        <circle cx="50" cy="260" r="16" fill="#333"/>
        <circle cx="50" cy="260" r="8" fill="#555"/>
        <circle cx="180" cy="260" r="16" fill="#333"/>
        <circle cx="180" cy="260" r="8" fill="#555"/>
        <rect x="30" y="225" width="160" height="4" rx="2" fill="#555"/>
      </g>`

    case 'cilalama':
      return `<g transform="translate(300,200)">
        <circle cx="100" cy="240" r="70" fill="#555"/>
        <circle cx="100" cy="240" r="50" fill="#FFED00" opacity="0.3"/>
        <circle cx="100" cy="240" r="30" fill="#666"/>
        <rect x="85" y="80" width="30" height="120" rx="6" fill="#555"/>
        <rect x="70" y="50" width="60" height="40" rx="8" fill="#444"/>
        <rect x="60" y="20" width="80" height="40" rx="10" fill="#666"/>
        <rect x="75" y="5" width="50" height="20" rx="4" fill="#777"/>
        <circle cx="100" cy="310" r="8" fill="#333"/>
        <line x1="100" y1="160" x2="100" y2="190" stroke="#888" stroke-width="3"/>
      </g>`

    case 'kimyasal':
      return `<g transform="translate(300,200)">
        <rect x="60" y="120" width="100" height="200" rx="15" fill="#444"/>
        <rect x="50" y="80" width="120" height="50" rx="10" fill="#555"/>
        <rect x="65" y="90" width="90" height="30" rx="5" fill="#333"/>
        <text x="110" y="112" text-anchor="middle" font-family="Arial" font-size="14" fill="#FFED00" font-weight="bold">RM 760</text>
        <line x1="80" y1="140" x2="140" y2="140" stroke="#FFED00" stroke-width="3"/>
        <line x1="80" y1="160" x2="140" y2="160" stroke="#888" stroke-width="2"/>
        <line x1="80" y1="180" x2="140" y2="180" stroke="#888" stroke-width="2"/>
        <line x1="80" y1="200" x2="140" y2="200" stroke="#888" stroke-width="2"/>
        <rect x="70" y="220" width="80" height="30" rx="8" fill="#FFED00" opacity="0.7"/>
        <text x="110" y="242" text-anchor="middle" font-family="Arial" font-size="12" fill="#231F20" font-weight="bold">TABS</text>
      </g>`

    default:
      return ''
  }
}

function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/ä/g, 'a').replace(/ü/g, 'u').replace(/ö/g, 'o')
    .replace(/ı/g, 'i').replace(/ğ/g, 'g').replace(/ş/g, 's').replace(/ç/g, 'c')
    .replace(/[/|\\]/g, '-')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function generateSVG(name: string, category: string): string {
  const bg = categoryColors[category] || '#F5F5F5'
  const lines = name.split(' ')
  const mid = Math.ceil(lines.length / 2)
  const line1 = lines.slice(0, mid).join(' ')
  const line2 = lines.slice(mid).join(' ')

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 800">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${bg}"/>
      <stop offset="100%" stop-color="${bg}" stop-opacity="0.4"/>
    </linearGradient>
  </defs>
  <rect width="800" height="800" fill="url(#bg)" rx="0"/>
  <rect y="680" width="800" height="120" fill="#FFED00"/>
  <rect y="680" width="800" height="5" fill="#231F20"/>
  ${silhouette(category)}
  <text x="400" y="750" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="900" font-size="32" fill="#231F20" letter-spacing="2">KÄRCHER</text>
  <text x="400" y="600" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="800" font-size="36" fill="#231F20" letter-spacing="-0.5">${line1}</text>
  ${line2 ? `<text x="400" y="645" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="600" font-size="28" fill="#666">${line2}</text>` : ''}
</svg>`
}

let count = 0
for (const p of products) {
  const svg = generateSVG(p.name, p.category)
  const filename = slugify(p.name) + '.svg'
  fs.writeFileSync(path.join(karcherDir, filename), svg)
  count++
}

console.log(`✅ ${count} Kärcher SVG images generated with silhouettes`)
