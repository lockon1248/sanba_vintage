import { createApp } from 'vue'
import App from './App.vue'
import { i18n, setupPageLanguage } from './i18n'
import './assets/store.css'

setupPageLanguage('storeTitle')
createApp(App).use(i18n).mount('#app')
