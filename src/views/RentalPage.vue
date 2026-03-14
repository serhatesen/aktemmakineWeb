<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-secondary to-primary text-white py-16">
      <div class="container-custom">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInUp">
          Temizlik Makinesi Kiralama
        </h1>
        <p class="text-xl text-white/90 animate__animated animate__fadeInUp animate__delay-200ms">
          Esnek kiralama seçenekleri ile ihtiyacınıza uygun çözümler
        </p>
      </div>
    </section>
    
    <!-- Benefits -->
    <section class="py-12 bg-white">
      <div class="container-custom">
        <h2 class="section-title mb-12 animate__animated animate__fadeIn">Neden Kiralama?</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(benefit, index) in benefits"
            :key="benefit.title"
            class="text-center p-6 animate__animated animate__fadeIn"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <component :is="benefit.icon" class="text-primary" :size="32" />
            </div>
            <h3 class="font-bold mb-2">{{ benefit.title }}</h3>
            <p class="text-gray-600 text-sm">{{ benefit.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Available Products -->
    <section class="py-12">
      <div class="container-custom">
        <h2 class="section-title mb-12 animate__animated animate__fadeIn">Kiralanabilir Ürünler</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="(item, index) in rentalItems"
            :key="item.title"
            class="bg-white rounded-xl shadow-md p-6 animate__animated animate__fadeIn"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <h3 class="font-bold text-lg mb-2">{{ item.title }}</h3>
            <p class="text-gray-600 text-sm mb-4">{{ item.description }}</p>
            <ul class="text-sm text-gray-500 space-y-1 mb-4">
              <li v-for="feature in item.features" :key="feature">• {{ feature }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-12">
      <div class="container-custom">
        <div class="bg-gradient-to-r from-primary to-accent text-white rounded-xl p-8 text-center animate__animated animate__fadeIn">
          <h2 class="text-2xl md:text-3xl font-bold mb-4">Kiralama Teklifi Alın</h2>
          <p class="text-white/90 mb-6 max-w-2xl mx-auto">
            İhtiyacınıza uygun kiralama seçenekleri için hemen bizimle iletişime geçin.
            Kısa vadeli ve uzun vadeli kiralama imkanları mevcuttur.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link to="/teklif-al" class="bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Kiralama Talebi Oluştur
            </router-link>
            <a
              href="https://wa.me/905016422022?text=Merhaba, temizlik makinesi kiralama hakkında bilgi almak istiyorum."
              target="_blank"
              class="bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-lg font-semibold transition-colors"
            >
              WhatsApp ile İletişim
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { DollarSign, Clock, Wrench, Truck } from 'lucide-vue-next'

// SEO
useHead({
  title: 'Temizlik Makinesi Kiralama | Aktem Makine',
  meta: [
    {
      name: 'description',
      content: 'Temizlik makinesi kiralama hizmeti. Günlük, haftalık ve aylık kiralama seçenekleri. Zemin temizleme, süpürücü, yıkama, vakum makineleri kiralama. Bakım dahil, teslim ve kurulum ücretsiz.',
    },
    {
      name: 'keywords',
      content: 'temizlik makinesi kiralama, zemin makinesi kiralama, süpürücü kiralama, yıkama makinesi kiralama, endüstriyel temizlik ekipmanı kiralama',
    },
    { property: 'og:title', content: 'Temizlik Makinesi Kiralama - Aktem Makine' },
    { property: 'og:description', content: 'Esnek kiralama seçenekleri ile ihtiyacınıza uygun çözümler.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://aktemmakine.com/temizlik-makinesi-kiralama' },
    { name: 'twitter:title', content: 'Temizlik Makinesi Kiralama - Aktem Makine' },
  ],
  link: [
    { rel: 'canonical', href: 'https://aktemmakine.com/temizlik-makinesi-kiralama' },
  ],
})

const benefits = [
  {
    icon: DollarSign,
    title: 'Düşük Maliyet',
    description: 'Satın alma maliyeti olmadan ihtiyacınız olan ekipmanı kullanın.',
  },
  {
    icon: Clock,
    title: 'Esnek Süre',
    description: 'Günlük, haftalık veya aylık kiralama seçenekleri.',
  },
  {
    icon: Wrench,
    title: 'Bakım Dahil',
    description: 'Tüm bakım ve onarım sorumluluğu firmamıza aittir.',
  },
  {
    icon: Truck,
    title: 'Teslim ve Kurulum',
    description: 'Ücretsiz teslimat ve kurulum hizmeti.',
  },
]

const rentalItems = [
  {
    title: 'Zemin Temizleme Makineleri',
    description: 'Akülü ve elektrikli modeller',
    features: ['Günlük kiralama', 'Haftalık kiralama', 'Aylık kiralama', 'Operatörlü kiralama'],
  },
  {
    title: 'Binicili Süpürücüler',
    description: 'Geniş alanlar için',
    features: ['Kapalı alan kullanımı', 'Açık alan kullanımı', 'Operatörlü kiralama'],
  },
  {
    title: 'Yüksek Basınçlı Yıkama',
    description: 'Sıcak ve soğuk su modelleri',
    features: ['Elektrikli modeller', 'Motorlu modeller', 'Endüstriyel kullanım'],
  },
  {
    title: 'Endüstriyel Vakumlar',
    description: 'Kuru ve ıslak temizlik',
    features: ['Toz emiş', 'Su emiş', 'Ağır yük için özel modeller'],
  },
  {
    title: 'Halı Yıkama Makineleri',
    description: 'Profesyonel halı temizliği',
    features: ['Derin temizlik', 'Hızlı kuruma', 'Tüm halı tipleri'],
  },
  {
    title: 'Cila Makineleri',
    description: 'Parlatma ve bakım',
    features: ['Yüksek hızlı', 'Ayarlanabilir', 'Tüm zemin tipleri'],
  },
]
</script>