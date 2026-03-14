<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-secondary to-primary text-white py-16">
      <div class="container-custom">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInUp">
          Teknik Servis
        </h1>
        <p class="text-xl text-white/90 animate__animated animate__fadeInUp animate__delay-200ms">
          Profesyonel bakım ve onarım hizmetleri
        </p>
      </div>
    </section>
    
    <!-- Content -->
    <section class="py-12">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div
            v-for="(service, index) in services"
            :key="service.title"
            class="bg-white rounded-xl shadow-md p-6 animate__animated animate__fadeIn"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
              <component :is="service.icon" class="text-primary" :size="28" />
            </div>
            <h3 class="text-lg font-bold mb-2">{{ service.title }}</h3>
            <p class="text-gray-600 text-sm">{{ service.description }}</p>
          </div>
        </div>

        <!-- CTA -->
        <div class="bg-white rounded-xl shadow-md p-8 text-center animate__animated animate__fadeIn">
          <h2 class="text-2xl font-bold mb-4">Servis Talebinde Bulunun</h2>
          <p class="text-gray-600 mb-6">
            Temizlik makinenizde herhangi bir sorun mu var? Profesyonel ekibimiz size yardımcı olsun.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <router-link to="/teklif-al" class="btn-primary">
              Servis Talebi Oluştur
            </router-link>
            <a
              href="https://wa.me/905016422022?text=Merhaba, teknik servis hizmeti hakkında bilgi almak istiyorum."
              target="_blank"
              class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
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
import { Wrench, Settings, Package, RefreshCw } from 'lucide-vue-next'

// SEO
useHead({
  title: 'Teknik Servis - Bakım ve Onarım | Aktem Makine',
  meta: [
    {
      name: 'description',
      content: 'Profesyonel temizlik makinesi teknik servisi. Bakım, onarım, yedek parça, revizyon ve montaj hizmetleri. Viper, Nilfisk, Karcher, Rottest markaları için yetkili servis.',
    },
    {
      name: 'keywords',
      content: 'teknik servis, temizlik makinesi bakımı, temizlik makinesi onarımı, yedek parça, revizyon, Viper servisi, Nilfisk servisi',
    },
    { property: 'og:title', content: 'Teknik Servis - Aktem Makine' },
    { property: 'og:description', content: 'Profesyonel temizlik makinesi teknik servisi. Bakım, onarım ve yedek parça hizmetleri.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://aktemmakine.com/servis' },
    { name: 'twitter:title', content: 'Teknik Servis - Aktem Makine' },
  ],
  link: [
    { rel: 'canonical', href: 'https://aktemmakine.com/servis' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Temizlik Makinesi Teknik Servis',
        description: 'Profesyonel bakım ve onarım hizmetleri',
        provider: {
          '@type': 'LocalBusiness',
          name: 'Aktem Makine',
          telephone: '+905016422022',
        },
        serviceType: ['Bakım', 'Onarım', 'Yedek Parça', 'Revizyon', 'Montaj'],
      }),
    },
  ],
})

const services = [
  {
    icon: Wrench,
    title: 'Bakım Hizmeti',
    description: 'Düzenli bakım ile makinenizin ömrünü uzatın. Periyodik bakım anlaşmaları mevcuttur.',
  },
  {
    icon: Settings,
    title: 'Onarım',
    description: 'Her türlü arıza ve breakdown durumunda hızlı ve güvenilir onarım hizmeti.',
  },
  {
    icon: Package,
    title: 'Yedek Parça',
    description: 'Orijinal yedek parça temini ve montajı. Tüm markalar için geniş parça havuzu.',
  },
  {
    icon: RefreshCw,
    title: 'Revizyon',
    description: 'Eski makineleriniz için komple revizyon ve yenileme hizmeti.',
  },
  {
    icon: Wrench,
    title: 'Montaj & Kurulum',
    description: 'Yeni aldığınız makinelerin profesyonel montajı ve kullanım eğitimi.',
  },
  {
    icon: Settings,
    title: 'Danışmanlık',
    description: 'Doğru ürün seçimi ve kullanım konusunda ücretsiz danışmanlık hizmeti.',
  },
]
</script>