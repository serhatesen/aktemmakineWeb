<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-secondary to-primary text-white py-16">
      <div class="container-custom">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInUp">
          Aparatlar
        </h1>
        <p class="text-xl text-white/90 animate__animated animate__fadeInUp animate__delay-200ms">
          Profesyonel temizlik aparatları
        </p>
      </div>
    </section>

    <!-- Products -->
    <section class="py-12">
      <div class="container-custom">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div
            v-for="accessory in accessoryList"
            :key="accessory.id"
            class="card animate__animated animate__fadeIn"
          >
            <div class="p-6">
              <h3 class="font-bold text-lg mb-2">{{ accessory.name }}</h3>
              <p class="text-gray-600 text-sm mb-4">{{ accessory.shortDescription }}</p>
              <div class="bg-gray-50 rounded-lg p-3 text-sm">
                <div v-for="(value, key) in accessory.specifications" :key="key" class="flex justify-between py-1">
                  <span class="text-gray-600">{{ key }}:</span>
                  <span class="font-medium">{{ value }}</span>
                </div>
              </div>
              <a
                :href="`https://wa.me/905016422022?text=Merhaba, ${accessory.name} ürünü hakkında bilgi almak istiyorum.`"
                target="_blank"
                class="mt-4 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm font-medium inline-flex items-center gap-2 transition-colors"
              >
                <svg viewBox="0 0 24 24" class="w-4 h-4" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                </svg>
                Teklif Al
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { accessories } from '@/data/accessories'

// SEO
useHead({
  title: 'Temizlik Aparatları - Yedek Parça ve Aksesuar | Aktem Makine',
  meta: [
    {
      name: 'description',
      content: 'Temizlik makinesi aparatları ve aksesuarları. Fırçalar, hortumlar, emiş başlıkları ve yedek parçalar. Viper, Nilfisk, Karcher, Rottest için uyumlu aparatlar.',
    },
    {
      name: 'keywords',
      content: 'temizlik aparatı, makine aksesuarı, fırça, hortum, emiş başlığı, yedek parça, temizlik makinesi aparatı',
    },
    { property: 'og:title', content: 'Temizlik Aparatları - Aktem Makine' },
    { property: 'og:description', content: 'Temizlik makinesi aparatları ve aksesuarları.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://aktemmakine.com/aparat/aparatlar' },
    { name: 'twitter:title', content: 'Temizlik Aparatları - Aktem Makine' },
  ],
  link: [
    { rel: 'canonical', href: 'https://aktemmakine.com/aparat/aparatlar' },
  ],
})

const accessoryList = computed(() => accessories.filter(a => a.category === 'aparat'))
</script>