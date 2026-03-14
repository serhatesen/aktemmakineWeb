<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-secondary to-primary text-white py-16">
      <div class="container-custom">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInUp">
          {{ brand?.name || 'Marka' }}
        </h1>
        <p class="text-xl text-white/90 animate__animated animate__fadeInUp animate__delay-200ms">
          {{ brand?.description }}
        </p>
      </div>
    </section>
    
    <!-- Karcher Coming Soon -->
    <section v-if="brand?.slug === 'karcher'" class="py-20">
      <div class="container-custom">
        <div class="text-center animate__animated animate__fadeIn">
          <div class="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <Clock class="text-gray-400" :size="48" />
          </div>
          <h2 class="text-2xl font-bold text-gray-900 mb-4">Ürünlerimiz yakında burada olacak</h2>
          <p class="text-gray-600 mb-8 max-w-md mx-auto">
            Karcher ürünleri için hazırlıklar devam ediyor. En kısa sürede sizinle olacağız.
          </p>
          <router-link to="/urun" class="btn-primary">
            Diğer Ürünleri İncele
          </router-link>
        </div>
      </div>
    </section>

    <!-- Normal Brand Page -->
    <template v-else>
      <!-- Filters -->
      <section class="bg-white shadow-sm sticky top-16 z-40">
        <div class="container-custom py-4">
          <div class="flex flex-wrap gap-4 items-center">
            <div>
              <label class="text-sm text-gray-600 mr-2">Kategori:</label>
              <select
                v-model="selectedCategory"
                class="border rounded-lg px-3 py-2 text-sm"
              >
                <option value="">Tümü</option>
                <option v-for="cat in availableCategories" :key="cat" :value="cat">
                  {{ getCategoryLabel(cat) }}
                </option>
              </select>
            </div>
            <button
              v-if="selectedCategory"
              @click="selectedCategory = ''"
              class="text-sm text-primary hover:underline"
            >
              Filtreyi Temizle
            </button>
          </div>
        </div>
      </section>

      <!-- Products Grid -->
      <section class="py-12">
        <div class="container-custom">
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            <router-link
              v-for="product in filteredProducts"
              :key="product.id"
              :to="`/urun/${product.slug}`"
              class="card group animate__animated animate__fadeIn"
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

          <div v-if="filteredProducts.length === 0" class="text-center py-12 text-gray-500">
            Bu markada ürün bulunamadı.
          </div>
        </div>
      </section>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { Clock } from 'lucide-vue-next'
import { products } from '@/data/products'
import { brands } from '@/data/brands'

const route = useRoute()
const selectedCategory = ref('')

const brand = computed(() =>
  brands.find(b => b.slug === route.params.slug)
)

// Dynamic SEO based on brand
const seoTitle = computed(() =>
  brand.value ? `${brand.value.name} Ürünleri | Aktem Makine` : 'Marka | Aktem Makine'
)

const seoDescription = computed(() =>
  brand.value
    ? `${brand.value.name} marka endüstriyel temizlik makineleri. ${brand.value.description}. Profesyonel temizlik ekipmanları için teklif alın.`
    : 'Marka ürünleri.'
)

useHead({
  title: seoTitle,
  meta: [
    { name: 'description', content: seoDescription },
    { property: 'og:title', content: seoTitle },
    { property: 'og:description', content: seoDescription },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: `https://aktemmakine.com/marka/${route.params.slug}` },
    { name: 'twitter:title', content: seoTitle },
    { name: 'twitter:description', content: seoDescription },
  ],
  link: [
    { rel: 'canonical', href: `https://aktemmakine.com/marka/${route.params.slug}` },
  ],
})

const brandProducts = computed(() =>
  products.filter(p => p.brand === route.params.slug)
)

const availableCategories = computed(() => {
  const cats = new Set(brandProducts.value.map(p => p.category))
  return Array.from(cats)
})

const filteredProducts = computed(() => {
  if (!selectedCategory.value) return brandProducts.value
  return brandProducts.value.filter(p => p.category === selectedCategory.value)
})

const getCategoryLabel = (cat: string): string => {
  const labels: Record<string, string> = {
    'zemin-temizleme': 'Zemin Temizleme',
    'vakum': 'Vakum',
    'supurucu': 'Süpürücü',
    'yikama': 'Yıkama',
    'hali-yikama': 'Halı Yıkama',
    'cilalama': 'Cilalama',
    'kompresor': 'Kompresör',
    'aksesuar': 'Aksesuar',
  }
  return labels[cat] || cat
}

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