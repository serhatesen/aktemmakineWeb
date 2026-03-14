<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-secondary to-primary text-white py-16">
      <div class="container-custom">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInUp">
          Blog
        </h1>
        <p class="text-xl text-white/90 animate__animated animate__fadeInUp animate__delay-200ms">
          Temizlik makinesi dünyasından haberler ve ipuçları
        </p>
      </div>
    </section>

    <!-- Posts -->
    <section class="py-12">
      <div class="container-custom">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <router-link
            v-for="(post, index) in blogPosts"
            :key="post.id"
            :to="`/blog/${post.slug}`"
            class="card group animate__animated animate__fadeIn"
            :style="{ animationDelay: `${index * 100}ms` }"
          >
            <div class="relative h-48 bg-gray-200 overflow-hidden">
              <img
                v-if="post.image"
                :src="post.image"
                :alt="post.title"
                class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                @error="handleImageError"
              />
              <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
                <span class="text-sm">Blog Görseli</span>
              </div>
              <div class="absolute top-3 left-3 bg-accent text-white text-xs px-2 py-1 rounded">
                {{ post.category }}
              </div>
            </div>
            <div class="p-6">
              <div class="flex items-center gap-2 text-sm text-gray-500 mb-2">
                <span>{{ formatDate(post.date) }}</span>
                <span>•</span>
                <span>{{ post.author }}</span>
              </div>
              <h3 class="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                {{ post.title }}
              </h3>
              <p class="text-gray-600 text-sm line-clamp-2">{{ post.excerpt }}</p>
              <div class="flex flex-wrap gap-2 mt-3">
                <span
                  v-for="tag in post.tags.slice(0, 3)"
                  :key="tag"
                  class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
                >
                  #{{ tag }}
                </span>
              </div>
            </div>
          </router-link>
        </div>

        <div v-if="blogPosts.length === 0" class="text-center py-12 text-gray-500">
          Henüz blog yazısı bulunmamaktadır.
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { blogPosts } from '@/data/blogPosts'

// SEO
useHead({
  title: 'Blog - Temizlik Makinesi İpuçları | Aktem Makine',
  meta: [
    {
      name: 'description',
      content: 'Endüstriyel temizlik makineleri hakkında blog yazıları. Makine seçimi, bakım ipuçları, kiralama rehberi ve sektörel çözümler hakkında bilgi edinin.',
    },
    {
      name: 'keywords',
      content: 'temizlik makinesi blog, makine seçimi, bakım ipuçları, temizlik rehberi, endüstriyel temizlik yazıları',
    },
    { property: 'og:title', content: 'Blog - Aktem Makine' },
    { property: 'og:description', content: 'Temizlik makinesi dünyasından haberler ve ipuçları.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://aktemmakine.com/blog' },
    { name: 'twitter:title', content: 'Blog - Aktem Makine' },
  ],
  link: [
    { rel: 'canonical', href: 'https://aktemmakine.com/blog' },
  ],
})

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('tr-TR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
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