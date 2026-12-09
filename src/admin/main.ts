import { createApp } from 'vue'
import { i18n, setupPageLanguage } from '../i18n'
import AdminApp from './AdminApp.vue'
import './admin.css'

setupPageLanguage('adminTitle')
createApp(AdminApp).use(i18n).mount('#app')
