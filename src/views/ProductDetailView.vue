<script setup lang="ts">
import { computed, shallowRef } from 'vue'
import { categories, formatPrice, productPhotos, type Product } from '../data/catalog'

const props = defineProps<{ product: Product, quantity: number, fromHistory: boolean }>()
const emit = defineEmits<{ back: [], add: [] }>()

const photos = computed(() => productPhotos(props.product))
const photoIndex = shallowRef(0)
const currentPhoto = computed(() => photos.value[photoIndex.value] ?? photos.value[0]!)
const added = shallowRef(false)

function addProduct() {
  emit('add')
  added.value = true
}
</script>

<template>
  <main class="sc-product-page" aria-labelledby="sc-detail-title">
    <div class="sc-product-nav">
      <button class="sc-back cursor-interaction" type="button" @click="emit('back')">
        <span aria-hidden="true">←</span> {{ fromHistory ? '返回瀏覽記錄' : '返回商品列表' }}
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
          <button class="sc-add cursor-interaction" type="button" @click="addProduct">加入購物車</button>
          <p class="sc-buy-status" role="status">{{ added ? '已加入購物車 · ' + quantity + ' 件' : '' }}</p>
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
