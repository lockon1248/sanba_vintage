<script setup lang="ts">
import { formatPrice, type Product } from '../data/catalog'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ open: [product: Product, opener: HTMLButtonElement] }>()

function open(event: MouseEvent) {
  if (event.currentTarget instanceof HTMLButtonElement) {
    emit('open', props.product, event.currentTarget)
  }
}
</script>

<template>
  <article class="sc-card">
    <h3>
      <button type="button" class="sc-product cursor-interaction" @click="open">
        <span class="sc-image"><img :src="product.image" alt="" width="768" height="512"></span>
        <span class="sc-name">{{ product.name }}</span>
        <span class="sc-price">{{ formatPrice(product.price) }}</span>
        <span class="sc-arrow" aria-hidden="true">↗</span>
      </button>
    </h3>
  </article>
</template>
