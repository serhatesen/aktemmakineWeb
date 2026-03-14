<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-secondary to-primary text-white py-16">
      <div class="container-custom">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInUp">
          Sektörler
        </h1>
        <p class="text-xl text-white/90 animate__animated animate__fadeInUp animate__delay-200ms">
          Her sektör için özel temizlik çözümleri
        </p>
      </div>
    </section>
    
    <!-- Content -->
    <section class="py-12">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div
            v-for="(sector, index) in sectors"
            :key="sector.title"
            class="bg-white rounded-xl shadow-md overflow-hidden animate__animated animate__fadeIn"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="p-6">
              <div class="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <component :is="sector.icon" class="text-primary" :size="28" />
              </div>
              <h3 class="text-lg font-bold mb-2">{{ sector.title }}</h3>
              <p class="text-gray-600 text-sm mb-4">{{ sector.description }}</p>
              <ul class="text-sm text-gray-500 space-y-1">
                <li v-for="product in sector.products" :key="product">• {{ product }}</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- CTA -->
        <div class="mt-12 bg-white rounded-xl shadow-md p-8 text-center animate__animated animate__fadeIn">
          <h2 class="text-2xl font-bold mb-4">Sektörünüze Özel Çözümler</h2>
          <p class="text-gray-600 mb-6">
            İşletmenizin ihtiyaçlarına özel temizlik makinesi önerileri için bizimle iletişime geçin.
          </p>
          <router-link to="/teklif-al" class="btn-primary">
            Ücretsiz Keşif Talep Edin
          </router-link>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { Building2, Factory, Store, School, Hospital, Plane, Hotel, Warehouse } from 'lucide-vue-next'

// SEO
useHead({
  title: 'Sektörel Çözümler - Endüstriyel Temizlik | Aktem Makine',
  meta: [
    {
      name: 'description',
      content: 'Her sektör için özel temizlik çözümleri. AVM, fabrika, hastane, otel, okul, havalimanı, depo ve mağazalar için profesyonel temizlik makineleri.',
    },
    {
      name: 'keywords',
      content: 'sektörel temizlik çözümleri, AVM temizlik, fabrika temizlik, hastane temizlik, otel temizlik, okul temizlik, endüstriyel temizlik',
    },
    { property: 'og:title', content: 'Sektörel Çözümler - Aktem Makine' },
    { property: 'og:description', content: 'Her sektör için özel temizlik çözümleri.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://aktemmakine.com/sektorler' },
    { name: 'twitter:title', content: 'Sektörel Çözümler - Aktem Makine' },
  ],
  link: [
    { rel: 'canonical', href: 'https://aktemmakine.com/sektorler' },
  ],
})

const sectors = [
  {
    icon: Building2,
    title: 'AVM ve Alışveriş Merkezleri',
    description: 'Geniş alanlar için yüksek kapasiteli temizlik makineleri.',
    products: ['İticili zemin makineleri', 'Binicili süpürücüler', 'Otomatik yıkama makineleri'],
  },
  {
    icon: Factory,
    title: 'Fabrika ve Endüstri',
    description: 'Ağır sanayi için dayanıklı ve güçlü ekipmanlar.',
    products: ['Endüstriyel vakumlar', 'Yüksek basınçlı yıkama', 'Binicili süpürücüler'],
  },
  {
    icon: Hospital,
    title: 'Hastane ve Sağlık',
    description: 'Hijyen standartlarına uygun temizlik çözümleri.',
    products: ['Hijyenik zemin makineleri', 'HEPA filtrasyonlu vakumlar', 'Buhar temizleyiciler'],
  },
  {
    icon: Hotel,
    title: 'Otel ve Konaklama',
    description: 'Misafir memnuniyeti için sessiz ve etkili temizlik.',
    products: ['Kompakt zemin makineleri', 'Halı yıkama makineleri', 'Cila makineleri'],
  },
  {
    icon: School,
    title: 'Okul ve Eğitim',
    description: 'Öğrenci sağlığı için güvenli temizlik ekipmanları.',
    products: ['Sessiz zemin makineleri', 'Manuel süpürücüler', 'Vakumlar'],
  },
  {
    icon: Plane,
    title: 'Havalimanı ve Lojistik',
    description: 'En geniş alanlar için maksimum verimlilik.',
    products: ['Binicili süpürücüler', 'Geniş alan zemin makineleri', 'Yüksek kapasiteli ekipmanlar'],
  },
  {
    icon: Store,
    title: 'Mağaza ve Perakende',
    description: 'Müşteri deneyimi için temiz ve parlak zeminler.',
    products: ['Kompakt zemin makineleri', 'Vakumlar', 'Cila makineleri'],
  },
  {
    icon: Warehouse,
    title: 'Depo ve Depolama',
    description: 'Toz ve kir kontrolü için profesyonel çözümler.',
    products: ['Binicili süpürücüler', 'Endüstriyel vakumlar', 'Yıkama makineleri'],
  },
]
</script>