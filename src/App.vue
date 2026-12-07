<script setup lang="ts">
import { ShoppingBag } from 'lucide-vue-next'
import { nextTick, shallowRef, useTemplateRef } from 'vue'
import logo from './assets/logo.png'
import { useShop } from './composables/useShop'
import type { Product } from './data/catalog'
import CartView from './views/CartView.vue'
import CatalogView from './views/CatalogView.vue'
import HistoryView from './views/HistoryView.vue'
import ProductDetailView from './views/ProductDetailView.vue'
import StoreInfoView from './views/StoreInfoView.vue'
import StoresView from './views/StoresView.vue'

const sections = [
  { id: 'catalog', label: '商品列表' },
  { id: 'history', label: '瀏覽記錄' },
  { id: 'stores', label: '門市' },
  { id: 'info', label: '商店資訊' },
] as const

type Page = (typeof sections)[number]['id'] | 'detail' | 'cart'

const { quantities, recentlyViewed, cart, cartCount, subtotal, recordView, setQuantity } = useShop()
const page = shallowRef<Page>('catalog')
const currentProduct = shallowRef<Product | null>(null)
const detailSource = shallowRef<'catalog' | 'history'>('catalog')
const shop = useTemplateRef<HTMLElement>('shop')
const cartButton = useTemplateRef<HTMLButtonElement>('cartButton')
let listOpener: HTMLButtonElement | undefined
let cartSource: Exclude<Page, 'cart'> = 'catalog'

function navigate(next: Page) {
  if (next !== 'detail' && next !== 'cart') currentProduct.value = null
  page.value = next
  shop.value?.scrollIntoView({ block: 'start' })
}

async function openProduct(product: Product, opener: HTMLButtonElement) {
  detailSource.value = page.value === 'history' ? 'history' : 'catalog'
  listOpener = opener
  currentProduct.value = product
  recordView(product)
  navigate('detail')
  await nextTick()
  shop.value?.querySelector<HTMLButtonElement>('.sc-product-page .sc-back')?.focus({ preventScroll: true })
}

async function returnFromDetail() {
  page.value = detailSource.value
  currentProduct.value = null
  await nextTick()
  listOpener?.focus({ preventScroll: true })
  listOpener?.scrollIntoView({ block: 'nearest' })
}

async function openCart() {
  if (page.value === 'cart') return
  cartSource = page.value
  navigate('cart')
  await nextTick()
  shop.value?.querySelector<HTMLButtonElement>('.sc-cart-page .sc-back')?.focus({ preventScroll: true })
}

function returnFromCart() {
  navigate(cartSource)
  cartButton.value?.focus({ preventScroll: true })
}

function addCurrentProduct() {
  const product = currentProduct.value
  if (product) setQuantity(product.id, (quantities.value[product.id] ?? 0) + 1)
}
</script>

<template>
  <div id="sanba-catalog-direction" ref="shop" lang="zh-Hant">
    <header class="sc-header">
      <div class="sc-header-inner">
        <img class="sc-brand" :src="logo" width="290" height="285" alt="三八花兒">
        <span class="sc-header-label">古著 × 手作</span>
        <nav class="sc-header-nav" aria-label="商城導覽">
          <button v-for="section in sections" :key="section.id" type="button" class="cursor-interaction"
            :aria-current="page === section.id ? 'page' : undefined" @click="navigate(section.id)">
            {{ section.label }}
          </button>
        </nav>
        <button ref="cartButton" class="sc-cart-trigger cursor-interaction" type="button" @click="openCart">
          <ShoppingBag aria-hidden="true" />
          <span>購物車</span>
          <span class="sc-cart-count">{{ cartCount }}</span>
        </button>
      </div>
    </header>

    <CatalogView v-show="page === 'catalog'" :recently-viewed="recentlyViewed" @open="openProduct" />
    <HistoryView v-show="page === 'history'" :products="recentlyViewed" @open="openProduct" />
    <StoresView v-if="page === 'stores'" />
    <StoreInfoView v-if="page === 'info'" />
    <ProductDetailView v-if="currentProduct" v-show="page === 'detail'" :key="currentProduct.id"
      :product="currentProduct" :quantity="quantities[currentProduct.id] ?? 0" :from-history="detailSource === 'history'"
      @back="returnFromDetail" @add="addCurrentProduct" />
    <CartView v-if="page === 'cart'" :items="cart" :subtotal="subtotal"
      @back="returnFromCart" @quantity="setQuantity" />
  </div>
</template>
