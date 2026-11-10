import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

interface SeoContent {
  metaTitle: string
  metaDescription: string
  h1: string
  h2: string
  description: string
  schemaJsonLd?: string
  aeoQa?: string
  internalLinks: string
}

const GEO_MENTION = 'Aktem Makine olarak Gebze, Kocaeli, İstanbul, Tuzla ve Türkiye geneline satış, servis ve kiralama hizmeti sunmaktayız.'

function buildInternalLinks(slug: string, relatedSlugs: string[]): string {
  return JSON.stringify(relatedSlugs.map(s => ({ anchor: '', url: `/urun/${s}`, productSlug: s })))
}

function buildProductSchema(name: string, description: string, brand: string, category: string, faq: { q: string; a: string }[]): string {
  const schema: any = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description,
    brand: { '@type': 'Brand', name: brand },
    category,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      businessFunction: 'https://purl.org/goodrelations/v1#ProvideService',
      seller: {
        '@type': 'LocalBusiness',
        name: 'Aktem Makine',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Gebze',
          addressRegion: 'Kocaeli',
          addressCountry: 'TR',
        },
        telephone: '+905016422022',
      },
    },
  }

  if (faq.length > 0) {
    schema.mainEntity = {
      '@type': 'FAQPage',
      mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    }
  }

  return JSON.stringify(schema)
}

// ──────────────────────────────────────────────
// T1 HERO ÜRÜNLER (9 adet)
// ──────────────────────────────────────────────

const T1_PRODUCTS: Record<string, SeoContent> = {

  // ── Basınçlı Yıkama ──
  'karcher-hds-8-18-4-c': {
    metaTitle: 'Kärcher HDS 8/18 4 C Sıcak Su Basınçlı Yıkama | Fiyat Teklifi | Aktem Makine',
    metaDescription: 'Kärcher HDS 8/18 4 C sıcak su basınçlı yıkama makinesi. 180 bar, 800 L/s debi, 4 zamanlı motor. Endüstriyel yağ ve kir çözme için profesyonel çözüm. Gebze ve Türkiye geneli satış, hemen teklif alın.',
    h1: 'Kärcher HDS 8/18 4 C Sıcak Su Basınçlı Yıkama Makinesi',
    h2: 'Teknik Özellikler\nÇalışma Prensibi ve Avantajları\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif ve Servis Hizmetimiz',
    description: `Kärcher HDS 8/18 4 C, endüstriyel temizlikte en zorlu yağ, gres ve inatçı kirleri çözmek için tasarlanmış profesyonel sıcak su basınçlı yıkama makinesidir. 180 bar çalışma basıncı ve saatte 800 litre su debisi ile ağır sanayi temizliğinde benzersiz performans sunar.

HDS 8/18 4 C, 4 zamanlı benzinli motoru sayesinde elektrik şebekesinden bağımsız olarak sahada, şantiyede ve uzak lokasyonlarda kullanılabilir. Sıcak su özelliği, yağ ve gres gibi soğuk suyla çözülemeyen kirleticileri yüksek sıcaklıkta parçalayarak temizlik süresini yarıya indirir.

Eco modu ile yakıt tüketimini optimize eden bu model, servis kolaylığı için geniş kapaklı gövde tasarımına sahiptir. Entegre yakıt ve deterjan tankları ile uzun süreli kesintisiz çalışma imkanı sunar.

${GEO_MENTION}
HDS 8/18 4 C modeli özellikle inşaat ekipmanları, iş makineleri, tarım araçları, konveyör sistemleri ve endüstriyel mutfak temizliğinde tercih edilmektedir. Aktem Makine güvencesiyle satış, yedek parça ve servis desteği sağlamaktayız.`,
    aeoQa: JSON.stringify([
      { q: 'Kärcher HDS 8/18 4 C ile soğuk su (HD) arasındaki fark nedir?', a: 'HDS sıcak su üreterek yağ ve gresi çözer. HD soğuk su ile çalışır. HDS modelleri, özellikle motor blokları, şasi, endüstriyel mutfak ekipmanları gibi ağır yağlı yüzeylerde HD\'ye göre %40-60 daha hızlı temizlik sağlar.' },
      { q: 'Kärcher HDS 8/18 4 C saatte kaç litre su harcar?', a: 'Saatte maksimum 800 litre su debisine sahiptir. Eco modda bu değer yaklaşık 500-600 L/saat seviyesine düşer. Su giriş basıncı ve kullanılan meme tipine göre değişiklik gösterebilir.' },
      { q: 'HDS 8/18 4 C hangi alanlarda kullanılır?', a: 'İnşaat makineleri temizliği, tarım araçları, kamyon filosu, belediye araçları, konveyör bantlar, endüstriyel mutfak davlumbazları ve ağır sanayi tesislerinde kullanılır.' },
      { q: 'Gebze\'de Kärcher HDS 8/18 sıcak su yıkama servisi var mı?', a: 'Evet, Aktem Makine olarak Gebze merkezli teknik servisimiz ile HDS 8/18 4 C modeli için yedek parça, periyodik bakım ve onarım hizmeti vermekteyiz. Kocaeli, İstanbul ve Tuzla bölgesine yerinde servis sağlıyoruz.' },
      { q: 'Kärcher HDS 8/18 4 C fiyatı nedir?', a: 'HDS 8/18 4 C için güncel fiyat teklifi almak üzere 0501 642 20 22 numaralı telefondan veya info@aktemmakine.com adresinden bizimle iletişime geçebilirsiniz. Kurulum ve eğitim hizmeti fiyata dahildir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-hds-8-18-4-c', ['karcher-hd-9-20-classic', 'karcher-hd-5-15-c-plus', 'karcher-k-5-classic', 'karcher-k-6-comfort-premium']),
  },

  'karcher-k-5-classic': {
    metaTitle: 'Kärcher K 5 Classic Basınçlı Yıkama | Ev ve Hobi | Aktem Makine',
    metaDescription: 'Kärcher K 5 Classic ev tipi basınçlı yıkama makinesi. 145 bar, 500 L/s debi. Araba, bahçe, balkon temizliği için ideal. Gebze ve Türkiye geneli yetkili satış. Hemen teklif alın.',
    h1: 'Kärcher K 5 Classic Basınçlı Yıkama Makinesi',
    h2: 'Teknik Özellikler\nNeden K 5 Classic?\nKullanım Alanları\nSıkça Sorulan Sorular\nFiyat ve Satın Alma',
    description: `Kärcher K 5 Classic, ev ve hobi kullanımı için tasarlanmış, Alman mühendisliğinin en çok tercih edilen basınçlı yıkama modellerinden biridir. 145 bar çalışma basıncı ve saatte 500 litre su debisi ile araba yıkamadan bahçe mobilyalarına kadar geniş bir kullanım yelpazesi sunar.

Su soğutmalı motor teknolojisi sayesinde uzun ömürlü kullanım vaat eden K 5 Classic, Vario Power meme ve Dirt Blaster (çamur kazıyıcı) püskürtme çubuğu ile birlikte gelir. Hızlı Bağlantı (Quick Connect) sistemi sayesinde tetik tabancasının takılıp çıkarılması son derece pratiktir.

Entegre deterjan tankı sayesinde kimyasal uygulama kolaylığı sağlar. Kompakt tasarımı ve taşıma kolu ile kolay depolama imkanı sunan bu model, ev kullanıcısı için en ideal başlangıç seviyesi basınçlı yıkama makinesidir.

${GEO_MENTION}
K 5 Classic, özellikle otomobil, motosiklet, karavan, bisiklet, bahçe mobilyası, balkon zeminleri ve dış cephe temizliğinde etkili sonuç verir.`,
    aeoQa: JSON.stringify([
      { q: 'Kärcher K 5 Classic araba yıkamak için uygun mu?', a: 'Evet, K 5 Classic 145 bar basıncı ile araba yıkamak için idealdir. Ancak boyaya zarar vermemek için en az 30 cm mesafeden ve Vario Power meme ile düşük basınçta kullanılması önerilir. Araç şampuanı deterjan tankına eklenebilir.' },
      { q: 'Kärcher K 5 Classic ile K 6 Comfort Premium arasındaki fark nedir?', a: 'K 5 Classic 145 bar, K 6 Comfort Premium 155 bar çalışma basıncına sahiptir. K 6 ayrıca daha uzun hortum (10m vs 8m), daha büyük su debisi (550 vs 500 L/s) ve entegre hortum tamburuna sahiptir. Ev kullanımı için çoğu durumda K 5 yeterlidir.' },
      { q: 'K 5 Classic kış aylarında donarsa ne yapmalıyım?', a: 'K 5 Classic\'in donmaya karşı korunması için kış aylarında su tamamen boşaltılmalı ve donma koruma solüsyonu kullanılmalıdır. Kullanılmadığı zamanlarda iç mekanda muhafaza edilmesi önerilir.' },
      { q: 'Kärcher K 5 Classic fiyatı ne kadar?', a: 'Güncel K 5 Classic fiyatı için Aktem Makine olarak 0501 642 20 22 numaralı telefondan veya web sitemizdeki teklif formundan bize ulaşabilirsiniz. Türkiye geneli kargo ile ürün teslimatı yapmaktayız.' },
      { q: 'Gebze\'de Kärcher yedek parça ve servis hizmeti veriyor musunuz?', a: 'Evet, Aktem Makine olarak Gebze merkez ofisimizde tüm Kärcher basınçlı yıkama modelleri için orijinal yedek parça, bakım ve onarım hizmeti vermekteyiz. Kocaeli ve çevre illere yerinde servis desteği sağlıyoruz.' },
    ]),
    internalLinks: buildInternalLinks('karcher-k-5-classic', ['karcher-k-6-comfort-premium', 'karcher-hd-5-15-c-plus', 'karcher-hds-8-18-4-c']),
  },

  'karcher-k-6-comfort-premium': {
    metaTitle: 'Kärcher K 6 Comfort Premium Basınçlı Yıkama | Aktem Makine',
    metaDescription: 'Kärcher K 6 Comfort Premium 155 bar basınçlı yıkama. 550 L/s debi, 10 m hortum, entegre tambur. Ev ve hobi için üst seviye model. Türkiye geneli yetkili satış.',
    h1: 'Kärcher K 6 Comfort Premium Basınçlı Yıkama Makinesi',
    h2: 'Teknik Özellikler\nK 5\'ten Farkları\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher K 6 Comfort Premium, ev ve hobi kullanımında en üst segment basınçlı yıkama makinesidir. 155 bar çalışma basıncı ve saatte 550 litre su debisi ile K 5 Classic\'e göre daha güçlü performans sunar.

Bu modelin en büyük avantajı entegre hortum tamburu ve 10 metrelik yüksek basınç hortumudur. Kullanım sonrası hortumun dolaşmadan saklanmasını sağlayan bu özellik, kullanıcı konforunu üst seviyeye çıkarır.

Su soğutmalı sessiz motor, Vario Power meme, Dirt Blaster çamur kazıyıcı ve Plug&Clean deterjan sistemi ile birlikte gelen K 6 Comfort Premium, otomobil, karavan, bahçe, teras ve dış cephe temizliği için profesyonel sonuçlar üretir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'Kärcher K 6 Comfort Premium teras temizliği için uygun mu?', a: 'Evet, K 6 Comfort Premium 155 bar basıncı ve Dirt Blaster püskürtme çubuğu ile teras, kaldırım ve taş zeminlerdeki yosun, küf ve inatçı kirleri etkili şekilde temizler. Geniş alanlar için T-Racer yüzey temizleme aparatı önerilir (ayrı satılır).' },
      { q: 'K 6 Comfort Premium su tüketimi ne kadar?', a: '220-550 L/saat aralığında su debisine sahiptir. Kullanılan meme tipine ve basınç ayarına bağlı olarak su tüketimi değişir. Eco modda en düşük seviyede su harcar.' },
      { q: 'K 6 Comfort Premium ile kova su kullanabilir miyim?', a: 'Hayır, K 6 Comfort Premium ve diğer Kärcher basınçlı yıkamalar doğrudan musluk suyuna bağlanmalıdır. Şebeke suyu basıncı olmadan çalışmaz. Depo suyundan beslenen modeller için K 7 serisini öneririz.' },
    ]),
    internalLinks: buildInternalLinks('karcher-k-6-comfort-premium', ['karcher-k-5-classic', 'karcher-hd-5-15-c-plus', 'karcher-hds-8-18-4-c']),
  },

  'karcher-hd-9-20-classic': {
    metaTitle: 'Kärcher HD 9/20 Classic Soğuk Su Basınçlı Yıkama | Endüstriyel | Aktem Makine',
    metaDescription: 'Kärcher HD 9/20 Classic profesyonel soğuk su basınçlı yıkama. 200 bar, 900 L/s debi. Sanayi ve ticari kullanım için. Gebze\'de yetkili satış ve servis.',
    h1: 'Kärcher HD 9/20 Classic Soğuk Su Basınçlı Yıkama Makinesi',
    h2: 'Teknik Özellikler\nEndüstriyel Avantajları\nKullanım Alanları\nSıkça Sorulan Sorular\nFiyat Teklifi',
    description: `Kärcher HD 9/20 Classic, endüstriyel ve ticari kullanım için tasarlanmış yüksek performanslı soğuk su basınçlı yıkama makinesidir. 200 bar çalışma basıncı ve saatte 900 litre su debisi ile ağır kir ve tortuları hızlıca temizler.

Üç pistonlu eksenel pompası ve pirinç silindir kafası sayesinde son derece dayanıklı olan bu model, zorlu çalışma koşullarında uzun ömürlü kullanım vaat eder. Sağlam çelik şasi ve büyük tekerlekleri ile şantiye ortamında dahi kolayca taşınabilir.

Otomatik basınç tahliye sistemi, makine kapalıyken bile sistem basıncını düşürerek pompa ömrünü uzatır. Deterjan enjeksiyonlu versiyonu (HD 9/20 Classic) ile kimyasal uygulama yapabilirsiniz.

${GEO_MENTION}
Özellikle inşaat, nakliye, belediye, tarım ve gıda sektörlerinde tercih edilen HD 9/20 Classic, filo temizliği ve büyük yüzeylerin hızlı yıkanması için idealdir.`,
    aeoQa: JSON.stringify([
      { q: 'Kärcher HD 9/20 Classic hangi sektörler için uygundur?', a: 'İnşaat, nakliye, belediye, tarım, gıda üretim tesisleri, maden ve çimento fabrikaları gibi ağır sanayi sektörleri için idealdir. 200 bar basıncı ile beton kalıpları, iş makineleri ve ağır vasıta temizliğinde kullanılır.' },
      { q: 'HD 9/20 Classic ile HDS 8/18 arasındaki fark nedir?', a: 'HD 9/20 Classic soğuk su ile çalışırken, HDS 8/18 sıcak su üretir. HD modelleri genel kir ve toz temizliğinde yeterlidir. HDS, yağ ve gres gibi sıcaklıkla çözülebilen kirleticiler için tercih edilir. HD 9/20 daha yüksek basınç (200 vs 180 bar) sunar.' },
      { q: 'Gebze Tuzla bölgesinde HD 9/20 Classic servisi veriyor musunuz?', a: 'Evet, Aktem Makine olarak Gebze\'de bulunan servis merkezimizle HD 9/20 Classic ve tüm Kärcher modelleri için bakım, yedek parça ve onarım hizmeti vermekteyiz.' },
    ]),
    internalLinks: buildInternalLinks('karcher-hd-9-20-classic', ['karcher-hds-8-18-4-c', 'karcher-hd-5-15-c-plus', 'karcher-k-5-classic', 'karcher-k-6-comfort-premium']),
  },

  // ── Zemin Temizleme ──
  'karcher-bd-35-15-c': {
    metaTitle: 'Kärcher BD 35/15 C Zemin Temizleme Scrubber | Fiyat | Aktem Makine',
    metaDescription: 'Kärcher BD 35/15 C akülü zemin temizleme makinesi. 35 cm temizlik genişliği, 15 L tank. Küçük ve orta alanlar için manevra kabiliyeti yüksek scrubber. Gebze satış ve servis.',
    h1: 'Kärcher BD 35/15 C Zemin Temizleme Makinesi (Scrubber)',
    h2: 'Teknik Özellikler\nÇalışma Prensibi\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif ve Servis',
    description: `Kärcher BD 35/15 C, kompakt tasarımı ve yüksek manevra kabiliyeti ile küçük ve orta ölçekli alanların günlük zemin temizliği için tasarlanmış akülü scrubber kurutucudur. 35 cm disk fırça genişliği ve 15 litre temiz su / 17 litre kirli su tank kapasitesiyle restoran, kafe, ofis ve perakende alanlarında profesyonel sonuç verir.

Tek geçişte fırçalama, yıkama ve vakumlama (kurutma) işlemlerini aynı anda gerçekleştirir. Kullanıcı, manuel paspaslamaya kıyasla %60 daha hızlı ve %80 daha hijyenik temizlik elde eder. Akülü çalışması sayesinde kablosuz ve sessiz kullanım imkanı sunar.

Ergonomik katlanabilir gidonu ve hafif yapısıyla (39 kg) tek kişi tarafından kolayca taşınabilir. Eksantrik disk fırça sistemi, köşe ve kenar temizliğinde maksimum verim sağlar.

${GEO_MENTION}
BD 35/15 C; AVM, havalimanı, okul, hastane, otel ve restoran zincirlerinde yaygın olarak kullanılmaktadır.`,
    aeoQa: JSON.stringify([
      { q: 'Kärcher BD 35/15 C ile BDS 43/150 C arasındaki fark nedir?', a: 'BD 35/15 C bir zemin yıkama ve kurutma makinesidir (scrubber). BDS 43/150 C ise zemin cilalama ve parlatma makinesidir (burnisher). BD modelleri günlük temizlik için, BDS modelleri periyodik bakım ve cila yenileme için kullanılır.' },
      { q: 'BD 35/15 C bir şarjla ne kadar alan temizler?', a: 'Ortalama 300-400 m²/saat teorik temizleme kapasitesine sahiptir. Jel akü ile yaklaşık 2-2,5 saat kesintisiz çalışma süresi sunar. Pratikte zemin tipi, kir seviyesi ve operatör hızına bağlı olarak değişir.' },
      { q: 'BD 35/15 C hangi zemin tiplerinde kullanılır?', a: 'Epoksi, PVC, seramik, karo, mermer, beton ve linolyum gibi sert zeminlerde güvenle kullanılır. Doğru fırça ve pad seçimi ile her zemin tipine uyum sağlar.' },
      { q: 'Kärcher BD 35/15 C için yedek parça ve servis Gebze\'de var mı?', a: 'Evet, Aktem Makine olarak BD 35/15 C için orijinal fırça, silecek lastiği, akü ve tüm yedek parçaları stoklarımızda bulundurmaktayız. Gebze ve çevre illere yerinde servis hizmeti sağlıyoruz.' },
      { q: 'BD 35/15 C fiyatı ne kadar?', a: 'BD 35/15 C için güncel fiyat teklifi ve demo talebi için 0501 642 20 22\'den bize ulaşabilirsiniz. Kurulum ve operatör eğitimi ücretsizdir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-bd-35-15-c', ['karcher-bds-43-150-c', 'karcher-b-110-r-classic']),
  },

  // ── Halı Yıkama ──
  'karcher-puzzi-10-1-edition': {
    metaTitle: 'Kärcher Puzzi 10/1 Edition Halı Yıkama Makinesi | Profesyonel | Aktem Makine',
    metaDescription: 'Kärcher Puzzi 10/1 Edition profesyonel spray ekstraksiyon halı yıkama makinesi. 10 L temiz su, 9 L kirli su tankı. Otel ve ticari kullanım için ideal. Yetkili satış.',
    h1: 'Kärcher Puzzi 10/1 Edition Halı Yıkama Makinesi',
    h2: 'Teknik Özellikler\nSpray Ekstraksiyon Teknolojisi\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif ve Demo',
    description: `Kärcher Puzzi 10/1 Edition, profesyonel halı ve döşeme temizliği için geliştirilmiş en üst seviye spray ekstraksiyon makinesidir. 10 litre temiz su ve 9 litre kirli su tank kapasitesiyle otel, restoran, ofis ve temizlik firmalarının vazgeçilmez ekipmanıdır.

Spray ekstraksiyon teknolojisi; temiz su ve deterjanı yüksek basınçla halı liflerine püskürtür, aynı anda güçlü vakum ile kirli suyu geri çeker. Bu sayede halı derinlemesine temizlenir ve hızlı kuruma sağlanır.

Puzzi 10/1 Edition, entegre ısıtıcı sistemi sayesinde sıcak su ile çalışarak leke çıkarma performansını artırır. Pratik tank sökme sistemi ile temiz ve kirli su tankları kolayca doldurulup boşaltılır.

${GEO_MENTION}
Özellikle otel zincirleri, halı yıkama firmaları, ofis binaları ve etkinlik salonlarında profesyonel halı bakımı için tercih edilmektedir.`,
    aeoQa: JSON.stringify([
      { q: 'Kärcher Puzzi 10/1 Edition saatte kaç metrekare halı yıkar?', a: 'Teorik temizleme kapasitesi 25-35 m²/saattir. Pratikte kirlilik seviyesi, halı tipi ve operatör deneyimine bağlı olarak değişir. Derinlemesine temizlik için 20-25 m²/saat, bakım temizliği için 30-40 m²/saat verim alınabilir.' },
      { q: 'Puzzi 10/1 Edition ile Puzzi 8/1 farkı nedir?', a: 'Puzzi 10/1 daha büyük tank kapasitesi (10 L vs 8 L) ve daha yüksek vakum gücü (74 L/s vs 71 L/s) sunar. Ayrıca Puzzi 10/1 Edition\'da entegre ısıtıcı standart gelir. Daha büyük alanlar ve profesyonel firmalar için 10/1 Edition önerilir.' },
      { q: 'Puzzi 10/1 ile araba koltuğu yıkanır mı?', a: 'Evet, uygun el başlığı ile araç koltukları, araba iç döşemeleri ve koltuk minderleri temizlenebilir. Ancak aşırı ıslatmamaya dikkat edilmelidir. Kärcher\'in özel araç içi temizlik kimyasalları ile kullanılması önerilir.' },
      { q: 'Gebze ve İstanbul\'da Puzzi 10/1 Edition kiralama hizmetiniz var mı?', a: 'Evet, Aktem Makine olarak Puzzi 10/1 Edition dahil tüm halı yıkama makinelerimizi günlük ve haftalık kiralama seçenekleriyle sunmaktayız. Gebze, Kocaeli, İstanbul ve Tuzla bölgesine teslimat yapılmaktadır.' },
      { q: 'Puzzi 10/1 Edition fiyatı nedir?', a: 'Güncel Puzzi 10/1 Edition fiyatı ve ödeme seçenekleri için 0501 642 20 22\'den satış ekibimizle iletişime geçebilirsiniz. Kurulum ve kullanım eğitimi ücretsizdir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-puzzi-10-1-edition', ['karcher-puzzi-8-1', 'karcher-puzzi-4-30-classic', 'karcher-se-5']),
  },

  // ── Süpürücü ──
  'karcher-b-110-r-classic': {
    metaTitle: 'Kärcher B 110 R Classic Akülü Ride-On Süpürücü | Endüstriyel | Aktem Makine',
    metaDescription: 'Kärcher B 110 R Classic binicili akülü süpürücü. 110 cm süpürme genişliği, 14000 m²/s kapasite. Fabrika ve depo temizliği için profesyonel çözüm. Gebze yetkili satış.',
    h1: 'Kärcher B 110 R Classic Binicili Akülü Süpürücü',
    h2: 'Teknik Özellikler\nRide-On Avantajları\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif ve Demo',
    description: `Kärcher B 110 R Classic, endüstriyel tesisler için tasarlanmış yüksek kapasiteli binicili (ride-on) akülü süpürme makinesidir. 110 cm süpürme genişliği ve saatte 14.000 m² teorik temizleme kapasitesiyle büyük alanların süpürme işlemini benzersiz bir hızda gerçekleştirir.

Silindirik fırça ve yan süpürge sistemi sayesinde hem ince tozu hem de iri partikülleri (taş, talaş, vida, cam kırığı) aynı anda toplar. Elektronik filtre temizleme sistemi, süpürme performansının sürekli yüksek kalmasını sağlar.

Operatör konforu için tasarlanmış ergonomik sürücü koltuğu ve hidrolik direksiyon sistemi ile uzun vardiyalarda dahi yorulmadan çalışma imkanı sunar. 80 litre atık haznesi, sık sık boşaltma ihtiyacını ortadan kaldırır.

${GEO_MENTION}
B 110 R Classic; fabrika üretim sahaları, depolar, otoparklar, lojistik merkezler, AVM otoparkları ve belediye açık alanlarında yaygın olarak kullanılmaktadır.`,
    aeoQa: JSON.stringify([
      { q: 'Kärcher B 110 R Classic bir şarjla ne kadar alan süpürür?', a: 'Bir tam şarjla yaklaşık 4-5 saat çalışma süresi sunar. Teorik kapasitesi 14.000 m²/saattir. Pratikte zemin tipi, kir yoğunluğu ve operatör hızına bağlı olarak 8.000-12.000 m²/saat verim alınır.' },
      { q: 'B 110 R Classic hangi zeminlerde kullanılır?', a: 'Beton, asfalt, epoksi kaplı zeminler, endüstriyel parke ve çimento yüzeylerde kullanıma uygundur. Islak zeminlerde kullanımı önerilmez — ıslak zemin için scrubber (BD serisi) tercih edilmelidir.' },
      { q: 'Süpürücü mü scrubber mı almalıyım?', a: 'Kuru toz, talaş ve iri partikül temizliği için süpürücü (B serisi); yağ, sıvı döküntü ve hijyenik yıkama için scrubber (BD serisi) tercih edilmelidir. Çoğu endüstriyel tesiste her iki makine de gereklidir.' },
      { q: 'B 110 R Classic için Gebze\'de servis ve yedek parça bulabilir miyim?', a: 'Evet, Aktem Makine olarak B 110 R Classic için orijinal yedek parça (fırça, silecek, akü, filtre) stoklarımızda mevcuttur. Gebze merkezimizden periyodik bakım ve acil onarım hizmeti sağlıyoruz.' },
      { q: 'B 110 R Classic fiyatı ve kiralama seçenekleri nelerdir?', a: 'Güncel satış fiyatı, kiralama seçenekleri ve demo randevusu için 0501 642 20 22\'den bizimle iletişime geçebilirsiniz. Kurumsal firmalara özel ödeme koşulları sunmaktayız.' },
    ]),
    internalLinks: buildInternalLinks('karcher-b-110-r-classic', ['karcher-bd-35-15-c', 'karcher-bds-43-150-c']),
  },

  // ── Cilalama ──
  'karcher-bds-43-150-c': {
    metaTitle: 'Kärcher BDS 43/150 C Zemin Cilalama Makinesi | Parlatma | Aktem Makine',
    metaDescription: 'Kärcher BDS 43/150 C zemin cilalama ve parlatma makinesi. 43 cm disk genişliği, 1500 devir/dk. Mermer, PVC, epoksi zemin bakımı için. Gebze satış.',
    h1: 'Kärcher BDS 43/150 C Zemin Cilalama ve Parlatma Makinesi',
    h2: 'Teknik Özellikler\nCilalama vs Yıkama Farkı\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher BDS 43/150 C, profesyonel zemin bakımı için tasarlanmış tek diskli cilalama ve parlatma makinesidir. 43 cm çalışma genişliği ve 1500 devir/dakika dönüş hızı ile mermer, PVC, epoksi ve parke zeminlerde üstün parlaklık ve koruma sağlar.

Yüksek devirli (high-speed burnisher) çalışma prensibi sayesinde zemin yüzeyinde ısı oluşturarak cila moleküllerini aktive eder, böylece ayna gibi bir parlaklık elde edilir. Bu işlem aynı zamanda zemin yüzeyini mikro çizilmelere karşı korur.

Katlanabilir gidonu, ayarlanabilir devir kontrolü ve sessiz çalışma özelliği ile kullanıcı dostu bir deneyim sunar. Makine ile birlikte pad sürücüsü gelir; pad ve cila kimyasalı ayrıca seçilmelidir.

${GEO_MENTION}
BDS 43/150 C özellikle otel lobileri, AVM zeminleri, ofis binaları, hastane koridorları ve showroom alanlarında periyodik zemin bakım programlarının vazgeçilmez ekipmanıdır.`,
    aeoQa: JSON.stringify([
      { q: 'BDS 43/150 C hangi zeminlerde kullanılır?', a: 'Mermer, granit, PVC, linolyum, epoksi ve cilalı beton zeminlerde kullanıma uygundur. Ahşap parke zeminlerde düşük devirde ve uygun pad ile dikkatli kullanılmalıdır.' },
      { q: 'Cilalama makinesi ile scrubber (BD serisi) arasındaki fark nedir?', a: 'Scrubber (BD) zemin yıkayıp kurutur, günlük temizlik içindir. Cilalama makinesi (BDS) zemin parlatır ve cila yeniler, periyodik bakım içindir. Birbirini tamamlayan makinelerdir — scrubber ile temizlenen zemin BDS ile parlatılır.' },
      { q: 'BDS 43/150 C için hangi pad ve kimyasal kullanılmalı?', a: 'Zemin tipine göre: mermer için beyaz pad + kristalize cila, PVC için kırmızı pad + su bazlı cila, epoksi için siyah pad + aşındırıcı temizleyici önerilir. Detaylı danışmanlık için Aktem Makine teknik ekibine danışabilirsiniz.' },
      { q: 'BDS 43/150 C fiyatı ve kiralama seçenekleri nelerdir?', a: 'Güncel fiyat ve kiralama seçenekleri için 0501 642 20 22\'den bize ulaşabilirsiniz. Makine ile birlikte pad ve kimyasal başlangıç paketi fiyata dahildir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-bds-43-150-c', ['karcher-bd-35-15-c', 'karcher-b-110-r-classic']),
  },

  // ── Buharlı Temizleyici ──
  'karcher-sc-5-easyfix-i-ron-plug': {
    metaTitle: 'Kärcher SC 5 EasyFix İron Plug Buharlı Temizleyici | Aktem Makine',
    metaDescription: 'Kärcher SC 5 EasyFix İron Plug buharlı temizleyici. 4.2 bar basınç, ütü başlığı dahil. Hijyenik kimyasalsız temizlik. Ev ve ticari kullanım için. Gebze satış.',
    h1: 'Kärcher SC 5 EasyFix İron Plug Buharlı Temizleyici',
    h2: 'Teknik Özellikler\nBuharlı Temizlik Avantajları\nEasyFix ve İron Plug\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher SC 5 EasyFix İron Plug, buharlı temizlik teknolojisinin en üst modelidir. 4.2 bar buhar basıncı ile hijyenik ve kimyasal kullanmadan derinlemesine temizlik sağlar. İron Plug (ütü başlığı) özelliği sayesinde aynı makine ile hem zemin hem de kıyafet ütüleme yapabilirsiniz.

EasyFix sistemi, mikrofiber zemin bezinin cırt cırt ile kolayca takılıp çıkarılmasını sağlar — ayakla pratik değiştirme imkanı sunar. Sürekli buhar dolumu yapılabilen çıkarılabilir su tankı, kesintisiz çalışma avantajı sağlar.

Kärcher SC 5, 3.2 kW ısıtma gücü ile sadece 3 dakikada buhar üretmeye hazır hale gelir. Entegre kireç çözme kartuşu sayesinde kireçli su kullanıldığında dahi cihaz performansı korunur.

${GEO_MENTION}
SC 5 EasyFix, %99.99 bakteri ve virüs eliminasyonu ile özellikle ev, ofis, restoran ve sağlık sektöründe hijyenik temizlik çözümü sunar.`,
    aeoQa: JSON.stringify([
      { q: 'Kärcher SC 5 EasyFix İron Plug buharlı temizleyici ne işe yarar?', a: 'Sert zeminleri (fayans, seramik, mermer, PVC) buhar gücüyle temizler ve hijyenize eder. İron Plug ütü başlığı ile kıyafet ve perde ütüleme yapar. Aparatlarla mutfak, banyo, pencere ve mobilya temizliğinde kullanılır. Kimyasal deterjan gerektirmez.' },
      { q: 'SC 5 EasyFix ile SC 4 EasyFix arasındaki fark nedir?', a: 'SC 5 daha yüksek buhar basıncına (4.2 vs 3.5 bar) ve daha büyük su tankına (1.5 L vs 0.5 L + sürekli dolum) sahiptir. SC 5\'te İron Plug ütü başlığı standarttır, SC 4\'te opsiyoneldir. Daha yoğun kullanım için SC 5 önerilir.' },
      { q: 'Buharlı temizleyici kireçlenmesi nasıl önlenir?', a: 'SC 5 EasyFix entegre kireç çözme kartuşu ile kireçlenmeyi önler. Sert su bölgelerinde kartuş daha sık değiştirilmelidir. Düzenli olarak cihazın kireç temizleme programı çalıştırılmalıdır. Kartuş değişim süresi yaklaşık 6 ayda birdir.' },
      { q: 'Buharlı temizleyici hangi zeminlerde kullanılmaz?', a: 'Laminat parke, ahşap zemin ve hassas yüzeylerde buhar doğrudan kullanılmamalıdır. Bu yüzeyler için düşük buhar ayarı veya kuru mikrofiber bez ile silme önerilir. Mühürsüz doğal taş zeminlerde de dikkatli kullanılmalıdır.' },
      { q: 'SC 5 EasyFix fiyatı ve garanti süresi nedir?', a: 'SC 5 EasyFix İron Plug için güncel fiyat teklifi almak üzere 0501 642 20 22\'den bize ulaşabilirsiniz. Tüm Kärcher ürünlerimiz 2 yıl Aktem Makine garantisi altındadır. Türkiye geneli ücretsiz kargo ile teslimat yapılmaktadır.' },
    ]),
    internalLinks: buildInternalLinks('karcher-sc-5-easyfix-i-ron-plug', ['karcher-sc-4-easyfix', 'karcher-sc-3-easyfix', 'karcher-sc-2-easyfix', 'karcher-sc-2-deluxe']),
  },
}

// ──────────────────────────────────────────────
// T2 STANDART ÜRÜNLER (10 adet)
// ──────────────────────────────────────────────

const T2_PRODUCTS: Record<string, SeoContent> = {
  'karcher-sc-4-easyfix': {
    metaTitle: 'Kärcher SC 4 EasyFix Buharlı Temizleyici | Aktem Makine',
    metaDescription: 'Kärcher SC 4 EasyFix buharlı temizleyici. 3.5 bar buhar basıncı, EasyFix mikrofiber sistem. Hijyenik temizlik için kimyasalsız çözüm. Gebze yetkili satış.',
    h1: 'Kärcher SC 4 EasyFix Buharlı Temizleyici',
    h2: 'Teknik Özellikler\nEasyFix Sistemi\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher SC 4 EasyFix, ev ve hafif ticari kullanım için ideal buharlı temizleyicidir. 3.5 bar buhar basıncı ve sürekli dolum yapılabilen 0.5 L + 0.8 L çift tank sistemi ile kesintisiz temizlik sunar.

EasyFix mikrofiber zemin başlığı, cırt cırt sistemi ile ayakla pratik bez değiştirme imkanı sağlar. 2 dakikada ısınma süresi ve entegre kireç çözme kartuşu ile kullanım kolaylığı sunar.

Kimyasal deterjan kullanmadan %99.99 hijyen sağlayan bu model, alerji ve astım hastalarının bulunduğu evler için özellikle tavsiye edilir. Fayans, seramik, PVC, mermer zeminlerde ve mutfak-banyo yüzeylerinde etkilidir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'SC 4 EasyFix buhar sıcaklığı kaç derecedir?', a: 'SC 4 EasyFix 100-105°C buhar sıcaklığına ulaşır. Bu sıcaklık, yaygın ev bakterilerinin ve virüslerin %99.99\'unu etkisiz hale getirmek için yeterlidir.' },
      { q: 'SC 4 ile SC 5 arasında ne fark var?', a: 'SC 5 daha yüksek buhar basıncı (4.2 vs 3.5 bar), daha büyük su tankı ve standart İron Plug ütü başlığı sunar. SC 4, günlük ev kullanımı için yeterli performansı daha ekonomik fiyatla sunar.' },
      { q: 'SC 4 EasyFix parke zeminde kullanılır mı?', a: 'Ahşap ve laminat parke zeminde buhar doğrudan kullanılmamalıdır. Ancak düşük buhar ayarında veya sadece mikrofiber bez ile kuru silme yapılabilir. Parke zemin üreticisinin temizlik önerilerine uyulmalıdır.' },
    ]),
    internalLinks: buildInternalLinks('karcher-sc-4-easyfix', ['karcher-sc-5-easyfix-i-ron-plug', 'karcher-sc-3-easyfix', 'karcher-sc-2-easyfix']),
  },

  'karcher-sc-3-easyfix': {
    metaTitle: 'Kärcher SC 3 EasyFix Buharlı Temizleyici | Fiyat | Aktem Makine',
    metaDescription: 'Kärcher SC 3 EasyFix kompakt buharlı temizleyici. 3.5 bar, 1 L tank. Kimyasalsız hijyenik temizlik için ekonomik çözüm. Türkiye geneli satış.',
    h1: 'Kärcher SC 3 EasyFix Buharlı Temizleyici',
    h2: 'Teknik Özellikler\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher SC 3 EasyFix, kompakt ve ekonomik bir buharlı temizleyicidir. 3.5 bar buhar basıncı ve 1 litre su tankı ile küçük ve orta ölçekli alanların hijyenik temizliği için tasarlanmıştır.

EasyFix zemin başlığı, hızlı ısınma süresi (30 saniye) ve hafif yapısı (3.1 kg) ile günlük ev temizliğini pratik hale getirir. Kireç çözme kartuşu sayesinde musluk suyu ile güvenle kullanılabilir.

SC 3 EasyFix, fiyat-performans oranıyla buharlı temizleyici kategorisinde en çok tercih edilen modellerden biridir. Kimyasalsız temizlik sayesinde çocuklu ve evcil hayvanlı aileler için güvenli bir tercihtir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'SC 3 EasyFix bir depo su ile ne kadar süre çalışır?', a: '1 litre su tankı ile yaklaşık 20-25 dakika sürekli buhar üretimi sağlar. Bu süre, ortalama 60-80 m² zemin temizliği için yeterlidir.' },
      { q: 'SC 3 EasyFix mi yoksa SC 2 EasyFix mi almalıyım?', a: 'SC 3 EasyFix 3.5 bar iken SC 2 3.2 bar basınç sunar. SC 3\'te EasyFix zemin başlığı standarttır, SC 2\'de opsiyoneldir. Bütçe dostu bir seçenek arıyorsanız SC 2, daha iyi zemin temizleme performansı istiyorsanız SC 3 önerilir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-sc-3-easyfix', ['karcher-sc-5-easyfix-i-ron-plug', 'karcher-sc-4-easyfix', 'karcher-sc-2-easyfix']),
  },

  'karcher-puzzi-8-1': {
    metaTitle: 'Kärcher Puzzi 8/1 Halı Yıkama Makinesi | Profesyonel | Aktem Makine',
    metaDescription: 'Kärcher Puzzi 8/1 spray ekstraksiyon halı yıkama makinesi. 8 L temiz su tankı. Otel ve ticari kullanım için orta seviye model. Gebze satış ve kiralama.',
    h1: 'Kärcher Puzzi 8/1 Halı Yıkama Makinesi',
    h2: 'Teknik Özellikler\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher Puzzi 8/1, profesyonel halı yıkama firmaları ve ticari işletmeler için ideal orta seviye spray ekstraksiyon makinesidir. 8 litre temiz su ve 7 litre kirli su tank kapasitesiyle verimli bir temizlik deneyimi sunar.

Spray ekstraksiyon yöntemi ile temiz suyu basınçla halıya püskürtür, aynı anda güçlü vakumla kirli suyu geri çeker. Bu sayede halı ve döşemeler derinlemesine temizlenir.

Kompakt yapısı ve taşıma kolu sayesinde katlar arası kolay taşınabilir. Puzzi 8/1, halı yıkama sektörüne yeni başlayan firmalar için mükemmel bir başlangıç modelidir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'Puzzi 8/1 saatte kaç m² halı yıkar?', a: 'Teorik temizleme kapasitesi 20-30 m²/saattir. Kirlilik seviyesi ve operatör deneyimine bağlı olarak değişir. Bakım temizliğinde 25-30 m²/saat, derinlemesine temizlikte 15-20 m²/saat verim alınabilir.' },
      { q: 'Puzzi 8/1 ile Puzzi 10/1 arasındaki fark nedir?', a: 'Ana fark tank kapasiteleridir. Puzzi 10/1 daha büyük tank (10 vs 8 L), daha güçlü vakum ve entegre ısıtıcı sunar. Daha büyük alanlar ve sürekli kullanım için 10/1 Edition önerilir.' },
      { q: 'Puzzi 8/1 ile hangi kimyasallar kullanılır?', a: 'Kärcher RM 760 serisi halı şampuanları, RM 768 leke çıkarıcı ve RM 755 köpük kesici kimyasallar önerilir. Aktem Makine olarak tüm orijinal Kärcher temizlik kimyasallarını stoklarımızda bulundurmaktayız.' },
    ]),
    internalLinks: buildInternalLinks('karcher-puzzi-8-1', ['karcher-puzzi-10-1-edition', 'karcher-puzzi-4-30-classic', 'karcher-se-5']),
  },

  'karcher-puzzi-4-30-classic': {
    metaTitle: 'Kärcher Puzzi 4/30 Classic Halı Yıkama | Kompakt | Aktem Makine',
    metaDescription: 'Kärcher Puzzi 4/30 Classic kompakt halı ve döşeme yıkama makinesi. 4 L tank, taşınabilir tasarım. Küçük işletmeler ve noktasal temizlik için. Yetkili satış.',
    h1: 'Kärcher Puzzi 4/30 Classic Halı ve Döşeme Yıkama Makinesi',
    h2: 'Teknik Özellikler\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher Puzzi 4/30 Classic, kompakt ve taşınabilir bir spray ekstraksiyon makinesidir. 4 litre temiz su tankı ile noktasal halı ve döşeme temizliği için idealdir.

Hafif yapısı (6.9 kg) ve taşıma kolu ile araç ile seyyar hizmet veren temizlik firmaları için pratik bir çözümdür. Otomobil koltukları, ofis koltukları, merdiven halıları ve küçük alan halılarının temizliğinde etkilidir.

Puzzi 4/30 Classic, düşük yatırım maliyeti ile halı yıkama hizmetine başlamak isteyen girişimciler için önerilir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'Puzzi 4/30 Classic araba koltuğu yıkar mı?', a: 'Evet, el başlığı ile araba koltukları, araç içi döşeme ve koltuk minderleri etkili şekilde temizlenebilir. Noktasal leke çıkarma için de idealdir.' },
      { q: 'Puzzi 4/30 Classic ile Puzzi 4/20 arasındaki fark nedir?', a: 'Puzzi 4/30 Classic daha büyük tank kapasitesine (4 L vs 2 L) ve daha güçlü motora sahiptir. Puzzi 4/20 daha küçük ve portatiftir, sadece noktasal leke çıkarma içindir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-puzzi-4-30-classic', ['karcher-puzzi-8-1', 'karcher-puzzi-10-1-edition', 'karcher-se-5']),
  },

  'karcher-se-5': {
    metaTitle: 'Kärcher SE 5 Spray Ekstraksiyon | Halı ve Döşeme Temizleme | Aktem Makine',
    metaDescription: 'Kärcher SE 5 multi-fonksiyonel spray ekstraksiyon makinesi. Halı, döşeme ve koltuk temizliği için 3\'ü 1 arada çözüm. Gebze satış.',
    h1: 'Kärcher SE 5 Spray Ekstraksiyon Makinesi',
    h2: 'Teknik Özellikler\n3\'ü 1 Arada Fonksiyon\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher SE 5, halı yıkama, ıslak/kuru süpürme ve noktasal leke çıkarma fonksiyonlarını tek makinede birleştiren çok yönlü bir spray ekstraksiyon cihazıdır. 4 litre temiz su ve 4 litre kirli su tankı ile orta ölçekli alanların temizliğinde etkilidir.

Standart bir elektrikli süpürge gibi kuru toz süpürme yapabilir, aynı zamanda spray ekstraksiyon moduna geçerek halı ve döşeme yıkama işlemi gerçekleştirebilir. Noktasal leke çıkarma için entegre sprey ve vakum başlığı kullanılır.

Ev kullanıcısı için en kapsamlı halı bakım çözümlerinden biri olan SE 5, özellikle evcil hayvan sahipleri ve çocuklu aileler tarafından tercih edilir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'Kärcher SE 5 normal süpürge olarak kullanılabilir mi?', a: 'Evet, SE 5 kuru süpürme modunda normal bir elektrikli süpürge gibi çalışır. Toz torbası ve HEPA filtre ile toz toplama yapar. Halı yıkama moduna geçiş için tank değişimi yapılması gerekir.' },
      { q: 'SE 5 ile Puzzi arasındaki fark nedir?', a: 'SE 5 çok fonksiyonlu ev tipi bir cihazdır. Puzzi serisi (4/30, 8/1, 10/1) profesyonel halı yıkama makineleridir. Puzzi daha güçlü vakum ve daha büyük tank kapasitesi sunar. Ev kullanımı için SE 5, profesyonel kullanım için Puzzi önerilir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-se-5', ['karcher-puzzi-4-30-classic', 'karcher-puzzi-8-1']),
  },

  'karcher-nt-70-2-me-classic': {
    metaTitle: 'Kärcher NT 70/2 Me Classic Islak Kuru Süpürge | Endüstriyel | Aktem Makine',
    metaDescription: 'Kärcher NT 70/2 Me Classic endüstriyel ıslak/kuru süpürge. 70 L tank, çift motor. Sanayi ve inşaat için profesyonel vakum. Gebze yetkili satış.',
    h1: 'Kärcher NT 70/2 Me Classic Islak Kuru Endüstriyel Süpürge',
    h2: 'Teknik Özellikler\nIslak Kuru Kullanım\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher NT 70/2 Me Classic, ağır sanayi ve inşaat sektörü için tasarlanmış yüksek kapasiteli ıslak/kuru endüstriyel süpürgedir. 70 litre tank kapasitesi ve çift motorlu yapısı ile yoğun toz, sıvı ve katı atıkların toplanmasında maksimum verim sağlar.

Çift motor bağımsız çalışma özelliği sayesinde motorlardan biri devre dışı bırakılarak düşük güçte sessiz çalışma imkanı sunar. Otomatik filtre temizleme sistemi (Tact), süpürme performansının sürekli yüksek kalmasını sağlar.

Büyük tekerlekler ve sağlam şasi ile şantiye koşullarında dahi kolay taşınabilir. Emniyet şamandıra sistemi, sıvı dolduğunda otomatik olarak vakumu keserek motoru korur.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'NT 70/2 ne kadar sıvı çekebilir?', a: '70 litre tank kapasitesinin yaklaşık 50-55 litresi sıvı toplama için kullanılabilir. Şamandıra sistemi, maksimum sıvı seviyesine ulaşıldığında vakumu otomatik olarak keser.' },
      { q: 'NT 70/2 inşaat tozu için uygun mu?', a: 'Evet, NT 70/2 özellikle inşaat tozu, beton tozu, alçı tozu ve talaş gibi yoğun partiküllü tozlar için tasarlanmıştır. Ancak asbest ve silika tozu gibi sağlığa zararlı tozlar için H sınıfı (NT 70/2 Me Tc) model gereklidir.' },
      { q: 'NT 70/2 ile T 11/1 arasındaki fark nedir?', a: 'NT 70/2 ıslak ve kuru süpürme yapabilir, endüstriyel kullanım içindir. T 11/1 sadece kuru süpürme yapar, daha küçük tank (11 L) ve daha sessiz çalışma sunar. T serisi ofis ve otel gibi temiz ortamlar içindir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-nt-70-2-me-classic', ['karcher-t-11-1-classic', 'karcher-t-7-1-classic', 'karcher-nt-22-1-alp', 'karcher-kwd-3-s-v-17-4-20-anniversary']),
  },

  'karcher-t-11-1-classic': {
    metaTitle: 'Kärcher T 11/1 Classic Kuru Süpürge | Profesyonel | Aktem Makine',
    metaDescription: 'Kärcher T 11/1 Classic kuru tip profesyonel süpürge. 11 L tank, sessiz çalışma. Ofis, otel ve temiz ortamlar için ideal. Gebze satış.',
    h1: 'Kärcher T 11/1 Classic Profesyonel Kuru Süpürge',
    h2: 'Teknik Özellikler\nKullanım Alanları\nSıkça Sorulan Sorular\nTeklif Al',
    description: `Kärcher T 11/1 Classic, profesyonel kullanım için tasarlanmış sessiz ve verimli bir kuru süpürgedir. 11 litre tank kapasitesi ile ofis, otel, mağaza ve temiz ortamların günlük süpürme ihtiyacını karşılar.

Düşük ses seviyesi (62 dB) sayesinde gürültü hassasiyeti olan ortamlarda rahatlıkla kullanılabilir. Ergonomik taşıma kolu ve kompakt yapısı, katlar arası kolay taşıma sağlar.

Çok katlı filtre sistemi ile ince toz partiküllerini yakalar, çıkış havasını temizler. Opsiyonel HEPA filtre ile alerjen ortamlar için uygundur.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'T 11/1 Classic halı süpürmek için uygun mu?', a: 'Evet, standart zemin başlığı ile hem sert zemin hem de halı süpürme yapabilir. Halı süpürme için fırçalı başlık kullanılması önerilir.' },
      { q: 'T 11/1 su çeker mi?', a: 'Hayır, T 11/1 sadece kuru süpürme için tasarlanmıştır. Islak süpürme için NT serisi (NT 22/1, NT 70/2) modelleri tercih edilmelidir. Sıvı çekilmesi motor hasarına yol açar.' },
    ]),
    internalLinks: buildInternalLinks('karcher-t-11-1-classic', ['karcher-nt-70-2-me-classic', 'karcher-nt-22-1-alp', 'karcher-t-7-1-classic']),
  },

  'karcher-vcc-6-cyclonex-dualcontrol-bw': {
    metaTitle: 'Kärcher VCC 6 CycloneX DualControl BW | Ev Tipi Siklon Süpürge | Aktem Makine',
    metaDescription: 'Kärcher VCC 6 CycloneX DualControl BW siklonik ev tipi süpürge. Çift kumanda, 3.5 L toz haznesi. Alerjen filtreli sessiz vakum. Türkiye satış.',
    h1: 'Kärcher VCC 6 CycloneX DualControl BW Siklon Süpürge',
    h2: 'Teknik Özellikler\nSiklon Teknolojisi\nKullanım Alanları\nTeklif Al',
    description: `Kärcher VCC 6 CycloneX DualControl BW, siklon teknolojili ev tipi elektrikli süpürgedir. Çift kumanda sistemi (gövde ve tutamak üzerinde) ile kullanım kolaylığı sağlar. 3.5 litre toz haznesi ile torba maliyetini ortadan kaldırır.

Multi-siklon sistemi, toz ve havayı yüksek hızda ayırarak kalıcı yüksek emiş gücü sunar. HEPA 13 filtre, alerjenleri ve ince toz partiküllerini %99.95 oranında yakalayarak temiz çıkış havası sağlar.

Geniş parke başlığı ve turbo fırça ile hem sert zemin hem de halıda etkili temizlik yapar. Kompakt park modu ile dolaplı alanlarda dik saklanabilir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'VCC 6 CycloneX toz torbası gerektirir mi?', a: 'Hayır, siklon teknolojisi sayesinde toz torbası gerektirmez. 3.5 L hazne su ile yıkanarak temizlenebilir. Yılda bir HEPA filtre değişimi önerilir.' },
      { q: 'VCC 6 mı yoksa endüstriyel NT serisi mi almalıyım?', a: 'VCC 6 ev kullanımı içindir. İş yeri, şantiye veya endüstriyel kullanım için NT serisi (NT 22/1, NT 70/2) önerilir. NT serisi daha dayanıklı motor ve daha büyük tank kapasitesi sunar.' },
    ]),
    internalLinks: buildInternalLinks('karcher-vcc-6-cyclonex-dualcontrol-bw', ['karcher-nt-22-1-alp', 'karcher-t-7-1-classic']),
  },

  'karcher-kwd-3-s-v-17-4-20-anniversary': {
    metaTitle: 'Kärcher KWD 3 S V-17/4/20 Anniversary Islak Kuru Süpürge | Fiyat Teklifi',
    metaDescription: 'Kärcher KWD 3 S V-17/4/20 Anniversary özel seri ıslak kuru süpürge. Priz çıkışlı, 17 L tank. Atölye ve hobi kullanımı için. Aktem Makine yetkili satış.',
    h1: 'Kärcher KWD 3 S V-17/4/20 Anniversary Islak Kuru Süpürge',
    h2: 'Teknik Özellikler\nPriz Çıkışı Avantajı\nKullanım Alanları\nTeklif Al',
    description: `Kärcher KWD 3 S V-17/4/20 Anniversary, özel 20. yıl serisi ıslak kuru süpürgedir. 17 litre tank kapasitesi ve entegre priz çıkışı ile elektrikli el aletleriyle (testere, zımpara, freze) senkronize çalışabilir.

Priz çıkışı sayesinde takılan elektrikli alet çalıştığında süpürge otomatik olarak devreye girer, alet durduğunda kapanır. Bu özellik atölye ve hobi kullanımında büyük kolaylık sağlar.

Düz katlanabilir filtre ve otomatik filtre temizleme sistemi ile sürekli yüksek emiş performansı sunar. Üfleme fonksiyonu ile ulaşılması zor alanlardaki toz ve yaprakları temizleme imkanı verir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'KWD 3 S Anniversary priz çıkışı ne işe yarar?', a: 'Entegre priz çıkışına elektrikli el aleti (testere, zımpara, freze) takıldığında, alet çalıştığında süpürge otomatik devreye girer. Bu sayede toz üretimi anında toplanır, atölye ortamı temiz kalır.' },
      { q: 'KWD 3 S ile NT 22/1 farkı nedir?', a: 'KWD 3 S\'te priz çıkışı ve üfleme fonksiyonu vardır, NT 22/1\'de yoktur. NT 22/1 daha büyük tank (22 vs 17 L) ve daha güçlü vakum sunar. Atölye kullanımı için KWD, genel endüstriyel kullanım için NT önerilir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-kwd-3-s-v-17-4-20-anniversary', ['karcher-nt-22-1-alp', 'karcher-nt-70-2-me-classic']),
  },

  'karcher-hd-5-15-c-plus': {
    metaTitle: 'Kärcher HD 5/15 C Plus Basınçlı Yıkama | Ticari | Aktem Makine',
    metaDescription: 'Kärcher HD 5/15 C Plus ticari soğuk su basınçlı yıkama. 150 bar, 500 L/s. Kompakt ve taşınabilir. Oto yıkama ve küçük işletmeler için. Gebze satış.',
    h1: 'Kärcher HD 5/15 C Plus Ticari Basınçlı Yıkama Makinesi',
    h2: 'Teknik Özellikler\nTicari Avantajları\nKullanım Alanları\nTeklif Al',
    description: `Kärcher HD 5/15 C Plus, küçük işletmeler ve ticari kullanım için ideal kompakt soğuk su basınçlı yıkama makinesidir. 150 bar basınç ve saatte 500 litre su debisi ile otomobil, motosiklet, küçük ticari araç ve ekipman temizliğinde etkilidir.

Hortum tamburu ve entegre aksesuar saklama bölmesi ile kullanım kolaylığı sunar. Pirinç silindir kafalı pompa uzun ömürlü kullanım vaat eder. Kompakt yapısı sayesinde küçük işletmelerde az yer kaplar.

HD 5/15 C Plus, oto yıkama işletmeleri, küçük tamirhaneler, belediye ekipleri ve gıda işletmelerinin hijyen departmanları için optimize edilmiştir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'HD 5/15 C Plus oto yıkama işletmesi için yeterli mi?', a: 'Günlük 5-10 araç yıkayan küçük oto yıkama işletmeleri için yeterlidir. Daha yoğun kullanım için HD 9/20 Classic veya sıcak su avantajı için HDS 8/18 4 C önerilir.' },
      { q: 'HD 5/15 C Plus evde kullanılır mı?', a: 'Kullanılabilir ancak ev kullanımı için K 5 Classic veya K 6 Comfort Premium daha uygun fiyatlı ve yeterlidir. HD serisi günlük 2-3 saat ticari kullanıma dayanacak şekilde tasarlanmıştır.' },
    ]),
    internalLinks: buildInternalLinks('karcher-hd-5-15-c-plus', ['karcher-hd-9-20-classic', 'karcher-hds-8-18-4-c', 'karcher-k-5-classic']),
  },
}

// ──────────────────────────────────────────────
// T3 LITE ÜRÜNLER (7 adet)
// ──────────────────────────────────────────────

const T3_PRODUCTS: Record<string, SeoContent> = {
  'karcher-sc-2-easyfix': {
    metaTitle: 'Kärcher SC 2 EasyFix Buharlı Temizleyici | Ekonomik | Aktem Makine',
    metaDescription: 'Kärcher SC 2 EasyFix giriş seviyesi buharlı temizleyici. 3.2 bar, 1L tank. Kimyasalsız hijyenik temizlik. Türkiye geneli uygun fiyatlı satış.',
    h1: 'Kärcher SC 2 EasyFix Buharlı Temizleyici',
    h2: 'Teknik Özellikler\nKullanım Alanları\nTeklif Al',
    description: `Kärcher SC 2 EasyFix, buharlı temizlik dünyasına ekonomik bir giriş modelidir. 3.2 bar buhar basıncı ve 1 litre su tankı ile ev temizliğinde kimyasal deterjan kullanmadan hijyen sağlar.

EasyFix zemin başlığı, mikrofiber bezin kolayca değiştirilmesini sağlar. Hızlı ısınma süresi (6.5 dakika) ve çocuk kilidi ile güvenli kullanım sunar. Fayans, seramik ve PVC zeminlerde etkilidir.

${GEO_MENTION}`,
    internalLinks: buildInternalLinks('karcher-sc-2-easyfix', ['karcher-sc-3-easyfix', 'karcher-sc-2-deluxe']),
  },

  'karcher-sc-2-deluxe': {
    metaTitle: 'Kärcher SC 2 Deluxe Buharlı Temizleyici | Aktem Makine',
    metaDescription: 'Kärcher SC 2 Deluxe buharlı temizleyici. SC 2 EasyFix\'in geniş aksesuarlı versiyonu. Fayans, cam, mutfak temizliği için kapsamlı çözüm.',
    h1: 'Kärcher SC 2 Deluxe Buharlı Temizleyici',
    h2: 'Teknik Özellikler\nEkstra Aksesuarlar\nTeklif Al',
    description: `Kärcher SC 2 Deluxe, SC 2 EasyFix modelinin genişletilmiş aksesuar setine sahip versiyonudur. Standart aksesuarlara ek olarak pencere temizleme aparatı, derz fırçası ve yuvarlak fırça ile birlikte gelir.

3.2 bar buhar basıncı ve 1 litre tank kapasitesi ile mutfak, banyo, fayans ve pencere temizliğinde kapsamlı bir çözüm sunar. Kimyasalsız temizlik ile alerjen ortamları hijyenize eder.

${GEO_MENTION}`,
    internalLinks: buildInternalLinks('karcher-sc-2-deluxe', ['karcher-sc-2-easyfix', 'karcher-sc-3-easyfix']),
  },

  'karcher-t-7-1-classic': {
    metaTitle: 'Kärcher T 7/1 Classic Kuru Süpürge | Kompakt | Aktem Makine',
    metaDescription: 'Kärcher T 7/1 Classic kompakt kuru süpürge. 7 L tank, sessiz çalışma. Küçük ofis ve mağazalar için. Yetkili satış.',
    h1: 'Kärcher T 7/1 Classic Kompakt Kuru Süpürge',
    h2: 'Teknik Özellikler\nKullanım Alanları\nTeklif Al',
    description: `Kärcher T 7/1 Classic, küçük alanlar için tasarlanmış kompakt profesyonel kuru süpürgedir. 7 litre tank kapasitesi ve sessiz çalışma özelliği ile butik mağaza, küçük ofis ve muayenehane gibi alanlarda idealdir.

Hafif yapısı ve taşıma kolu ile kolay manevra imkanı sunar. Çok katlı filtre sistemi ile çıkış havasını temizler. T 11/1 Classic\'e göre daha ekonomik fiyatlıdır.

${GEO_MENTION}`,
    internalLinks: buildInternalLinks('karcher-t-7-1-classic', ['karcher-t-11-1-classic', 'karcher-nt-22-1-alp']),
  },

  'karcher-nt-22-1-alp': {
    metaTitle: 'Kärcher NT 22/1 Alp Islak Kuru Süpürge | Taşınabilir | Aktem Makine',
    metaDescription: 'Kärcher NT 22/1 Alp taşınabilir ıslak kuru süpürge. 22 L tank. Küçük atölye, servis aracı için ideal. Yetkili satış.',
    h1: 'Kärcher NT 22/1 Alp Taşınabilir Islak Kuru Süpürge',
    h2: 'Teknik Özellikler\nKullanım Alanları\nTeklif Al',
    description: `Kärcher NT 22/1 Alp, kompakt ve taşınabilir bir ıslak kuru süpürgedir. 22 litre tank kapasitesi ile servis araçları, küçük atölyeler ve şantiye ofisleri için optimize edilmiştir.

Hem ıslak hem kuru süpürme yapabilme özelliği, sıvı döküntülerinde ve genel toz temizliğinde esneklik sağlar. Teleskopik boru ve geniş aksesuar seti ile birlikte gelir.

${GEO_MENTION}`,
    internalLinks: buildInternalLinks('karcher-nt-22-1-alp', ['karcher-nt-70-2-me-classic', 'karcher-kwd-3-s-v-17-4-20-anniversary', 'karcher-t-7-1-classic']),
  },

  'karcher-puzzi-2-1-bp-pack': {
    metaTitle: 'Kärcher Puzzi 2/1 Bp Pack | Akülü Halı Yıkama | Aktem Makine',
    metaDescription: 'Kärcher Puzzi 2/1 Bp Pack akülü taşınabilir halı ve döşeme yıkama. 2 L tank. Şebekeden bağımsız noktasal leke çıkarma. Yetkili satış.',
    h1: 'Kärcher Puzzi 2/1 Bp Pack Akülü Halı Yıkama Makinesi',
    h2: 'Teknik Özellikler\nAkülü Avantajı\nTeklif Al',
    description: `Kärcher Puzzi 2/1 Bp Pack, akülü çalışan ultra taşınabilir bir spray ekstraksiyon makinesidir. Pil gücüyle şebekeden bağımsız çalışabilme özelliği sayesinde merdivensiz alanlarda, araç içinde ve elektrik olmayan lokasyonlarda noktasal leke çıkarma yapabilir.

2 litre temiz su tankı ve kompakt yapısıyla tek elde taşınabilir. Otomotiv sektörü (araç içi temizlik), mobilya temizliği ve küçük halı lekesi müdahalelerinde pratiktir.

${GEO_MENTION}`,
    internalLinks: buildInternalLinks('karcher-puzzi-2-1-bp-pack', ['karcher-puzzi-4-30-classic', 'karcher-puzzi-4-20']),
  },

  'karcher-puzzi-4-20': {
    metaTitle: 'Kärcher Puzzi 4/20 Halı Temizleme | Taşınabilir | Aktem Makine',
    metaDescription: 'Kärcher Puzzi 4/20 taşınabilir noktasal halı ve döşeme temizleme makinesi. 2 L tank. Pratik leke çıkarma. Türkiye satış.',
    h1: 'Kärcher Puzzi 4/20 Taşınabilir Leke Çıkarma Makinesi',
    h2: 'Teknik Özellikler\nKullanım Alanları\nTeklif Al',
    description: `Kärcher Puzzi 4/20, noktasal halı ve döşeme lekesi çıkarma için tasarlanmış ultra kompakt spray ekstraksiyon makinesidir. 2 litre tank kapasitesi ile küçük alan temizliğinde pratiktir.

Hafif yapısı ile tek elde taşınabilir, merdiven halıları ve araç içi döşeme gibi dar alanlarda kolayca kullanılır. Ev kullanıcıları ve küçük temizlik işletmeleri için ekonomik bir leke çıkarma çözümüdür.

${GEO_MENTION}`,
    internalLinks: buildInternalLinks('karcher-puzzi-4-20', ['karcher-puzzi-2-1-bp-pack', 'karcher-puzzi-4-30-classic']),
  },

  'karcher-rm760-tabs': {
    metaTitle: 'Kärcher RM760 Tabs Temizlik Kimyasalı | Halı Şampuanı | Aktem Makine',
    metaDescription: 'Kärcher RM760 Tabs halı yıkama makinesi tablet deterjanı. Puzzi ve SE serisi ile uyumlu. Profesyonel leke çıkarma. Orijinal Kärcher kimyasalı.',
    h1: 'Kärcher RM760 Tabs Halı Yıkama Tableti',
    h2: 'Ürün Özellikleri\nKullanım Talimatı\nTeklif Al',
    description: `Kärcher RM760 Tabs, Puzzi ve SE serisi spray ekstraksiyon makineleri için özel olarak formüle edilmiş tablet deterjandır. Suda hızlı çözünen yapısı ile pratik dozajlama sağlar.

Profesyonel leke çıkarma formülü ile halı ve döşeme liflerine derinlemesine nüfuz eder, inatçı kirleri çözer. Hoş kokulu yapısı ile temizlik sonrası ferah bir ortam bırakır.

Her tablet 4 litre su için optimize edilmiştir. Puzzi 4/30 Classic için 1 tablet, Puzzi 8/1 için 2 tablet, Puzzi 10/1 için 2-3 tablet kullanılması önerilir.

${GEO_MENTION}`,
    aeoQa: JSON.stringify([
      { q: 'RM760 Tabs hangi makinelerle uyumlu?', a: 'Kärcher Puzzi 4/30 Classic, Puzzi 8/1, Puzzi 10/1, Puzzi 4/20, Puzzi 2/1 Bp Pack ve SE 5 modelleri ile kullanılır. Diğer markaların spray ekstraksiyon makinelerinde de kullanılabilir.' },
      { q: 'RM760 Tabs nasıl kullanılır?', a: 'Temiz su tankına 1 tablet atılır (4L su için), tablet tamamen çözünene kadar beklenir, ardından makine normal şekilde çalıştırılır. Köpük oluşumunu önlemek için köpük kesici (RM 755) ile birlikte kullanılması önerilir.' },
    ]),
    internalLinks: buildInternalLinks('karcher-rm760-tabs', ['karcher-puzzi-8-1', 'karcher-puzzi-10-1-edition', 'karcher-puzzi-4-30-classic']),
  },
}

// ──────────────────────────────────────────────
// MAIN: Upsert all products
// ──────────────────────────────────────────────

async function main() {
  const all = { ...T1_PRODUCTS, ...T2_PRODUCTS, ...T3_PRODUCTS }
  console.log(`🖊  Updating SEO/GEO/AEO for ${Object.keys(all).length} Kärcher products...\n`)

  let t1 = 0, t2 = 0, t3 = 0

  for (const [slug, seo] of Object.entries(all)) {
    const product = await prisma.product.findUnique({ where: { slug } })
    if (!product) { console.warn(`  ⚠ Not found: ${slug}`); continue }

    const isT1 = slug in T1_PRODUCTS
    const isT2 = slug in T2_PRODUCTS
    const tier = isT1 ? 1 : isT2 ? 2 : 3

    if (isT1) t1++; else if (isT2) t2++; else t3++

    const schema = seo.schemaJsonLd || buildProductSchema(
      product.name,
      seo.metaDescription,
      'Kärcher',
      (await prisma.category.findFirst({ where: { products: { some: { slug } } } }))?.name || '',
      seo.aeoQa ? JSON.parse(seo.aeoQa) : []
    )

    await prisma.product.update({
      where: { slug },
      data: {
        metaTitle: seo.metaTitle,
        metaDescription: seo.metaDescription,
        h1: seo.h1,
        h2: seo.h2,
        description: seo.description,
        schemaJsonLd: schema,
        aeoQa: seo.aeoQa,
        internalLinks: seo.internalLinks,
        featured: isT1,
        status: 'published',
      },
    })

    console.log(`  ✓ [T${tier}] ${product.name}`)
  }

  console.log(`\n✅ Done! T1: ${t1}, T2: ${t2}, T3: ${t3}, Total: ${t1+t2+t3}`)
}

main().catch(console.error).finally(() => prisma.$disconnect())
