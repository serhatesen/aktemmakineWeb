<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <div class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-secondary to-primary text-white py-16">
      <div class="container-custom">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInUp">
          Teklif Al
        </h1>
        <p class="text-xl text-white/90 animate__animated animate__fadeInUp animate__delay-200ms">
          İhtiyacınıza uygun teklifi hemen alın
        </p>
      </div>
    </section>
    
    <!-- Form -->
    <section class="py-12">
      <div class="container-custom max-w-2xl">
        <form @submit.prevent="handleSubmit" class="bg-white rounded-xl shadow-md p-8 animate__animated animate__fadeIn">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Ad Soyad *</label>
              <input
                v-model="form.name"
                type="text"
                required
                class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="Adınız Soyadınız"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">Telefon *</label>
              <input
                v-model="form.phone"
                type="tel"
                required
                class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="05XX XXX XX XX"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">E-posta</label>
              <input
                v-model="form.email"
                type="email"
                class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="email@example.com"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">İlgi Alanı</label>
              <select
                v-model="form.interest"
                class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary"
              >
                <option value="">Seçiniz</option>
                <option value="satinalma">Ürün Satın Alma</option>
                <option value="kiralama">Kiralama</option>
                <option value="servis">Servis/Bakım</option>
                <option value="yedekparca">Yedek Parça</option>
                <option value="diger">Diğer</option>
              </select>
            </div>
            <div class="md:col-span-2">
              <label class="block text-sm font-medium text-gray-700 mb-2">Mesajınız *</label>
              <textarea
                v-model="form.message"
                required
                rows="5"
                class="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary focus:border-primary"
                placeholder="İhtiyacınızı detaylı açıklayınız..."
              />
            </div>
          </div>

          <div class="mt-6">
            <button
              type="submit"
              :disabled="isSubmitting"
              class="btn-primary w-full md:w-auto"
            >
              {{ isSubmitting ? 'Gönderiliyor...' : 'Teklif İste' }}
            </button>
          </div>

          <div v-if="submitMessage" :class="['mt-4 p-4 rounded-lg', submitSuccess ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700']">
            {{ submitMessage }}
          </div>
        </form>

        <!-- Contact Info -->
        <div class="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <a
            href="https://wa.me/905016422022"
            target="_blank"
            class="bg-green-500 hover:bg-green-600 text-white rounded-xl p-6 flex items-center gap-4 transition-colors"
          >
            <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <svg viewBox="0 0 24 24" class="w-6 h-6" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
              </svg>
            </div>
            <div>
              <h3 class="font-bold">WhatsApp ile İletişim</h3>
              <p class="text-white/80 text-sm">Hızlı cevap için WhatsApp kullanın</p>
            </div>
          </a>
          <a
            href="tel:+905016422022"
            class="bg-primary hover:bg-blue-700 text-white rounded-xl p-6 flex items-center gap-4 transition-colors"
          >
            <div class="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
              <Phone :size="24" />
            </div>
            <div>
              <h3 class="font-bold">Telefon ile Arayın</h3>
              <p class="text-white/80 text-sm">0501 642 20 22</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useHead } from '@unhead/vue'
import { Phone } from 'lucide-vue-next'

// SEO
useHead({
  title: 'Teklif Al - Ücretsiz Fiyat Teklifi | Aktem Makine',
  meta: [
    {
      name: 'description',
      content: 'Endüstriyel temizlik makineleri için ücretsiz teklif alın. Satın alma, kiralama, servis ve yedek parça talepleriniz için hemen iletişime geçin. WhatsApp: 0501 642 20 22',
    },
    {
      name: 'keywords',
      content: 'temizlik makinesi teklif, fiyat teklifi, ücretsiz keşif, temizlik ekipmanı fiyat, endüstriyel temizlik teklifi',
    },
    { property: 'og:title', content: 'Teklif Al - Aktem Makine' },
    { property: 'og:description', content: 'Endüstriyel temizlik makineleri için ücretsiz teklif alın.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://aktemmakine.com/teklif-al' },
    { name: 'twitter:title', content: 'Teklif Al - Aktem Makine' },
  ],
  link: [
    { rel: 'canonical', href: 'https://aktemmakine.com/teklif-al' },
  ],
})

const form = reactive({
  name: '',
  phone: '',
  email: '',
  interest: '',
  message: '',
})

const isSubmitting = ref(false)
const submitMessage = ref('')
const submitSuccess = ref(false)

const handleSubmit = async () => {
  isSubmitting.value = true
  submitMessage.value = ''

  try {
    // Simulated form submission
    await new Promise(resolve => setTimeout(resolve, 1500))
    submitSuccess.value = true
    submitMessage.value = 'Talebiniz başarıyla alındı. En kısa sürede sizinle iletişime geçeceğiz.'

    // Reset form
    form.name = ''
    form.phone = ''
    form.email = ''
    form.interest = ''
    form.message = ''
  } catch {
    submitSuccess.value = false
    submitMessage.value = 'Bir hata oluştu. Lütfen daha sonra tekrar deneyin.'
  } finally {
    isSubmitting.value = false
  }
}
</script>