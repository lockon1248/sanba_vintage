<script setup lang="ts">
import { Package, Plus } from 'lucide-vue-next'
import { shallowRef } from 'vue'
import logo from '../assets/logo.png'
import LanguageSwitch from '../components/LanguageSwitch.vue'
import type { Product } from '../data/catalog'
import { t } from '../i18n'
import ProductForm from './ProductForm.vue'
import ProductList from './ProductList.vue'
import StockHistory from './StockHistory.vue'

const formProduct = shallowRef<Product | null>()
const historyProduct = shallowRef<Product | null>(null)

function closeForm() {
  formProduct.value = undefined
}
</script>

<template>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="admin-brand">
        <img :src="logo" alt="" width="42" height="42">
        <div>
          <strong>{{ t('brand') }}</strong>
          <span>{{ t('admin') }}</span>
        </div>
      </div>
      <nav class="admin-nav" :aria-label="t('adminNav')">
        <a href="./" aria-current="page">
          <Package :size="19" aria-hidden="true" />
          {{ t('productManagement') }}
        </a>
      </nav>
    </aside>

    <main class="admin-main">
      <header class="admin-heading">
        <h1>{{ t('productManagement') }}</h1>
        <div class="admin-heading-actions">
          <LanguageSwitch />
          <button class="admin-button admin-button-primary" type="button" @click="formProduct = null">
            <Plus :size="18" aria-hidden="true" />
            {{ t('addProduct') }}
          </button>
        </div>
      </header>
      <ProductList @edit="formProduct = $event" @show-history="historyProduct = $event" />
    </main>

    <ProductForm v-if="formProduct !== undefined" :product="formProduct" @close="closeForm" />
    <StockHistory v-if="historyProduct" :product="historyProduct" @close="historyProduct = null" />
  </div>
</template>

<style scoped>
.admin-layout {
  display: grid;
  grid-template-columns: 224px minmax(0, 1fr);
  min-height: 100vh;
}
.admin-sidebar {
  position: sticky;
  top: 0;
  height: 100dvh;
  background: var(--admin-surface);
  border-inline-end: 1px solid var(--admin-line);
}
.admin-brand {
  min-height: 79px;
  display: flex;
  align-items: center;
  gap: 12px;
  padding-inline: 21px;
  border-block-end: 1px solid var(--admin-line);
}
.admin-brand img { object-fit: cover; border-radius: 50%; }
.admin-brand strong { display: block; font-size: 17px; letter-spacing: .06em; }
.admin-brand span { display: block; color: var(--admin-muted); font-size: 12px; }
.admin-nav { padding: 21px 14px; }
.admin-nav a {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 13px;
  border-radius: 8px;
  background: var(--admin-accent-soft);
  color: var(--admin-accent);
  font-weight: 650;
  text-decoration: none;
}
.admin-main {
  width: min(100%, 1344px);
  margin-inline: auto;
  padding: 36px clamp(20px, 4vw, 54px) 44px;
}
.admin-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  margin-block-end: 23px;
}
.admin-heading-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; }
.admin-heading h1 { margin: 0; font-size: clamp(24px, 3vw, 30px); letter-spacing: .02em; }
@media (max-width: 720px) {
  .admin-layout { display: block; }
  .admin-sidebar {
    position: static;
    height: auto;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    border-inline-end: 0;
    border-block-end: 1px solid var(--admin-line);
  }
  .admin-brand { min-height: 64px; padding-inline: 16px; border: 0; }
  .admin-nav { padding: 12px; }
  .admin-main { padding: 23px 16px 32px; }
}
</style>
