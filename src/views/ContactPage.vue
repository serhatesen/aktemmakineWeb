<!-- Design & Development: Serhat Esen, serhatesen.com  -->

<template>
  <div class="min-h-screen bg-background">
    <!-- Hero -->
    <section class="bg-gradient-to-r from-secondary to-primary text-white py-16">
      <div class="container-custom">
        <h1 class="text-4xl md:text-5xl font-bold mb-4 animate__animated animate__fadeInUp">
          İletişim
        </h1>
        <p class="text-xl text-white/90 animate__animated animate__fadeInUp animate__delay-200ms">
          Bize ulaşın, size yardımcı olalım
        </p>
      </div>
    </section>
    
    <!-- Content -->
    <section class="py-12">
      <div class="container-custom">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <!-- Contact Info -->
          <div class="animate__animated animate__fadeInLeft">
            <h2 class="text-2xl font-bold mb-6">İletişim Bilgileri</h2>

            <div class="space-y-6">
              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone class="text-primary" :size="24" />
                </div>
                <div>
                  <h3 class="font-bold">Telefon</h3>
                  <p class="text-gray-600">Tel: <a href="tel:+902626422022" class="hover:text-primary">0 262 642 20 22</a></p>
                  <p class="text-gray-600">Cep: <a href="tel:+905016422022" class="hover:text-primary">0501 642 20 22</a></p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail class="text-primary" :size="24" />
                </div>
                <div>
                  <h3 class="font-bold">E-posta</h3>
                  <p class="text-gray-600"><a href="mailto:info@aktemmakine.com" class="hover:text-primary">info@aktemmakine.com</a></p>
                  <p class="text-gray-600"><a href="mailto:satis@aktemmakine.com" class="hover:text-primary">satis@aktemmakine.com</a></p>
                  <p class="text-gray-600"><a href="mailto:servis@aktemmakine.com" class="hover:text-primary">servis@aktemmakine.com</a></p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <MapPin class="text-primary" :size="24" />
                </div>
                <div>
                  <h3 class="font-bold">Adres</h3>
                  <p class="text-gray-600">Köşklüçeşme Mahallesi, Yeni Bağdat Caddesi, No: 293/B, Gebze/Kocaeli</p>
                </div>
              </div>

              <div class="flex items-start gap-4">
                <div class="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock class="text-primary" :size="24" />
                </div>
                <div>
                  <h3 class="font-bold">Çalışma Saatleri</h3>
                  <p class="text-gray-600">Pazartesi - Cumartesi: 08:30 - 18:00</p>
                  <p class="text-gray-600">Pazar: Kapalı</p>
                </div>
              </div>
            </div>

            <!-- WhatsApp -->
            <a
              href="https://wa.me/905016422022"
              target="_blank"
              class="mt-8 bg-green-500 hover:bg-green-600 text-white rounded-xl p-6 flex items-center gap-4 transition-colors inline-flex"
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
          </div>

          <!-- Map -->
          <div class="animate__animated animate__fadeInRight">
            <h2 class="text-2xl font-bold mb-6">Konum</h2>
            <div class="rounded-xl overflow-hidden h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3019.8437!2d29.4346!3d40.7923!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14caded5e5b5a5a5%3A0x5a5a5a5a5a5a5a5a!2sK%C3%B6%C5%9Fkl%C3%BC%C3%A7e%C5%9Fme%20Mah.%2C%20Yeni%20Ba%C4%9Fdat%20Cad.%20No%3A293%2FB%2C%20Gebze%2FKocaeli!5e0!3m2!1str!2str!4v1700000000000!5m2!1str!2str"
                width="100%"
                height="100%"
                style="border:0"
                allowfullscreen
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useHead } from '@unhead/vue'
import { Phone, Mail, MapPin, Clock } from 'lucide-vue-next'

// SEO
useHead({
  title: 'İletişim - Aktem Makine',
  meta: [
    {
      name: 'description',
      content: 'Aktem Makine ile iletişime geçin. Tel: 0 262 642 20 22, Cep: 0501 642 20 22. E-posta: info@aktemmakine.com, satis@aktemmakine.com, servis@aktemmakine.com. Gebze, Kocaeli.',
    },
    {
      name: 'keywords',
      content: 'Aktem Makine iletişim, temizlik makinesi satış, teknik servis iletişim, endüstriyel temizlik ekipmanları',
    },
    { property: 'og:title', content: 'İletişim - Aktem Makine' },
    { property: 'og:description', content: 'Aktem Makine ile iletişime geçin. Profesyonel temizlik makinesi çözümleri.' },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://aktemmakine.com/iletisim' },
    { name: 'twitter:title', content: 'İletişim - Aktem Makine' },
    { name: 'twitter:description', content: 'Aktem Makine ile iletişime geçin.' },
  ],
  link: [
    { rel: 'canonical', href: 'https://aktemmakine.com/iletisim' },
  ],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'ContactPage',
        name: 'İletişim - Aktem Makine',
        description: 'Aktem Makine iletişim bilgileri',
        mainEntity: {
          '@type': 'LocalBusiness',
          name: 'Aktem Makine',
          telephone: ['+902626422022', '+905016422022'],
          email: ['info@aktemmakine.com', 'satis@aktemmakine.com', 'servis@aktemmakine.com'],
          address: {
            '@type': 'PostalAddress',
            streetAddress: 'Köşklüçeşme Mah., Yeni Bağdat Cad. No: 293/B',
            addressLocality: 'Gebze',
            addressRegion: 'Kocaeli',
            addressCountry: 'TR',
          },
        },
      }),
    },
  ],
})
</script>