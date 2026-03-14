<!-- Design & Development: Serhat Esen, serhatesen.com  -->

<template>
  <div>
    <!-- Hero Carousel -->
    <section class="relative">
      <Swiper
        :modules="[Autoplay, Pagination, Navigation]"
        :slides-per-view="1"
        :space-between="0"
        :autoplay="{ delay: 5000, disableOnInteraction: false }"
        :pagination="{ clickable: true }"
        :navigation="true"
        :loop="true"
        class="h-[500px] md:h-[600px] lg:h-[700px]"
      >
        <SwiperSlide
          v-for="slide in heroSlides"
          :key="slide.id"
          class="relative"
        >
          <div class="absolute inset-0 bg-gradient-to-r from-secondary/90 to-primary/70" />
          <div
            class="absolute inset-0 bg-cover bg-center"
            :style="{ backgroundImage: `url(${slide.image})` }"
          />
          <div class="container-custom relative h-full flex items-center">
            <div class="max-w-2xl">
              <h1
                class="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white animate__animated animate__fadeInUp"
              >
                {{ slide.title }}
              </h1>
              <p
                class="text-xl md:text-2xl mb-8 text-white/90 animate__animated animate__fadeInUp animate__delay-200ms"
              >
                {{ slide.subtitle }}
              </p>
              <div class="flex flex-col sm:flex-row gap-4 animate__animated animate__fadeInUp animate__delay-400ms">
                <router-link
                  to="/urun"
                  class="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105"
                >
                  Ürünleri İncele
                  <ArrowRight :size="20" />
                </router-link>
                <router-link
                  v-if="slide.link"
                  :to="slide.link"
                  class="inline-flex items-center justify-center gap-2 bg-accent text-white px-8 py-4 rounded-lg font-semibold hover:bg-teal-600 transition-all duration-300 hover:scale-105"
                >
                  {{ slide.linkText || 'İncele' }}
                </router-link>
              </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </section>

    <!-- Features -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            v-for="(feature, index) in features"
            :key="feature.title"
            class="text-center p-6 animate__animated animate__fadeInUp"
            :class="`animate__delay-${index + 1}00ms`"
          >
            <div :class="['w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4', feature.bgColor]">
              <component :is="feature.icon" :size="32" :class="feature.iconColor" />
            </div>
            <h3 class="text-xl font-bold mb-2">{{ feature.title }}</h3>
            <p class="text-gray-600">{{ feature.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="py-16 bg-background">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="section-title animate__animated animate__fadeIn">Öne Çıkan Ürünler</h2>
          <p class="section-subtitle">
            En popüler ve en çok tercih edilen endüstriyel temizlik makineleri
          </p>
          <!-- Usage Area Filter -->
          <div class="flex justify-center gap-2 mt-6">
            <button
              @click="toggleUsageArea('ev')"
              :class="[
                'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                selectedUsageArea === 'ev'
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              ]"
            >
              <Home :size="16" />
              Ev
            </button>
            <button
              @click="toggleUsageArea('ticari')"
              :class="[
                'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                selectedUsageArea === 'ticari'
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              ]"
            >
              <Building2 :size="16" />
              Ticari
            </button>
            <button
              @click="toggleUsageArea('sanayi')"
              :class="[
                'px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-2',
                selectedUsageArea === 'sanayi'
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              ]"
            >
              <Factory :size="16" />
              Sanayi
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          <router-link
            v-for="(product, index) in featuredProducts"
            :key="product.id"
            :to="`/urun/${product.slug}`"
            class="card group animate__animated animate__fadeInUp"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="relative h-48 bg-gray-100">
              <img
                v-if="product.images[0]"
                :src="product.images[0]"
                :alt="product.name"
                class="w-full h-full object-contain p-4"
                @error="handleImageError"
              />
              <div v-else class="absolute inset-0 flex items-center justify-center text-gray-400">
                <span class="text-sm">Ürün Görseli</span>
              </div>
              <div class="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded uppercase">
                {{ product.brand }}
              </div>
            </div>
            <div class="p-4">
              <h3 class="font-semibold text-lg mb-1 group-hover:text-primary transition-colors">
                {{ product.name }}
              </h3>
              <p class="text-gray-600 text-sm line-clamp-2">
                {{ product.shortDescription }}
              </p>
            </div>
          </router-link>
        </div>

        <div class="text-center mt-8">
          <router-link
            to="/urun"
            class="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            Tüm ürünleri görüntüle
            <ArrowRight :size="18" />
          </router-link>
        </div>
      </div>
    </section>

    <!-- Brands -->
    <section class="py-16 bg-white">
      <div class="container-custom">
        <div class="text-center mb-12">
          <h2 class="section-title animate__animated animate__fadeIn">Markalarımız</h2>
          <p class="section-subtitle">
            Dünya lideri temizlik makinesi markalarının Türkiye distribütörü
          </p>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          <router-link
            v-for="(brand, index) in brands"
            :key="brand.id"
            :to="`/marka/${brand.slug}`"
            class="bg-gray-50 rounded-xl p-6 hover:bg-primary/5 transition-all duration-300 group text-center animate__animated animate__fadeIn"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="h-16 flex items-center justify-center mb-3">
              <span class="text-2xl font-bold text-gray-400 group-hover:text-primary transition-colors">
                {{ brand.name }}
              </span>
            </div>
            <p class="text-sm text-gray-600">{{ brand.description }}</p>
          </router-link>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="py-16 bg-gradient-to-r from-primary to-accent text-white">
      <div class="container-custom text-center">
        <h2 class="text-3xl md:text-4xl font-bold mb-4 animate__animated animate__fadeIn">
          Hemen Teklif Alın
        </h2>
        <p class="text-xl mb-8 text-white/90 max-w-2xl mx-auto animate__animated animate__fadeIn animate__delay-200ms">
          İhtiyacınıza en uygun temizlik makinesi için uzman kadromuzdan
          detaylı bilgi ve teklif alın.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center animate__animated animate__fadeIn animate__delay-400ms">
          <router-link
            to="/teklif-al"
            class="inline-flex items-center justify-center gap-2 bg-white text-primary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 hover:scale-105"
          >
            Teklif Al
          </router-link>
          <a
            href="https://wa.me/905016422022"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center justify-center gap-2 bg-green-500 px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-all duration-300 hover:scale-105"
          >
            <svg viewBox="0 0 24 24" class="w-5 h-5" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHead } from '@unhead/vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Autoplay, Pagination, Navigation } from 'swiper/modules'
import { ArrowRight, Sparkles, Truck, Wrench, Home, Building2, Factory } from 'lucide-vue-next'
import 'swiper/css'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import { products } from '@/data/products'
import { brands } from '@/data/brands'
import { heroSlides } from '@/data/heroSlides'

// SEO
useHead({
  title: 'Aktem Makine - Endüstriyel Temizlik Makineleri | Viper, Nilfisk, Rottest',
  meta: [
    {
      name: 'description',
      content: 'Türkiye\'nin lider endüstriyel temizlik makinesi distribütörü. Viper, Nilfisk, Rottest, Smart ve Karcher markalarıyla zemin temizleme, vakum, süpürücü, yıkama makineleri. Profesyonel teknik servis ve kiralama hizmeti.',
    },
    {
      name: 'keywords',
      content: 'endüstriyel temizlik makinesi, zemin temizleme makinesi, vakum makinesi, süpürücü makinesi, yıkama makinesi, Viper, Nilfisk, Rottest, Karcher, temizlik makinesi kiralama, teknik servis',
    },
    { property: 'og:title', content: 'Aktem Makine - Endüstriyel Temizlik Makineleri' },
    { property: 'og:description', content: 'Türkiye\'nin lider endüstriyel temizlik makinesi distribütörü. Profesyonel temizlik ekipmanları, teknik servis ve kiralama hizmeti.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://aktemmakine.com' },
    { property: 'og:image', content: 'https://aktemmakine.com/images/og-home.jpg' },
    { name: 'twitter:title', content: 'Aktem Makine - Endüstriyel Temizlik Makineleri' },
    { name: 'twitter:description', content: 'Türkiye\'nin lider endüstriyel temizlik makinesi distribütörü.' },
  ],
  link: [
    { rel: 'canonical', href: 'https://aktemmakine.com' },
  ],
})

const selectedUsageArea = ref<'ev' | 'ticari' | 'sanayi' | ''>('')

const featuredProducts = computed(() => {
  let filtered = products.filter(p => p.featured)
  if (selectedUsageArea.value) {
    filtered = filtered.filter(p => p.usageArea === selectedUsageArea.value)
  }
  return filtered.slice(0, 8)
})

const toggleUsageArea = (area: 'ev' | 'ticari' | 'sanayi') => {
  if (selectedUsageArea.value === area) {
    selectedUsageArea.value = ''
  } else {
    selectedUsageArea.value = area
  }
}

const features = [
  {
    icon: Sparkles,
    title: 'Profesyonel Ekipman',
    description: 'Viper, Nilfisk, Karcher gibi dünya markalarının orijinal ürünleri',
    bgColor: 'bg-primary/10',
    iconColor: 'text-primary',
  },
  {
    icon: Wrench,
    title: 'Teknik Servis',
    description: 'Profesyonel teknik destek, bakım ve yedek parça hizmeti',
    bgColor: 'bg-accent/10',
    iconColor: 'text-accent',
  },
  {
    icon: Truck,
    title: 'Kiralama',
    description: 'Esnek kiralama seçenekleri ile ihtiyacınıza uygun çözümler',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
  },
]

const handleImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.style.display = 'none'
}
</script>

<style scoped>
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
</style>