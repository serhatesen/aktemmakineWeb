//Design & Development: Serhat Esen - serhatesen.com

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { createHead } from '@unhead/vue'
import router from './router'
import App from './App.vue'
import './assets/main.css'
import 'animate.css'

const app = createApp(App)
const pinia = createPinia()
const head = createHead()

app.use(pinia)
app.use(router)
app.use(head)
app.mount('#app')