import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { settings } from '@/settings'
import App from './App.vue'
import router from './router' 

function initApp(params) {
  const options = {
    ...settings,
    ...params,
  }
  const container = options.container || '#app'

  const app = createApp(App)
  //app.use(createPinia())
  const pinia = createPinia()
  pinia.use(({ store }) => {
    store.$settings = options
  })
  app.use(pinia)
  app.use(router)
  app.provide('options', options)
  app.mount(container)
}

// Делаем доступно глобально
if (typeof window !== 'undefined') {
  window.VideoHostingApp = {
    init: initApp,
  }
}

// Экспортируем для модульных систем
export { initApp }
