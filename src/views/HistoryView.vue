<script setup lang="ts">
import ProductCard from '../components/ProductCard.vue'
import type { Product } from '../data/catalog'
import { t } from '../i18n'

defineProps<{ products: Product[] }>()
const emit = defineEmits<{ open: [product: Product, opener: HTMLButtonElement] }>()
</script>

<template>
  <main class="sc-info-page sc-history-page" aria-labelledby="sc-history-title">
    <h1 id="sc-history-title">{{ t('history') }}</h1>
    <p v-if="!products.length" data-history-empty>{{ t('emptyHistory') }}</p>
    <div v-else class="sc-recent-grid">
      <ProductCard v-for="product in products" :key="product.id" :product="product"
        @open="(item, opener) => emit('open', item, opener)" />
    </div>
  </main>
</template>
