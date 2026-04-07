import './assets/main.css'

import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { settings } from '@/settings'
import App from './App.vue'
import router from './router';

const app = createApp(App)

//app.use(createPinia())
const pinia = createPinia();
pinia.use(({ store }) => {
  store.$settings = {...settings};
});
app.use(pinia);

app.use(router);

app.provide('options', {...settings})
app.mount('#app')
