<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <div class="container-custom py-12">
      <router-link to="/blog" class="inline-flex items-center gap-2 text-primary mb-6 hover:underline">
        <ArrowLeft :size="18" />
        Blog'a Dön
      </router-link>
      
      <article v-if="post" class="max-w-3xl mx-auto animate__animated animate__fadeIn">
        <div class="bg-white rounded-xl shadow-md overflow-hidden">
          <!-- Featured Image -->
          <div class="relative h-64 md:h-80 bg-gray-200">
            <img
              v-if="post.image"
              :src="post.image"
              :alt="post.title"
              class="w-full h-full object-cover"
              @error="handleImageError"
            />
            <div v-else class="w-full h-full flex items-center justify-center text-gray-400">
              <span>Blog Görseli</span>
            </div>
          </div>

          <div class="p-8">
            <!-- Meta Info -->
            <div class="flex flex-wrap items-center gap-3 text-sm text-gray-500 mb-4">
              <span class="bg-accent text-white px-3 py-1 rounded">{{ post.category }}</span>
              <span>{{ formatDate(post.date) }}</span>
              <span>•</span>
              <span>{{ post.author }}</span>
            </div>

            <!-- Title -->
            <h1 class="text-3xl md:text-4xl font-bold mb-6">{{ post.title }}</h1>

            <!-- Tags -->
            <div class="flex flex-wrap gap-2 mb-6">
              <span
                v-for="tag in post.tags"
                :key="tag"
                class="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded"
              >
                #{{ tag }}
              </span>
            </div>

            <!-- Content -->
            <div class="prose prose-lg max-w-none" v-html="renderContent(post.content)"></div>

            <!-- Share -->
            <div class="mt-8 pt-6 border-t">
              <p class="text-sm text-gray-600 mb-3">Bu yazıyı paylaş:</p>
              <div class="flex gap-3">
                <a
                  :href="`https://wa.me/?text=${encodeURIComponent(post.title + ' - ' + 'https://aktemmakine.com/blog/' + post.slug)}`"
                  target="_blank"
                  class="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  :href="`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent('https://aktemmakine.com/blog/' + post.slug)}`"
                  target="_blank"
                  class="bg-blue-400 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm transition-colors"
                >
                  Twitter
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Related Posts -->
        <div v-if="relatedPosts.length" class="mt-12">
          <h2 class="text-2xl font-bold mb-6">Benzer Yazılar</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <router-link
              v-for="related in relatedPosts"
              :key="related.id"
              :to="`/blog/${related.slug}`"
              class="card group"
            >
              <div class="relative h-32 bg-gray-200">
                <img
                  v-if="related.image"
                  :src="related.image"
                  :alt="related.title"
                  class="w-full h-full object-cover"
                />
                <div class="absolute top-2 left-2 bg-accent text-white text-xs px-2 py-1 rounded">
                  {{ related.category }}
                </div>
              </div>
              <div class="p-4">
                <h3 class="font-semibold text-sm group-hover:text-primary transition-colors line-clamp-2">
                  {{ related.title }}
                </h3>
              </div>
            </router-link>
          </div>
        </div>
      </article>

      <div v-if="!post" class="text-center py-20">
        <h1 class="text-2xl font-bold text-gray-600 mb-4">Yazı bulunamadı</h1>
        <router-link to="/blog" class="text-primary hover:underline">
          Blog'a dön
        </router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useHead } from '@unhead/vue'
import { useRoute } from 'vue-router'
import { ArrowLeft } from 'lucide-vue-next'
import { getBlogPostBySlug, getRelatedBlogPosts } from '@/data/blogPosts'

const route = useRoute()

const post = computed(() => getBlogPostBySlug(route.params.slug as string))

const relatedPosts = computed(() => {
  if (!post.value) return []
  return getRelatedBlogPosts(post.value.slug)
})

// Dynamic SEO
const seoTitle = computed(() =>
  post.value
    ? (post.value.metaTitle || `${post.value.title} | Aktem Makine Blog`)
    : 'Yazı Bulunamadı | Aktem Makine'
)

const seoDescription = computed(() =>
  post.value
    ? (post.value.metaDescription || post.value.excerpt)
    : 'Blog yazısı bulunamadı.'
)

useHead({
  title: seoTitle,
  meta: [
    { name: 'description', content: seoDescription },
    { property: 'og:title', content: seoTitle },
    { property: 'og:description', content: seoDescription },
    { property: 'og:type', content: 'article' },
    { property: 'og:url', content: `https://aktemmakine.com/blog/${route.params.slug}` },
    { property: 'og:image', content: post.value?.image || '' },
    { name: 'twitter:title', content: seoTitle },
    { name: 'twitter:description', content: seoDescription },
  ],
  link: [
    { rel: 'canonical', href: `https://aktemmakine.com/blog/${route.params.slug}` },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: computed(() => {
        if (!post.value) return '{}'
        if (post.value.schemaJsonLd) {
          try { return post.value.schemaJsonLd }
          catch { /* use fallback */ }
        }
        return JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: post.value.title,
          description: post.value.metaDescription || post.value.excerpt,
          datePublished: post.value.date,
          author: {
            '@type': 'Organization',
            name: post.value.author,
          },
          publisher: {
            '@type': 'Organization',
            name: 'Aktem Makine',
          },
          image: post.value.image,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://aktemmakine.com/blog/${post.value.slug}`,
          },
        })
      }),
    },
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

const renderContent = (content: string): string => {
  // Simple markdown-like rendering
  return content
    .replace(/## (.*)/g, '<h2 class="text-2xl font-bold mt-6 mb-4">$1</h2>')
    .replace(/### (.*)/g, '<h3 class="text-xl font-semibold mt-4 mb-3">$1</h3>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/- (.*)/g, '<li class="ml-4">$1</li>')
    .replace(/✅ (.*)/g, '<li class="ml-4">✅ $1</li>')
    .replace(/⚠️ (.*)/g, '<p class="bg-yellow-50 p-4 rounded-lg">⚠️ $1</p>')
    .replace(/\n\n/g, '</p><p class="text-gray-600 leading-relaxed my-4">')
    .replace(/\|(.*)\|/g, (match) => {
      const cells = match.split('|').filter(c => c.trim())
      return `<tr>${cells.map(c => `<td class="border px-4 py-2">${c.trim()}</td>`).join('')}</tr>`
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

.prose :deep(h2) {
  color: #1e293b;
  margin-top: 2rem;
}

.prose :deep(h3) {
  color: #334155;
}

.prose :deep(p) {
  color: #475569;
  line-height: 1.75;
}

.prose :deep(ul) {
  list-style-type: disc;
  padding-left: 1.5rem;
  margin: 1rem 0;
}

.prose :deep(li) {
  margin: 0.5rem 0;
  color: #475569;
}

.prose :deep(table) {
  width: 100%;
  border-collapse: collapse;
  margin: 1.5rem 0;
}

.prose :deep(th),
.prose :deep(td) {
  border: 1px solid #e2e8f0;
  padding: 0.75rem;
  text-align: left;
}

.prose :deep(th) {
  background: #f8fafc;
  font-weight: 600;
}
</style>