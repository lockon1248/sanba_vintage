<script setup lang="ts">
import { computed, nextTick, shallowRef, useTemplateRef } from 'vue'
import { categories, formatPrice, productPhotos, type Product } from '../data/catalog'

const props = defineProps<{ product: Product, cartQuantity: number, backLabel: string }>()
const emit = defineEmits<{ back: [], add: [quantity: number] }>()

const photos = computed(() => productPhotos(props.product))
const photoIndex = shallowRef(0)
const currentPhoto = computed(() => photos.value[photoIndex.value] ?? photos.value[0]!)
const added = shallowRef(false)
const selectedQuantity = shallowRef(1)
const increaseButton = useTemplateRef<HTMLButtonElement>('increaseButton')

async function decreaseQuantity() {
  if (selectedQuantity.value <= 1) return

  selectedQuantity.value -= 1
  if (selectedQuantity.value === 1) {
    await nextTick()
    increaseButton.value?.focus()
  }
}

function addProduct() {
  emit('add', selectedQuantity.value)
  added.value = true
}
</script>

<template>
  <main class="sc-product-page" aria-labelledby="sc-detail-title">
    <div class="sc-product-nav">
      <button class="sc-back cursor-interaction" type="button" @click="emit('back')">
        <span aria-hidden="true">←</span> {{ backLabel }}
      </button>
      <span class="sc-detail-category">{{ categories[product.category] }}</span>
    </div>
    <div class="sc-detail">
      <div class="sc-gallery">
        <figure class="sc-detail-photo">
          <img :src="currentPhoto.image" :alt="product.name + ' ' + currentPhoto.name" width="768" height="512">
          <figcaption>AI 生成示意照</figcaption>
        </figure>
        <div v-if="photos.length > 1" class="sc-thumbnails" role="group" aria-label="商品照片">
          <button v-for="(photo, index) in photos" :key="photo.name" class="cursor-interaction" type="button"
            :aria-label="photo.name" :aria-pressed="index === photoIndex" @click="photoIndex = index">
            <img :src="photo.image" alt="" width="768" height="512">
          </button>
        </div>
      </div>
      <div class="sc-description">
        <h1 id="sc-detail-title">{{ product.name }}</h1>
        <p class="sc-detail-price">{{ formatPrice(product.price) }}</p>
        <div class="sc-buy">
          <div class="sc-buy-quantity">
            <span id="sc-buy-quantity-label">數量</span>
            <div class="sc-quantity" role="group" aria-labelledby="sc-buy-quantity-label">
              <button class="cursor-interaction" type="button" aria-label="減少數量"
                :disabled="selectedQuantity <= 1" @click="decreaseQuantity">−</button>
              <output aria-label="選購數量">{{ selectedQuantity }}</output>
              <button ref="increaseButton" class="cursor-interaction" type="button" aria-label="增加數量"
                @click="selectedQuantity += 1">+</button>
            </div>
          </div>
          <button class="sc-add cursor-interaction" type="button" @click="addProduct">加入購物車</button>
          <p class="sc-buy-status" role="status">{{ added ? '已加入購物車 · ' + cartQuantity + ' 件' : '' }}</p>
        </div>
        <section class="sc-specification" aria-labelledby="sc-spec-title">
          <h2 id="sc-spec-title">商品特色</h2>
          <dl>
            <div v-for="[label, value] in product.specs" :key="label">
              <dt>{{ label }}</dt>
              <dd>{{ value }}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  </main>
</template>
