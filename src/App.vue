<!-- Design & Development: Serhat Esen, serhatesen.com  -->

<template>
  <div class="min-h-screen flex flex-col">
    <Header />
    <main class="flex-grow">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    <Footer />
    <FloatingButtons />
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue'
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
import FloatingButtons from '@/components/layout/FloatingButtons.vue'

// Global SEO defaults
useHead({
  htmlAttrs: {
    lang: 'tr',
  },
  meta: [
    { name: 'robots', content: 'index, follow' },
    { name: 'googlebot', content: 'index, follow' },
    { property: 'og:locale', content: 'tr_TR' },
    { property: 'og:site_name', content: 'Aktem Makine' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ],
})
</script>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>