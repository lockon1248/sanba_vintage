<script setup lang="ts">
import { ShoppingBag } from 'lucide-vue-next'
import { nextTick, shallowRef, useTemplateRef } from 'vue'
import logo from './assets/logo.png'
import LanguageSwitch from './components/LanguageSwitch.vue'
import { useShop } from './composables/useShop'
import type { Product } from './data/catalog'
import { t, type MessageKey } from './i18n'
import CartView from './views/CartView.vue'
import CatalogView from './views/CatalogView.vue'
import CheckoutView from './views/CheckoutView.vue'
import HistoryView from './views/HistoryView.vue'
import HomeView from './views/HomeView.vue'
import ProductDetailView from './views/ProductDetailView.vue'
import StoreInfoView from './views/StoreInfoView.vue'
import StoresView from './views/StoresView.vue'

const sections = [
  { id: 'home', label: 'home' },
  { id: 'catalog', label: 'catalog' },
  { id: 'history', label: 'history' },
  { id: 'stores', label: 'stores' },
  { id: 'info', label: 'storeInfo' },
] as const

type Page = (typeof sections)[number]['id'] | 'detail' | 'cart' | 'checkout'
type DetailSource = 'home' | 'catalog' | 'history'

const detailBackLabels: Record<DetailSource, MessageKey> = {
  home: 'backHome',
  catalog: 'backCatalog',
  history: 'backHistory',
}

const { quantities, recentlyViewed, cart, cartCount, subtotal, recordView, setQuantity } = useShop()
const page = shallowRef<Page>('home')
const currentProduct = shallowRef<Product | null>(null)
const detailSource = shallowRef<DetailSource>('catalog')
const shop = useTemplateRef<HTMLElement>('shop')
const cartButton = useTemplateRef<HTMLButtonElement>('cartButton')
let listOpener: HTMLButtonElement | undefined
let cartSource: Exclude<Page, 'cart' | 'checkout'> = 'home'

function navigate(next: Page) {
  if (next !== 'detail' && next !== 'cart' && next !== 'checkout') currentProduct.value = null
  page.value = next
  shop.value?.scrollIntoView({ block: 'start' })
}

async function openProduct(product: Product, opener: HTMLButtonElement) {
  const source = page.value
  if (source !== 'home' && source !== 'catalog' && source !== 'history') return

  detailSource.value = source
  listOpener = opener
  currentProduct.value = product
  recordView(product)
  navigate('detail')
  await nextTick()
  shop.value?.querySelector<HTMLButtonElement>('.sc-product-page .sc-back')?.focus({ preventScroll: true })
}

async function openHome() {
  navigate('home')
  await nextTick()
  shop.value?.querySelector<HTMLElement>('#sc-home-title')?.focus({ preventScroll: true })
}

async function openCatalog() {
  navigate('catalog')
  await nextTick()
  shop.value?.querySelector<HTMLElement>('#sc-catalog-title')?.focus({ preventScroll: true })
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
  if (page.value !== 'checkout') cartSource = page.value
  navigate('cart')
  await nextTick()
  shop.value?.querySelector<HTMLButtonElement>('.sc-cart-page .sc-back')?.focus({ preventScroll: true })
}

async function openCheckout() {
  if (!cart.value.length) return
  navigate('checkout')
  await nextTick()
  shop.value?.querySelector<HTMLButtonElement>('.sc-checkout-page .sc-back')?.focus({ preventScroll: true })
}

function returnFromCart() {
  navigate(cartSource)
  cartButton.value?.focus({ preventScroll: true })
}

function addCurrentProduct(quantity: number) {
  const product = currentProduct.value
  if (product) setQuantity(product.id, (quantities.value[product.id] ?? 0) + quantity)
}
</script>

<template>
  <div id="sanba-catalog-direction" ref="shop">
    <header class="sc-header">
      <div class="sc-header-inner">
        <button class="sc-brand-home cursor-interaction" type="button" :aria-label="t('brandHome')" @click="openHome">
          <img class="sc-brand" :src="logo" width="290" height="285" alt="">
        </button>
        <span class="sc-header-label">{{ t('vintageHandmade') }}</span>
        <nav class="sc-header-nav" :aria-label="t('storeNav')">
          <button v-for="section in sections" :key="section.id" type="button" class="cursor-interaction"
            :aria-current="page === section.id ? 'page' : undefined" @click="navigate(section.id)">
            {{ t(section.label) }}
          </button>
        </nav>
        <button ref="cartButton" class="sc-cart-trigger cursor-interaction" type="button" @click="openCart">
          <ShoppingBag aria-hidden="true" />
          <span>{{ t('cart') }}</span>
          <span class="sc-cart-count">{{ cartCount }}</span>
        </button>
        <LanguageSwitch />
      </div>
    </header>

    <HomeView v-show="page === 'home'" @catalog="openCatalog" @open="openProduct" />
    <CatalogView v-show="page === 'catalog'" :recently-viewed="recentlyViewed" @home="openHome" @open="openProduct" />
    <HistoryView v-show="page === 'history'" :products="recentlyViewed" @open="openProduct" />
    <StoresView v-if="page === 'stores'" />
    <StoreInfoView v-if="page === 'info'" />
    <ProductDetailView v-if="currentProduct" v-show="page === 'detail'" :key="currentProduct.id"
      :product="currentProduct" :cart-quantity="quantities[currentProduct.id] ?? 0" :back-label="t(detailBackLabels[detailSource])"
      @back="returnFromDetail" @add="addCurrentProduct" />
    <CartView v-if="page === 'cart'" :items="cart" :subtotal="subtotal"
      @back="returnFromCart" @quantity="setQuantity" @checkout="openCheckout" />
    <CheckoutView v-if="page === 'checkout'" :items="cart" :subtotal="subtotal" @back="openCart" />
  </div>
</template>
