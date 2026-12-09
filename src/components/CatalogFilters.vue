<script setup lang="ts">
import { shallowRef } from 'vue'
import { productTerm, type ProductTerm } from '../data/catalog'
import { language, t } from '../i18n'

const props = defineProps<{
  selectedColors: string[]
  availableColors: ProductTerm[]
  originalPrice: string
}>()
const emit = defineEmits<{
  colors: [colors: string[]]
  price: [min: number, max: number]
}>()

const minInput = shallowRef<number | ''>('')
const maxInput = shallowRef<number | ''>('')

function toggleColor(color: string, event: Event) {
  const selected = event.target instanceof HTMLInputElement && event.target.checked
  emit('colors', selected
    ? [...props.selectedColors, color]
    : props.selectedColors.filter(value => value !== color))
}

function applyPrice() {
  emit('price', minInput.value === '' ? 0 : minInput.value, maxInput.value === '' ? Infinity : maxInput.value)
}
</script>

<template>
  <div id="sc-catalog-filters">
    <fieldset class="sc-colors">
      <legend>{{ t('color') }}</legend>
      <label v-for="color in availableColors" :key="color.name">
        <input type="checkbox" :value="color.name" :checked="selectedColors.includes(color.name)" @change="toggleColor(color.name, $event)">
        {{ productTerm(color, language) }}
      </label>
    </fieldset>
    <form class="sc-price-filter" aria-labelledby="sc-price-filter-title" @submit.prevent="applyPrice">
      <h3 id="sc-price-filter-title">{{ t('priceRange') }}</h3>
      <div class="sc-price-range">
        <input v-model.number="minInput" type="number" min="0" step="any" inputmode="decimal" :aria-label="t('minPrice')">
        <span aria-hidden="true">–</span>
        <input v-model.number="maxInput" type="number" min="0" step="any" inputmode="decimal" :aria-label="t('maxPrice')">
      </div>
      <p class="sc-original-price">{{ originalPrice }}</p>
      <button type="submit" class="sc-apply-price cursor-interaction">{{ t('filter') }}</button>
    </form>
  </div>
</template>
