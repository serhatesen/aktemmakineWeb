export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  content: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'endustriyel-temizlik-makinesi-nasil-secilir',
    title: 'Endüstriyel Temizlik Makinesi Nasıl Seçilir?',
    excerpt: 'İşletmeniz için doğru temizlik makinesini seçerken dikkat etmeniz gereken faktörler ve püf noktaları.',
    category: 'Rehber',
    date: '15 Şubat 2026',
    content: `
## Endüstriyel Temizlik Makinesi Seçim Rehberi

Endüstriyel temizlik makinesi seçimi, işletmenizin temizlik ihtiyaçlarına göre değişen önemli bir karardır. Doğru makine seçimi hem zamandan hem de maliyetten tasarruf sağlar.

### Dikkat Edilmesi Gereken Faktörler

**1. Kullanım Alanı**
- Büyük depolar için binicili zemin temizleme makinesi
- Dar alanlar için elle yönlendirilen modeller
- Ağır kirli alanlar için yüksek basınçlı yıkama

**2. Kapasite**
- Tank kapasitesi: Daha büyük tank = daha az durdurma
- Pil ömrü: Kesintisiz çalışma süresi
- Temizlik genişliği: İş verimliliği

**3. Marka ve Servis**
- Orijinal yedek parça garantisi
- Teknik servis ağı
- Garanti süresi

### Aktem Makine Farkı

Uzman kadromuz, işletmenize en uygun çözümü belirlemek için ücretsiz keşif ve teklif hizmeti sunmaktadır.
    `,
  },
  {
    slug: 'zemin-temizleme-makinesi-nedir',
    title: 'Zemin Temizle Makinesi Nedir?',
    excerpt: 'Zemin temizleme makinelerinin çalışma prensipleri, türleri ve kullanım alanları hakkında kapsamlı bilgi.',
    category: 'Bilgi',
    date: '10 Şubat 2026',
    content: `
## Zemin Temizleme Makinesi Hakkında Her Şey

Zemin temizleme makineleri, endüstriyel ve ticari alanlarda zemin yüzeylerinin otomatik olarak temizlenmesini sağlayan profesyonel ekipmanlardır.

### Çalışma Prensibi

1. **Fırça Sistemi**: Döner fırçalar yüzeydeki kirleri kazır
2. **Su Dağıtımı**: Temiz su ve deterjan karışımı yüzeye püskürtülür
3. **Emme**: Kirli su vakumlanarak tanka alınır
4. **Kurutma**: Yüzey kuru olarak bırakılır

### Türleri

- **Elle Yönlendirilen**: Küçük ve orta ölçekli alanlar için
- **Binicili**: Büyük alanlar için konforlu kullanım
- **Süpürücüler**: Kuru kir ve toz için
- **Combo**: Hem yıkama hem süpürme özellikli
    `,
  },
  {
    slug: 'avm-temizlik-makineleri',
    title: 'AVM Temizlik Makineleri Çözümleri',
    excerpt: 'Alışveriş merkezleri için en uygun temizlik makinesi seçenekleri ve öneriler.',
    category: 'Sektör',
    date: '5 Şubat 2026',
    content: `
## Alışveriş Merkezleri İçin Temizlik Çözümleri

AVM'ler günde binlerce ziyaretçi ağırlayan, yoğun trafiğe sahip alanlardır. Bu nedenle profesyonel ve verimli temizlik ekipmanları gereklidir.

### AVM'ler İçin Önerilen Makineler

**Ana Holler İçin:**
- Binicili zemin temizleme makinesi (70+ cm)
- Otomatik süpürücü

**Mağaza İçleri İçin:**
- Manuel zemin temizleme makinesi
- Halı yıkama makinesi

**Otopark İçin:**
- Endüstriyel vakum
- Yüksek basınçlı yıkama

### Avantajlar

- Hızlı ve etkili temizlik
- Düşük gürültü seviyesi
- Müşteri memnuniyeti
    `,
  },
  {
    slug: 'fabrika-temizlik-makineleri',
    title: 'Fabrika ve Üretim Tesisleri İçin Temizlik',
    excerpt: 'Fabrikalarda endüstriyel temizlik ihtiyaçları ve çözüm önerileri.',
    category: 'Sektör',
    date: '1 Şubat 2026',
    content: `
## Fabrikalarda Endüstriyel Temizlik

Fabrika ve üretim tesislerinde temizlik, hem iş güvenliği hem de üretim kalitesi açısından kritik öneme sahiptir.

### Zorluklar

- Ağır yağ ve kir
- Geniş alanlar
- Dar geçitler
- Sürekli çalışma ihtiyacı

### Çözüm Önerileri

**Üretim Alanları:**
- Yüksek basınçlı yıkama sistemleri
- Endüstriyel vakumlar

**Depo Alanları:**
- Otomatik süpürücüler
- Binicili zemin temizleme

**Sosyal Alanlar:**
- Zemin temizleme makineleri
- Halı yıkama
    `,
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}
