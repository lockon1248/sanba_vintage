<script setup lang="ts">
import { computed, nextTick, shallowRef, useTemplateRef } from 'vue'
import { categories, formatPrice, productDetails, productName, productPhotos, type Product } from '../data/catalog'
import { language, t } from '../i18n'

const props = defineProps<{ product: Product, cartQuantity: number, backLabel: string }>()
const emit = defineEmits<{ back: [], add: [quantity: number] }>()

const details = computed(() => productDetails(props.product, language.value))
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
      <span class="sc-detail-category">{{ t(categories[product.category]) }}</span>
    </div>
    <div class="sc-detail">
      <div class="sc-gallery">
        <figure class="sc-detail-photo">
          <img :src="currentPhoto.image" :alt="productName(product, language) + ' ' + t(currentPhoto.label)" width="768" height="512">
          <figcaption>{{ t('aiPhoto') }}</figcaption>
        </figure>
        <div v-if="photos.length > 1" class="sc-thumbnails" role="group" :aria-label="t('productPhotos')">
          <button v-for="(photo, index) in photos" :key="photo.label" class="cursor-interaction" type="button"
            :aria-label="t(photo.label)" :aria-pressed="index === photoIndex" @click="photoIndex = index">
            <img :src="photo.image" alt="" width="768" height="512">
          </button>
        </div>
      </div>
      <div class="sc-description">
        <h1 id="sc-detail-title">{{ productName(product, language) }}</h1>
        <p class="sc-detail-price">{{ formatPrice(product.price) }}</p>
        <div class="sc-buy">
          <div class="sc-buy-quantity">
            <span id="sc-buy-quantity-label">{{ t('quantity') }}</span>
            <div class="sc-quantity" role="group" aria-labelledby="sc-buy-quantity-label">
              <button class="cursor-interaction" type="button" :aria-label="t('decreaseQuantity')"
                :disabled="selectedQuantity <= 1" @click="decreaseQuantity">−</button>
              <output :aria-label="t('selectedQuantity')">{{ selectedQuantity }}</output>
              <button ref="increaseButton" class="cursor-interaction" type="button" :aria-label="t('increaseQuantity')"
                @click="selectedQuantity += 1">+</button>
            </div>
          </div>
          <button class="sc-add cursor-interaction" type="button" @click="addProduct">{{ t('addToCart') }}</button>
          <p class="sc-buy-status" role="status">{{ added ? t('addedToCart', { count: cartQuantity }) : '' }}</p>
        </div>
        <section v-if="details.description || details.specs.length" class="sc-specification" aria-labelledby="sc-spec-title">
          <h2 id="sc-spec-title">{{ t('productSpecs') }}</h2>
          <p v-if="details.description" class="sc-product-description">{{ details.description }}</p>
          <dl v-if="details.specs.length">
            <div v-for="[label, value] in details.specs" :key="label">
              <dt>{{ label }}</dt>
              <dd>{{ value }}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  </main>
</template>
