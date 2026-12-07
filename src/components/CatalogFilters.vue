<script setup lang="ts">
import { shallowRef } from 'vue'

const props = defineProps<{
  selectedColors: string[]
  availableColors: string[]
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
      <legend>顏色</legend>
      <label v-for="color in availableColors" :key="color">
        <input type="checkbox" :value="color" :checked="selectedColors.includes(color)" @change="toggleColor(color, $event)">
        {{ color }}
      </label>
    </fieldset>
    <form class="sc-price-filter" aria-labelledby="sc-price-filter-title" @submit.prevent="applyPrice">
      <h3 id="sc-price-filter-title">價格區間</h3>
      <div class="sc-price-range">
        <input v-model.number="minInput" type="number" min="0" step="any" inputmode="decimal" aria-label="最低價格（NT$）">
        <span aria-hidden="true">–</span>
        <input v-model.number="maxInput" type="number" min="0" step="any" inputmode="decimal" aria-label="最高價格（NT$）">
      </div>
      <p class="sc-original-price">{{ originalPrice }}</p>
      <button type="submit" class="sc-apply-price cursor-interaction">篩選</button>
    </form>
  </div>
</template>
