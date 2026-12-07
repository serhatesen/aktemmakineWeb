<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <div class="container-custom py-12">
      <router-link to="/urun" class="inline-flex items-center gap-2 text-primary mb-6 hover:underline">
        <ArrowLeft :size="18" />
        Ürünlere Dön
      </router-link>
      
      <div v-if="product" class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Product Images -->
        <div class="animate__animated animate__fadeInLeft">
          <div class="bg-white rounded-xl shadow-md p-8">
            <div class="relative h-96">
              <img
                v-if="product.images[0]"
                :src="product.images[currentImageIndex]"
                :alt="product.name"
                class="w-full h-full object-contain"
                @error="handleImageError"
              />
              <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                <span>Ürün Görseli</span>
              </div>
            </div>
            <div v-if="product.images.length > 1" class="flex gap-2 mt-4">
              <button
                v-for="(_, index) in product.images"
                :key="index"
                @click="currentImageIndex = index"
                :class="[
                  'w-16 h-16 rounded border-2 overflow-hidden',
                  currentImageIndex === index ? 'border-primary' : 'border-gray-200'
                ]"
              />
            </div>
          </div>
        </div>

        <!-- Product Info -->
        <div class="animate__animated animate__fadeInRight">
          <div class="bg-primary text-white text-sm px-3 py-1 rounded inline-block mb-4 uppercase">
            {{ product.brand }}
          </div>
          <h1 class="text-3xl md:text-4xl font-bold mb-4">{{ product.name }}</h1>
          <p class="text-gray-600 text-lg mb-6">{{ product.shortDescription }}</p>

          <!-- Features -->
          <div v-if="product.features.length" class="mb-8">
            <h3 class="font-bold text-lg mb-3">Özellikler</h3>
            <ul class="space-y-2">
              <li v-for="feature in product.features" :key="feature" class="flex items-start gap-2">
                <CheckCircle :size="18" class="text-accent mt-0.5 flex-shrink-0" />
                <span class="text-gray-700">{{ feature }}</span>
              </li>
            </ul>
          </div>

          <!-- Specifications -->
          <div class="mb-8">
            <h3 class="font-bold text-lg mb-3">Teknik Özellikler</h3>
            <div class="bg-gray-50 rounded-lg p-4">
              <table class="w-full text-sm">
                <tbody>
                  <tr v-for="(value, key) in product.specifications" :key="key" class="border-b last:border-0">
                    <td class="py-2 font-medium text-gray-600">{{ key }}</td>
                    <td class="py-2 text-gray-900">{{ value }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Usage Areas -->
          <div v-if="product.usageAreas.length" class="mb-8">
            <h3 class="font-bold text-lg mb-3">Kullanım Alanları</h3>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="area in product.usageAreas"
                :key="area"
                class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm"
              >
                {{ area }}
              </span>
            </div>
          </div>

          <!-- CTA -->
          <div class="flex flex-col sm:flex-row gap-4">
            <router-link
              to="/teklif-al"
              class="btn-primary text-center"
            >
              Teklif Al
            </router-link>
            <a
              :href="`https://wa.me/905016422022?text=Merhaba, ${product.name} ürünü hakkında bilgi almak istiyorum.`"
              target="_blank"
              class="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold text-center transition-colors"
            >
              WhatsApp ile Sor
            </a>
          </div>
        </div>
      </div>

      <!-- Related Products -->
      <div v-if="relatedProducts.length" class="mt-16">
        <h2 class="text-2xl font-bold mb-6">Benzer Ürünler</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <router-link
            v-for="related in relatedProducts"
            :key="related.id"
            :to="`/urun/${related.slug}`"
            class="card group"
          >
            <div class="relative h-40 bg-gray-100">
              <img
                v-if="related.images[0]"
                :src="related.images[0]"
                :alt="related.name"
                class="w-full h-full object-contain p-4"
              />
              <div class="absolute top-2 right-2 bg-primary text-white text-xs px-2 py-1 rounded uppercase">
                {{ related.brand }}
              </div>
            </div>
            <div class="p-4">
              <h3 class="font-semibold group-hover:text-primary transition-colors">
                {{ related.name }}
              </h3>
            </div>
          </router-link>
        </div>
      </div>

      <!-- Not Found -->
      <div v-if="!product" class="text-center py-20">
        <h1 class="text-2xl font-bold text-gray-600 mb-4">Ürün bulunamadı</h1>
        <router-link to="/urun" class="text-primary hover:underline">
          Ürünlere dön
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { ArrowLeft, CheckCircle } from 'lucide-vue-next'
import { products } from '@/data/products'
import { getRelatedProducts } from '@/data/products'

const route = useRoute()
const currentImageIndex = ref(0)

const product = computed(() =>
  products.find(p => p.slug === route.params.slug)
)

// Dynamic SEO based on product
const seoTitle = computed(() =>
  product.value
    ? (product.value.metaTitle || `${product.value.name} | Aktem Makine`)
    : 'Ürün Bulunamadı | Aktem Makine'
)

const seoDescription = computed(() =>
  product.value
    ? (product.value.metaDescription || `${product.value.name} - ${product.value.shortDescription}. ${product.value.brand} marka, ${product.value.category} kategorisinde. Profesyonel temizlik ekipmanları için teklif alın.`)
    : 'Ürün bulunamadı.'
)

useHead({
  title: seoTitle,
  meta: [
    { name: 'description', content: seoDescription },
    { property: 'og:title', content: seoTitle },
    { property: 'og:description', content: seoDescription },
    { property: 'og:type', content: 'product' },
    { property: 'og:url', content: `https://aktemmakine.com/urun/${route.params.slug}` },
    { property: 'og:image', content: product.value?.images[0] || '' },
    { name: 'twitter:title', content: seoTitle },
    { name: 'twitter:description', content: seoDescription },
  ],
  link: [
    { rel: 'canonical', href: `https://aktemmakine.com/urun/${route.params.slug}` },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => {
        if (!product.value) return '{}'
        if (product.value.schemaJsonLd) {
          try { return product.value.schemaJsonLd }
          catch { /* use fallback below */ }
        }
        return JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Product',
          name: product.value.name,
          description: product.value.metaDescription || product.value.description,
          brand: {
            '@type': 'Brand',
            name: product.value.brand.toUpperCase(),
          },
          image: product.value.images,
          category: product.value.category,
          offers: {
            '@type': 'Offer',
            availability: 'https://schema.org/InStock',
            seller: {
              '@type': 'Organization',
              name: 'Aktem Makine',
            },
          },
        })
      }),
    },
  ],
})

const relatedProducts = computed(() => {
  if (!product.value) return []
  return getRelatedProducts(product.value.slug)
})

const handleImageError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.style.display = 'none'
}
</script>