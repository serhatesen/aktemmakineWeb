<!-- Design & Development: Serhat Esen, serhatesen.com  -->
<template>
  <footer class="bg-secondary text-white">
    <div class="container-custom py-12">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Company Info -->
        <div>
          <router-link to="/" class="inline-block text-2xl font-bold mb-4">
            AKTEM<span class="text-accent">MAKİNE</span>
          </router-link>
          <p class="text-gray-300 text-sm mb-4">
            Endüstriyel temizlik makineleri sektöründe lider firma.
            Profesyonel zemin temizleme, yıkama ve vakum çözümleri sunuyoruz.
          </p>
          <div class="flex gap-4">
            <a
              href="https://wa.me/905016422022"
              target="_blank"
              rel="noopener noreferrer"
              class="bg-green-500 hover:bg-green-600 w-10 h-10 rounded-full flex items-center justify-center transition-colors"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" class="w-5 h-5" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>
        </div>
        
        <!-- Products -->
        <div>
          <h3 class="text-lg font-bold mb-4">Ürünler</h3>
          <ul class="space-y-2">
            <li v-for="link in productLinks" :key="link.href">
              <router-link
                :to="link.href"
                class="text-gray-300 hover:text-accent transition-colors text-sm"
              >
                {{ link.label }}
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Services -->
        <div>
          <h3 class="text-lg font-bold mb-4">Hizmetler</h3>
          <ul class="space-y-2">
            <li v-for="link in serviceLinks" :key="link.href">
              <router-link
                :to="link.href"
                class="text-gray-300 hover:text-accent transition-colors text-sm"
              >
                {{ link.label }}
              </router-link>
            </li>
          </ul>
        </div>

        <!-- Contact -->
        <div>
          <h3 class="text-lg font-bold mb-4">İletişim</h3>
          <ul class="space-y-3 text-sm text-gray-300">
            <li class="flex items-start gap-3">
              <Phone :size="18" class="text-accent mt-0.5 flex-shrink-0" />
              <div>
                <p>Tel: 0 262 642 20 22</p>
                <p>Cep: 0501 642 20 22</p>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <Mail :size="18" class="text-accent mt-0.5 flex-shrink-0" />
              <div class="flex flex-col gap-1">
                <a href="mailto:info@aktemmakine.com" class="hover:text-accent transition-colors">info@aktemmakine.com</a>
                <a href="mailto:satis@aktemmakine.com" class="hover:text-accent transition-colors">satis@aktemmakine.com</a>
                <a href="mailto:servis@aktemmakine.com" class="hover:text-accent transition-colors">servis@aktemmakine.com</a>
              </div>
            </li>
            <li class="flex items-start gap-3">
              <MapPin :size="18" class="text-accent mt-0.5 flex-shrink-0" />
              <span>Gebze, Kocaeli, Türkiye</span>
            </li>
            <li class="flex items-start gap-3">
              <Clock :size="18" class="text-accent mt-0.5 flex-shrink-0" />
              <span>Pazartesi - Cumartesi: 08:30 - 18:00<br />Pazar: Kapalı</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Bottom -->
      <div class="mt-12 pt-8 border-t border-white/10">
        <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <div class="text-center md:text-left">
            <p>© {{ new Date().getFullYear() }} Aktem Makine. Tüm hakları saklıdır.</p>
            <p class="text-xs mt-1 text-gray-500">Designed & Developed by <span class="text-gray-400">Serhat ESEN</span></p>
          </div>
          <div class="flex gap-6">
            <router-link to="/iletisim" class="hover:text-accent transition-colors">
              İletişim
            </router-link>
            <router-link to="/teklif-al" class="hover:text-accent transition-colors">
              Teklif Al
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Phone, Mail, MapPin, Clock } from 'lucide-vue-next'

const productLinks = [
  { href: '/urun', label: 'Tüm Ürünler' },
  { href: '/marka/nilfisk-viper', label: 'Nilfisk Viper' },
  { href: '/marka/nilfisk', label: 'Nilfisk' },
  { href: '/marka/karcher', label: 'Karcher' },
  { href: '/marka/rottest', label: 'Rottest' },
  { href: '/marka/orka', label: 'Orka' },
]

const serviceLinks = [
  { href: '/temizlik-makinesi-kiralama', label: 'Kiralama' },
  { href: '/servis', label: 'Teknik Servis' },
  { href: '/sektorler', label: 'Sektörler' },
  { href: '/teklif-al', label: 'Teklif Al' },
  { href: '/blog', label: 'Blog' },
]
</script>