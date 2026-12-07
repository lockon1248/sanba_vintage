<script setup lang="ts">
import { nextTick, useTemplateRef } from 'vue'
import { formatPrice, type Product } from '../data/catalog'

defineProps<{ items: { product: Product, quantity: number }[], subtotal: number }>()
const emit = defineEmits<{ back: [], checkout: [], quantity: [id: string, quantity: number] }>()
const backButton = useTemplateRef<HTMLButtonElement>('backButton')

async function adjustQuantity(id: string, quantity: number, event: MouseEvent) {
  const control = event.currentTarget
  emit('quantity', id, quantity)
  if (quantity === 1 && control instanceof HTMLButtonElement) {
    const increase = control.parentElement?.querySelector<HTMLButtonElement>('[data-increase]')
    await nextTick()
    increase?.focus()
  }
}

async function removeProduct(id: string) {
  emit('quantity', id, 0)
  await nextTick()
  backButton.value?.focus({ preventScroll: true })
}
</script>

<template>
  <main class="sc-cart-page" aria-labelledby="sc-cart-title">
    <button ref="backButton" class="sc-back cursor-interaction" type="button" @click="emit('back')">
      <span aria-hidden="true">←</span> 繼續購物
    </button>
    <h1 id="sc-cart-title">購物車</h1>
    <p v-if="!items.length" class="sc-empty-cart">購物車目前沒有商品</p>
    <div v-else class="sc-cart-content">
      <ul class="sc-cart-items" aria-label="購物車商品">
        <li v-for="{ product, quantity } in items" :key="product.id" class="sc-cart-row">
          <img :src="product.image" alt="" width="768" height="512">
          <div class="sc-cart-product">
            <strong>{{ product.name }}</strong>
            <span data-item-unit-price>{{ formatPrice(product.price) }}</span>
          </div>
          <div class="sc-cart-controls">
            <div class="sc-quantity">
              <button class="cursor-interaction" type="button" :aria-label="'減少 ' + product.name + ' 數量'"
                :disabled="quantity <= 1" @click="adjustQuantity(product.id, quantity - 1, $event)">−</button>
              <output :aria-label="product.name + '數量'">{{ quantity }}</output>
              <button class="cursor-interaction" type="button" data-increase :aria-label="'增加 ' + product.name + ' 數量'"
                @click="emit('quantity', product.id, quantity + 1)">+</button>
            </div>
            <button class="sc-cart-remove cursor-interaction" type="button" :aria-label="'移除 ' + product.name"
              @click="removeProduct(product.id)">移除</button>
          </div>
        </li>
      </ul>
      <section class="sc-cart-summary" aria-label="購物車小計">
        <span>商品小計</span>
        <strong aria-live="polite">{{ formatPrice(subtotal) }}</strong>
        <button class="sc-add sc-cart-checkout cursor-interaction" type="button" @click="emit('checkout')">
          前往結帳
        </button>
      </section>
    </div>
  </main>
</template>
