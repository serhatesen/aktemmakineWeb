<template>
  <header class="sticky top-0 z-50">
    <!-- Main Header Bar -->
    <div class="bg-secondary text-white shadow-lg">
      <div class="container-custom">
        <div class="flex items-center justify-between h-16 md:h-20">
          <!-- Logo -->
          <router-link to="/" class="flex items-center">
            <span class="text-xl md:text-2xl font-bold text-white">
              AKTEM<span class="text-accent">MAKİNE</span>
            </span>
          </router-link>

          <!-- Desktop Navigation -->
          <nav class="hidden lg:flex items-center space-x-1">
            <router-link
              to="/urun"
              class="px-3 py-2 text-sm hover:text-accent transition-colors duration-200 rounded-md hover:bg-white/5"
            >
              Ürünler
            </router-link>

            <!-- Markalar Dropdown -->
            <div
              class="relative"
              @mouseenter="openDropdown('brands')"
              @mouseleave="closeDropdown"
            >
              <button
                :class="['flex items-center gap-1 px-3 py-2 text-sm transition-colors duration-200 rounded-md hover:bg-white/5', activeDropdown === 'brands' ? 'text-accent' : 'text-white']"
              >
                Markalar
                <ChevronDown
                  :size="16"
                  :class="['transition-transform duration-200', activeDropdown === 'brands' ? 'rotate-180' : '']"
                />
              </button>

              <!-- Dropdown Panel - Markalar -->
              <transition
                enter-active-class="transition ease-out duration-200"
                enter-from-class="opacity-0 translate-y-1"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition ease-in duration-150"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-1"
              >
                <div
                  v-if="activeDropdown === 'brands'"
                  class="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-auto bg-white border border-gray-200 rounded-b-lg shadow-xl z-50"
                >
                  <div class="flex gap-2 p-4">
                    <router-link
                      v-for="brand in brands"
                      :key="brand.href"
                      :to="brand.href"
                      class="flex flex-col items-center p-3 rounded-lg hover:bg-gray-100 transition-all duration-200 group min-w-[80px]"
                      @click="activeDropdown = null"
                    >
                      <div class="w-16 h-10 flex items-center justify-center mb-2">
                        <img
                          :src="brand.logo"
                          :alt="brand.label"
                          class="max-w-full max-h-full object-contain"
                          @error="handleLogoError"
                        />
                      </div>
                      <span class="text-gray-900 text-sm font-medium group-hover:text-primary transition-colors">
                        {{ brand.label }}
                      </span>
                    </router-link>
                  </div>
                </div>
              </transition>
            </div>

            <!-- Temizlik Aparatları Dropdown -->
            <div
              class="relative"
              @mouseenter="openDropdown('devices')"
              @mouseleave="closeDropdown"
            >
              <button
                :class="['flex items-center gap-1 px-3 py-2 text-sm transition-colors duration-200 rounded-md hover:bg-white/5', activeDropdown === 'devices' ? 'text-accent' : 'text-white']"
              >
                Temizlik Aparatları
                <ChevronDown
                  :size="16"
                  :class="['transition-transform duration-200', activeDropdown === 'devices' ? 'rotate-180' : '']"
                />
              </button>

              <!-- Dropdown Panel - Temizlik Aparatları -->
              <transition
                enter-active-class="transition ease-out duration-200"
                enter-from-class="opacity-0 translate-y-1"
                enter-to-class="opacity-100 translate-y-0"
                leave-active-class="transition ease-in duration-150"
                leave-from-class="opacity-100 translate-y-0"
                leave-to-class="opacity-0 translate-y-1"
              >
                <div
                  v-if="activeDropdown === 'devices'"
                  class="absolute top-full left-1/2 -translate-x-1/2 mt-0 w-auto bg-white border border-gray-200 rounded-b-lg shadow-xl z-50"
                >
                  <div class="flex gap-2 p-4">
                    <router-link
                      v-for="device in devices"
                      :key="device.href"
                      :to="device.href"
                      class="flex flex-col items-center p-3 rounded-lg hover:bg-gray-100 transition-all duration-200 group min-w-[80px]"
                      @click="activeDropdown = null"
                    >
                      <div class="w-12 h-12 flex items-center justify-center mb-2">
                        <!-- Pad İkonu -->
                        <svg v-if="device.icon === 'pad'" class="w-10 h-10 text-gray-600 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
                          <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.2"/>
                          <circle cx="12" cy="12" r="7" fill="currentColor"/>
                          <circle cx="12" cy="12" r="3" fill="white"/>
                        </svg>
                        <!-- Aparat İkonu -->
                        <svg v-else-if="device.icon === 'aparat'" class="w-10 h-10 text-gray-600 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
                          <rect x="10" y="2" width="4" height="16" rx="1" fill="currentColor"/>
                          <path d="M8 18h8v2a2 2 0 01-2 2h-4a2 2 0 01-2-2v-2z" fill="currentColor" opacity="0.6"/>
                          <rect x="9" y="4" width="6" height="2" fill="white" opacity="0.5"/>
                        </svg>
                        <!-- Kimyasal İkonu -->
                        <svg v-else-if="device.icon === 'kimyasal'" class="w-10 h-10 text-gray-600 group-hover:text-primary transition-colors" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M9 2h6v3h1a2 2 0 012 2v13a2 2 0 01-2 2H8a2 2 0 01-2-2V7a2 2 0 012-2h1V2z" fill="currentColor" opacity="0.2"/>
                          <path d="M8 7h8v13H8V7z" fill="currentColor"/>
                          <rect x="9" y="2" width="6" height="3" rx="1" fill="currentColor"/>
                          <rect x="10" y="9" width="4" height="6" rx="1" fill="white" opacity="0.5"/>
                        </svg>
                      </div>
                      <span class="text-gray-900 text-sm font-medium group-hover:text-primary transition-colors">
                        {{ device.label }}
                      </span>
                    </router-link>
                  </div>
                </div>
              </transition>
            </div>

            <router-link
              to="/temizlik-makinesi-kiralama"
              class="px-3 py-2 text-sm hover:text-accent transition-colors duration-200 rounded-md hover:bg-white/5"
            >
              Kiralama
            </router-link>
            <router-link
              to="/servis"
              class="px-3 py-2 text-sm hover:text-accent transition-colors duration-200 rounded-md hover:bg-white/5"
            >
              Servis
            </router-link>
            <router-link
              to="/sektorler"
              class="px-3 py-2 text-sm hover:text-accent transition-colors duration-200 rounded-md hover:bg-white/5"
            >
              Sektörler
            </router-link>
            <router-link
              to="/blog"
              class="px-3 py-2 text-sm hover:text-accent transition-colors duration-200 rounded-md hover:bg-white/5"
            >
              Blog
            </router-link>
            <router-link
              to="/iletisim"
              class="px-3 py-2 text-sm hover:text-accent transition-colors duration-200 rounded-md hover:bg-white/5"
            >
              İletişim
            </router-link>
          </nav>

          <!-- Phone & CTA -->
          <div class="hidden md:flex items-center gap-4">
            <a
              href="tel:+905016422022"
              class="flex items-center gap-2 text-accent hover:text-white transition-colors"
            >
              <Phone :size="18" />
              <span class="text-sm font-medium whitespace-nowrap">0501 642 20 22</span>
            </a>
            <router-link
              to="/teklif-al"
              class="bg-primary hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap"
            >
              Teklif Al
            </router-link>
          </div>

          <!-- Mobile Menu Button -->
          <button
            class="lg:hidden p-2"
            @click="isMenuOpen = !isMenuOpen"
            aria-label="Menüyü aç/kapat"
          >
            <X v-if="isMenuOpen" :size="24" />
            <Menu v-else :size="24" />
          </button>
        </div>
      </div>
    </div>

    <!-- Search Bar - Below Header -->
    <div class="bg-gray-100 border-b border-gray-200">
      <div class="container-custom py-3">
        <div class="flex flex-wrap items-center gap-3">
          <!-- Search Input -->
          <div class="relative flex-1 min-w-64">
            <Search class="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" :size="18" />
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Ürün ara... (örn: zemin temizleme, vakum, süpürücü)"
              class="w-full border border-gray-300 rounded-lg pl-10 pr-4 py-2 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
              @keyup.enter="handleSearch"
            />
          </div>

          <!-- Brand Select -->
          <select
            v-model="searchBrand"
            class="border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary min-w-32"
          >
            <option value="">Tüm Markalar</option>
            <option v-for="brand in brands" :key="brand.href" :value="brand.slug">
              {{ brand.label }}
            </option>
          </select>

          <!-- Category Select -->
          <select
            v-model="searchCategory"
            class="border border-gray-300 rounded-lg px-4 py-2 text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-primary min-w-40"
          >
            <option value="">Tüm Kategoriler</option>
            <option value="zemin-temizleme">Zemin Temizleme</option>
            <option value="vakum">Vakum</option>
            <option value="supurucu">Süpürücü</option>
            <option value="yikama">Yıkama</option>
            <option value="hali-yikama">Halı Yıkama</option>
            <option value="cilalama">Cilalama</option>
            <option value="kompresor">Kompresör</option>
          </select>

          <!-- Product Type Toggle -->
          <div class="flex gap-1">
            <button
              @click="toggleProductType('ev')"
              :class="[
                'px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1',
                searchProductType === 'ev'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              ]"
            >
              <Home :size="14" />
              <span class="hidden sm:inline">Ev Tipi</span>
            </button>
            <button
              @click="toggleProductType('endustri')"
              :class="[
                'px-3 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1',
                searchProductType === 'endustri'
                  ? 'bg-primary text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-50 border border-gray-300'
              ]"
            >
              <Factory :size="14" />
              <span class="hidden sm:inline">Endüstri</span>
            </button>
          </div>

          <!-- Search Button -->
          <button
            @click="handleSearch"
            class="bg-primary hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            <Search :size="18" />
            <span>Ara</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Mobile Menu -->
    <div v-if="isMenuOpen" class="lg:hidden bg-secondary border-t border-white/10">
      <nav class="container-custom py-4 space-y-2">
        <!-- Mobile Search -->
        <div class="bg-white/10 rounded-lg p-3 mb-4">
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Ürün ara..."
            class="w-full bg-transparent border-none text-white placeholder-gray-400 focus:outline-none mb-2"
            @keyup.enter="handleSearch"
          />
          <div class="flex gap-2">
            <select
              v-model="searchBrand"
              class="flex-1 bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-sm"
            >
              <option value="">Marka</option>
              <option v-for="brand in brands" :key="brand.href" :value="brand.slug">
                {{ brand.label }}
              </option>
            </select>
            <select
              v-model="searchCategory"
              class="flex-1 bg-white/10 border border-white/20 rounded px-2 py-1 text-white text-sm"
            >
              <option value="">Kategori</option>
              <option value="zemin-temizleme">Zemin</option>
              <option value="vakum">Vakum</option>
              <option value="supurucu">Süpürücü</option>
              <option value="yikama">Yıkama</option>
              <option value="hali-yikama">Halı Yıkama</option>
              <option value="cilalama">Cilalama</option>
            </select>
          </div>
          <!-- Mobile Product Type Toggle -->
          <div class="flex gap-2 mt-2">
            <button
              @click="toggleProductType('ev')"
              :class="[
                'flex-1 px-3 py-2 rounded text-sm font-medium transition-all flex items-center justify-center gap-1',
                searchProductType === 'ev'
                  ? 'bg-accent text-white'
                  : 'bg-white/10 text-white border border-white/20'
              ]"
            >
              <Home :size="14" />
              Ev Tipi
            </button>
            <button
              @click="toggleProductType('endustri')"
              :class="[
                'flex-1 px-3 py-2 rounded text-sm font-medium transition-all flex items-center justify-center gap-1',
                searchProductType === 'endustri'
                  ? 'bg-accent text-white'
                  : 'bg-white/10 text-white border border-white/20'
              ]"
            >
              <Factory :size="14" />
              Endüstri
            </button>
          </div>
          <button
            @click="handleSearch"
            class="w-full mt-2 bg-accent hover:bg-teal-600 text-white py-2 rounded font-medium text-sm"
          >
            Ara
          </button>
        </div>

        <router-link
          to="/urun"
          class="block px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
          @click="isMenuOpen = false"
        >
          Ürünler
        </router-link>

        <!-- Mobile Markalar -->
        <div>
          <button
            @click="mobileDropdown = mobileDropdown === 'brands' ? null : 'brands'"
            class="flex items-center justify-between w-full px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
          >
            <span>Markalar</span>
            <ChevronDown
              :size="20"
              :class="['transition-transform duration-200', mobileDropdown === 'brands' ? 'rotate-180' : '']"
            />
          </button>
          <div v-if="mobileDropdown === 'brands'" class="mt-2 ml-4 space-y-1">
            <router-link
              v-for="brand in brands"
              :key="brand.href"
              :to="brand.href"
              class="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 transition-colors"
              @click="isMenuOpen = false; mobileDropdown = null"
            >
              <div class="w-8 h-8 flex items-center justify-center">
                <img :src="brand.logo" :alt="brand.label" class="max-w-full max-h-full object-contain" />
              </div>
              <span class="text-white">{{ brand.label }}</span>
            </router-link>
          </div>
        </div>

        <!-- Mobile Aparatlar -->
        <div>
          <button
            @click="mobileDropdown = mobileDropdown === 'devices' ? null : 'devices'"
            class="flex items-center justify-between w-full px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
          >
            <span>Temizlik Aparatları</span>
            <ChevronDown
              :size="20"
              :class="['transition-transform duration-200', mobileDropdown === 'devices' ? 'rotate-180' : '']"
            />
          </button>
          <div v-if="mobileDropdown === 'devices'" class="mt-2 ml-4 space-y-1">
            <router-link
              v-for="device in devices"
              :key="device.href"
              :to="device.href"
              class="flex items-center gap-3 px-4 py-2 rounded-lg hover:bg-white/5 transition-colors"
              @click="isMenuOpen = false; mobileDropdown = null"
            >
              <div class="w-6 h-6 flex items-center justify-center">
                <!-- Pad İkonu -->
                <svg v-if="device.icon === 'pad'" class="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="currentColor">
                  <circle cx="12" cy="12" r="10" fill="currentColor" opacity="0.2"/>
                  <circle cx="12" cy="12" r="7" fill="currentColor"/>
                  <circle cx="12" cy="12" r="3" fill="white"/>
                </svg>
                <!-- Aparat İkonu -->
                <svg v-else-if="device.icon === 'aparat'" class="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="10" y="2" width="4" height="16" rx="1" fill="currentColor"/>
                  <path d="M8 18h8v2a2 2 0 01-2 2h-4a2 2 0 01-2-2v-2z" fill="currentColor" opacity="0.6"/>
                  <rect x="9" y="4" width="6" height="2" fill="white" opacity="0.5"/>
                </svg>
                <!-- Kimyasal İkonu -->
                <svg v-else-if="device.icon === 'kimyasal'" class="w-6 h-6 text-accent" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 2h6v3h1a2 2 0 012 2v13a2 2 0 01-2 2H8a2 2 0 01-2-2V7a2 2 0 012-2h1V2z" fill="currentColor" opacity="0.2"/>
                  <path d="M8 7h8v13H8V7z" fill="currentColor"/>
                  <rect x="9" y="2" width="6" height="3" rx="1" fill="currentColor"/>
                  <rect x="10" y="9" width="4" height="6" rx="1" fill="white" opacity="0.5"/>
                </svg>
              </div>
              <span class="text-white">{{ device.label }}</span>
            </router-link>
          </div>
        </div>

        <router-link
          to="/temizlik-makinesi-kiralama"
          class="block px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
          @click="isMenuOpen = false"
        >
          Kiralama
        </router-link>
        <router-link
          to="/servis"
          class="block px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
          @click="isMenuOpen = false"
        >
          Servis
        </router-link>
        <router-link
          to="/sektorler"
          class="block px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
          @click="isMenuOpen = false"
        >
          Sektörler
        </router-link>
        <router-link
          to="/blog"
          class="block px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
          @click="isMenuOpen = false"
        >
          Blog
        </router-link>
        <router-link
          to="/iletisim"
          class="block px-4 py-3 hover:bg-white/5 rounded-lg transition-colors"
          @click="isMenuOpen = false"
        >
          İletişim
        </router-link>

        <div class="pt-4 border-t border-white/10 space-y-3">
          <a
            href="tel:+905016422022"
            class="flex items-center gap-2 px-4 py-3 text-accent"
          >
            <Phone :size="18" />
            <span>0501 642 20 22</span>
          </a>
          <router-link
            to="/teklif-al"
            class="block w-full bg-primary hover:bg-blue-600 text-white px-4 py-3 rounded-lg text-center font-semibold"
            @click="isMenuOpen = false"
          >
            Teklif Al
          </router-link>
        </div>
      </nav>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { Menu, X, Phone, ChevronDown, Search, Home, Factory } from 'lucide-vue-next'

const router = useRouter()

const isMenuOpen = ref(false)
const activeDropdown = ref<string | null>(null)
const mobileDropdown = ref<string | null>(null)

// Search state
const searchQuery = ref('')
const searchBrand = ref('')
const searchCategory = ref('')
const searchProductType = ref<'ev' | 'endustri' | ''>('')

const brands = [
  { href: '/marka/viper', label: 'Viper', slug: 'viper', logo: 'https://www.endustriyeltemizlikmakinalari.org/wp-content/uploads/viper-logo.png' },
  { href: '/marka/nilfisk', label: 'Nilfisk', slug: 'nilfisk', logo: 'https://www.nilfisk.com/media/w2kgqg0b/nilfisk_wordmark_cmyk_dark.png' },
  { href: '/marka/karcher', label: 'Karcher', slug: 'karcher', logo: 'https://s1.kaercher-media.com/versions/2026.3.0/static/img/kaercher_logo.svg' },
  { href: '/marka/rottest', label: 'Rottest', slug: 'rottest', logo: 'https://aktemmakine.com/wp-content/uploads/2022/01/rottest_logo-1.jpg' },
  { href: '/marka/smart', label: 'Smart', slug: 'smart', logo: 'https://smartmakine.com/wp-content/uploads/2025/04/logo_k.webp' },
]

const devices = [
  { href: '/aparat/padler', label: 'Padler', icon: 'pad' },
  { href: '/aparat/aparatlar', label: 'Aparatlar', icon: 'aparat' },
  { href: '/aparat/kimyasallar', label: 'Kimyasallar', icon: 'kimyasal' },
]

const openDropdown = (key: string) => {
  activeDropdown.value = key
}

const closeDropdown = () => {
  activeDropdown.value = null
}

const handleLogoError = (e: Event) => {
  const target = e.target as HTMLImageElement
  target.style.display = 'none'
}

const handleSearch = () => {
  const params = new URLSearchParams()
  if (searchQuery.value) params.set('q', searchQuery.value)
  if (searchBrand.value) params.set('marka', searchBrand.value)
  if (searchCategory.value) params.set('kategori', searchCategory.value)
  if (searchProductType.value) params.set('tip', searchProductType.value)

  const queryString = params.toString()
  router.push(`/arama${queryString ? '?' + queryString : ''}`)

  isMenuOpen.value = false
}

const toggleProductType = (type: 'ev' | 'endustri') => {
  if (searchProductType.value === type) {
    searchProductType.value = ''
  } else {
    searchProductType.value = type
  }
}
</script>