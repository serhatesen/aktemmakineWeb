
//Design & Development: Serhat Esen - serhatesen.com

import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomePage.vue'),
    meta: {
      title: 'Aktem Makine - Endüstriyel Temizlik Makineleri',
      description: 'Endüstriyel temizlik makineleri, zemin temizleme makinesi ve profesyonel temizlik ekipmanları'
    }
  },
  {
    path: '/urun',
    name: 'products',
    component: () => import('@/views/ProductsPage.vue'),
    meta: {
      title: 'Ürünler - Aktem Makine',
      description: 'Tüm endüstriyel temizlik makineleri'
    }
  },
  {
    path: '/urun/:slug',
    name: 'product-detail',
    component: () => import('@/views/ProductDetailPage.vue'),
    meta: {
      title: 'Ürün Detayı - Aktem Makine'
    }
  },
  {
    path: '/marka/:slug',
    name: 'brand',
    component: () => import('@/views/BrandPage.vue'),
    meta: {
      title: 'Marka - Aktem Makine'
    }
  },
  {
    path: '/arama',
    name: 'search',
    component: () => import('@/views/SearchPage.vue'),
    meta: {
      title: 'Arama - Aktem Makine'
    }
  },
  {
    path: '/aparat/padler',
    name: 'pads',
    component: () => import('@/views/PadsPage.vue'),
    meta: {
      title: 'Pedler - Aktem Makine'
    }
  },
  {
    path: '/aparat/kimyasallar',
    name: 'chemicals',
    component: () => import('@/views/ChemicalsPage.vue'),
    meta: {
      title: 'Kimyasallar - Aktem Makine'
    }
  },
  {
    path: '/aparat/aparatlar',
    name: 'accessories',
    component: () => import('@/views/AccessoriesPage.vue'),
    meta: {
      title: 'Aparatlar - Aktem Makine'
    }
  },
  {
    path: '/teklif-al',
    name: 'quote',
    component: () => import('@/views/QuotePage.vue'),
    meta: {
      title: 'Teklif Al - Aktem Makine'
    }
  },
  {
    path: '/iletisim',
    name: 'contact',
    component: () => import('@/views/ContactPage.vue'),
    meta: {
      title: 'İletişim - Aktem Makine'
    }
  },
  {
    path: '/servis',
    name: 'service',
    component: () => import('@/views/ServicePage.vue'),
    meta: {
      title: 'Teknik Servis - Aktem Makine'
    }
  },
  {
    path: '/sektorler',
    name: 'sectors',
    component: () => import('@/views/SectorsPage.vue'),
    meta: {
      title: 'Sektörler - Aktem Makine'
    }
  },
  {
    path: '/temizlik-makinesi-kiralama',
    name: 'rental',
    component: () => import('@/views/RentalPage.vue'),
    meta: {
      title: 'Temizlik Makinesi Kiralama - Aktem Makine'
    }
  },
  {
    path: '/blog',
    name: 'blog',
    component: () => import('@/views/BlogPage.vue'),
    meta: {
      title: 'Blog - Aktem Makine'
    }
  },
  {
    path: '/blog/:slug',
    name: 'blog-detail',
    component: () => import('@/views/BlogDetailPage.vue'),
    meta: {
      title: 'Blog - Aktem Makine'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})
//Design & Development: Serhat Esen - serhatesen.com
// Update document title and meta description
router.beforeEach((to, _from, next) => {
  document.title = to.meta.title as string || 'Aktem Makine'

  const description = to.meta.description as string
  if (description) {
    let metaDescription = document.querySelector('meta[name="description"]')
    if (!metaDescription) {
      metaDescription = document.createElement('meta')
      metaDescription.setAttribute('name', 'description')
      document.head.appendChild(metaDescription)
    }
    metaDescription.setAttribute('content', description)
  }

  next()
})

export default router