<script setup lang="ts">
import featuredPhoto from '../assets/featured1.webp'
import ProductCard from '../components/ProductCard.vue'
import { catalog, categories, type Product } from '../data/catalog'
import { t } from '../i18n'

const emit = defineEmits<{
  catalog: []
  open: [product: Product, opener: HTMLButtonElement]
}>()
</script>

<template>
  <main class="sc-home" aria-labelledby="sc-home-title">
    <section class="sc-home-hero" aria-labelledby="sc-home-title">
      <div class="sc-home-intro">
        <h1 id="sc-home-title" tabindex="-1">{{ t('brand') }}</h1>
        <p>{{ t('brandIntro') }}</p>
        <button class="sc-add cursor-interaction" type="button" @click="emit('catalog')">{{ t('catalog') }}</button>
      </div>
      <figure class="sc-home-photo">
        <img :src="featuredPhoto" :alt="t('outfitAlt')" width="768" height="512">
        <figcaption>{{ t('aiPhoto') }}</figcaption>
      </figure>
    </section>

    <section class="sc-home-products" aria-labelledby="sc-home-products-title">
      <h2 id="sc-home-products-title">{{ t(categories.all) }}</h2>
      <div class="sc-grid">
        <ProductCard v-for="product in catalog" :key="product.id" :product="product"
          @open="(item, opener) => emit('open', item, opener)" />
      </div>
      <p class="sc-caption">{{ t('aiPhotos') }}</p>
    </section>
  </main>
</template>

<style scoped>
.sc-home {
  width: min(100%, 1340px);
  margin-inline: auto;
  padding: clamp(18px, 3.6vw, 40px) clamp(14px, 4.4vw, 46px) 34px;
}
.sc-home-hero {
  display: grid;
  grid-template-columns: minmax(0, .85fr) minmax(0, 1.15fr);
  overflow: hidden;
  border: 1px solid var(--sc-line);
  border-radius: 16px;
  background: var(--sc-blush);
}
.sc-home-intro {
  display: grid;
  align-content: center;
  justify-items: start;
  gap: 12px;
  padding: clamp(22px, 5vw, 70px);
}
.sc-home-intro h1 { font-size: clamp(36px, 5vw, 66px); line-height: 1.18; letter-spacing: .05em; }
.sc-home-intro p { font-size: clamp(14px, 1.7vw, 17px); }
.sc-home-intro button { margin-block-start: 5px; }
.sc-home-photo { position: relative; }
.sc-home-photo img {
  display: block;
  width: 100%;
  height: 100%;
  aspect-ratio: 3 / 2;
  object-fit: cover;
  object-position: 66% center;
}
.sc-home-products { display: grid; gap: 12px; margin-block-start: clamp(23px, 4vw, 38px); }
.sc-home-products h2 { font: 650 clamp(23px, 3.4vw, 32px)/1.3 var(--sc-serif); }
@media (max-width: 640px) {
  .sc-home-hero { grid-template-columns: 1fr; }
  .sc-home-photo img { height: auto; }
}
</style>
