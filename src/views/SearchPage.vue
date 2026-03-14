<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-secondary to-primary text-white py-16">
      <div class="container-custom">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInUp">
          Ürün Ara
        </h1>
        <p class="text-xl text-white/90 animate__animated animate__fadeInUp animate__delay-200ms">
          İhtiyacınıza uygun ürünü bulun
        </p>
      </div>
    </section>
    
    <!-- Search & Filters -->
    <section class="bg-white shadow-sm sticky top-16 z-40">
      <div class="container-custom py-4">
        <div class="flex flex-wrap gap-4 items-center">
          <!-- Search Input -->
          <div class="relative flex-1 min-w-64">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" :size="18" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Ürün adı veya özellik ara..."
              class="w-full border rounded-lg pl-10 pr-3 py-2 text-sm"
              @keyup.enter="applyFilters"
            />
          </div>

          <!-- Usage Area Filter -->
          <div class="flex gap-2">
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

          <!-- Brand Filter -->
          <div>
            <label class="text-sm text-gray-600 mr-2">Marka:</label>
            <select
              v-model="selectedBrand"
              class="border rounded-lg px-3 py-2 text-sm"
              @change="applyFilters"
            >
              <option value="">Tümü</option>
              <option v-for="brand in brands" :key="brand.id" :value="brand.id">
                {{ brand.name }}
              </option>
            </select>
          </div>

          <!-- Category Filter -->
          <div>
            <label class="text-sm text-gray-600 mr-2">Kategori:</label>
            <select
              v-model="selectedCategory"
              class="border rounded-lg px-3 py-2 text-sm"
              @change="applyFilters"
            >
              <option value="">Tümü</option>
              <option v-for="cat in categories" :key="cat.value" :value="cat.value">
                {{ cat.label }}
              </option>
            </select>
          </div>

          <!-- Clear Button -->
          <button
            v-if="hasFilters"
            @click="clearFilters"
            class="text-sm text-primary hover:underline"
          >
            Temizle
          </button>
        </div>
      </div>
    </section>

    <!-- Results -->
    <section class="py-12">
      <div class="container-custom">
        <p class="text-gray-600 mb-6">
          {{ filteredProducts.length }} ürün bulundu
        </p>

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

        <div v-if="filteredProducts.length === 0" class="text-center py-12 text-gray-500">
          Arama kriterlerinize uygun ürün bulunamadı.
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute, useRouter } from 'vue-router'
import { Search, Home, Building2, Factory } from 'lucide-vue-next'
import { products } from '@/data/products'
import { brands } from '@/data/brands'

// SEO
useHead({
  title: 'Ürün Ara - Endüstriyel Temizlik Makineleri | Aktem Makine',
  meta: [
    {
      name: 'description',
      content: 'Ev, ticari ve sanayi tipi temizlik makineleri arasında arama yapın. Kullanım alanına göre ürünleri filtreleyin.',
    },
    { property: 'og:title', content: 'Ürün Ara - Aktem Makine' },
    { property: 'og:description', content: 'Ev, ticari ve sanayi tipi temizlik makineleri arasında arama yapın.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://aktemmakine.com/arama' },
  ],
  link: [
    { rel: 'canonical', href: 'https://aktemmakine.com/arama' },
  ],
})

const route = useRoute()
const router = useRouter()

const searchQuery = ref('')
const selectedBrand = ref('')
const selectedCategory = ref('')
const selectedUsageArea = ref<'ev' | 'ticari' | 'sanayi' | ''>('')

const categories = [
  { value: 'zemin-temizleme', label: 'Zemin Temizleme' },
  { value: 'vakum', label: 'Vakum' },
  { value: 'supurucu', label: 'Süpürücü' },
  { value: 'yikama', label: 'Yıkama' },
  { value: 'hali-yikama', label: 'Halı Yıkama' },
  { value: 'cilalama', label: 'Cilalama' },
  { value: 'kompresor', label: 'Kompresör' },
]

// URL parametrelerini oku - hem mount'ta hem değişikliklerde
const readQueryParams = () => {
  const q = route.query.q as string
  const marka = route.query.marka as string
  const kategori = route.query.kategori as string
  const tip = route.query.kullanim as 'ev' | 'ticari' | 'sanayi' | ''

  searchQuery.value = q || ''
  selectedBrand.value = marka || ''
  selectedCategory.value = kategori || ''
  selectedUsageArea.value = tip || ''
}

// Route değişikliklerini izle
watch(() => route.query, readQueryParams, { immediate: true })

const hasFilters = computed(() => {
  return searchQuery.value || selectedBrand.value || selectedCategory.value || selectedUsageArea.value
})

const filteredProducts = computed(() => {
  return products.filter(p => {
    if (selectedUsageArea.value && p.usageArea !== selectedUsageArea.value) return false
    if (selectedBrand.value && p.brand !== selectedBrand.value) return false
    if (selectedCategory.value && p.category !== selectedCategory.value) return false
    if (searchQuery.value) {
      const query = searchQuery.value.toLowerCase()
      return p.name.toLowerCase().includes(query) ||
             p.shortDescription.toLowerCase().includes(query) ||
             p.brand.toLowerCase().includes(query)
    }
    return true
  })
})

const applyFilters = () => {
  const params = new URLSearchParams()
  if (searchQuery.value) params.set('q', searchQuery.value)
  if (selectedBrand.value) params.set('marka', selectedBrand.value)
  if (selectedCategory.value) params.set('kategori', selectedCategory.value)
  if (selectedUsageArea.value) params.set('kullanim', selectedUsageArea.value)

  const queryString = params.toString()
  router.replace(`/arama${queryString ? '?' + queryString : ''}`)
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedBrand.value = ''
  selectedCategory.value = ''
  selectedUsageArea.value = ''
  router.replace('/arama')
}

const toggleUsageArea = (area: 'ev' | 'ticari' | 'sanayi') => {
  if (selectedUsageArea.value === area) {
    selectedUsageArea.value = ''
  } else {
    selectedUsageArea.value = area
  }
  applyFilters()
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