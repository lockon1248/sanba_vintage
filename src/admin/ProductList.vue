<script setup lang="ts">
import { Pencil, Search } from 'lucide-vue-next'
import { computed, shallowRef } from 'vue'
import { catalog, categories, formatPrice, productName, type Category, type Product } from '../data/catalog'
import CategorySelect from './CategorySelect.vue'
import { language, t } from '../i18n'

const emit = defineEmits<{
  edit: [product: Product]
  showHistory: [product: Product]
}>()

const query = shallowRef('')
const category = shallowRef<Category | ''>('all')

const filteredProducts = computed(() => {
  const keyword = query.value.trim().toLowerCase()

  return catalog.filter(product => {
    const matchesCategory = category.value === 'all' || product.category === category.value
    const matchesQuery = [product.name, product.english?.name ?? '', product.id]
      .some(value => value.toLowerCase().includes(keyword))
    return matchesCategory && matchesQuery
  })
})
</script>

<template>
  <section class="product-panel" :aria-label="t('catalog')">
    <div class="product-filters">
      <label class="product-search">
        <span>{{ t('search') }}</span>
        <span class="search-input">
          <Search :size="17" aria-hidden="true" />
          <input v-model="query" class="admin-input" type="search" :placeholder="t('searchProducts')">
        </span>
      </label>
      <CategorySelect v-model="category" class="product-category" include-all />
    </div>

    <div class="table-scroll" tabindex="0" role="region" :aria-label="t('productTable')">
      <table>
        <thead>
          <tr>
            <th scope="col">{{ t('productName') }}</th>
            <th scope="col">{{ t('productId') }}</th>
            <th scope="col">{{ t('category') }}</th>
            <th class="price" scope="col">{{ t('price') }}</th>
            <th class="actions" scope="col">{{ t('actions') }}</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in filteredProducts" :key="product.id">
            <th scope="row">
              <div class="product-name">
                <img :src="product.image" alt="" width="46" height="46">
                {{ productName(product, language) }}
              </div>
            </th>
            <td class="product-id">{{ product.id }}</td>
            <td><span class="category-label">{{ t(categories[product.category]) }}</span></td>
            <td class="price">{{ formatPrice(product.price) }}</td>
            <td class="actions">
              <div class="row-actions">
                <button class="admin-button row-button" type="button" :aria-label="t('editNamed', { name: productName(product, language) })" @click="emit('edit', product)">
                  <Pencil :size="15" aria-hidden="true" />
                  {{ t('edit') }}
                </button>
                <button class="admin-button row-button" type="button" :aria-label="t('productStockHistory', { name: productName(product, language) })" @click="emit('showHistory', product)">
                  {{ t('stockHistory') }}
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="!filteredProducts.length">
            <td class="empty-row" colspan="5">{{ t('noMatchingProducts') }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer class="product-count" aria-live="polite">{{ t('adminProductCount', { count: filteredProducts.length }) }}</footer>
  </section>
</template>

<style scoped>
.product-panel {
  border: 1px solid var(--admin-line);
  border-radius: 12px;
  background: var(--admin-surface);
  box-shadow: 0 2px 5px #241a2210;
}
.product-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding: 18px 21px;
}
.product-filters label, .product-category { color: var(--admin-muted); font-size: 13px; font-weight: 600; }
.product-filters label { display: grid; gap: 6px; }
.product-search { flex: 1 1 210px; max-width: 320px; }
.product-category { flex: 0 1 145px; }
.search-input { position: relative; }
.search-input svg { position: absolute; inset-inline-start: 11px; top: 50%; transform: translateY(-50%); pointer-events: none; }
.search-input input { padding-inline-start: 36px; }
.table-scroll { overflow-x: auto; }
table { width: 100%; min-width: 620px; border-collapse: collapse; text-align: start; }
thead { background: #f8f7f9; color: var(--admin-muted); font-size: 13px; }
th, td { padding: 12px clamp(12px, 2vw, 23px); border-block: 1px solid var(--admin-line); text-align: start; }
thead th { font-weight: 650; }
tbody th { font-weight: 650; }
tbody tr:hover { background: #fcfafb; }
.product-name { display: flex; align-items: center; gap: 12px; white-space: nowrap; }
.product-name img { display: block; object-fit: cover; border-radius: 7px; }
.product-id { color: var(--admin-muted); font-size: 13px; }
.product-id, .price { white-space: nowrap; font-variant-numeric: tabular-nums; }
.category-label { display: inline-block; padding: 3px 9px; border-radius: 6px; background: #f5f2f5; white-space: nowrap; font-size: 13px; }
.price, .actions { text-align: end; }
.row-actions { display: flex; justify-content: flex-end; gap: 4px; }
.row-button { min-height: 34px; padding: 4px 8px; border-color: transparent; color: var(--admin-accent); white-space: nowrap; }
.row-button:hover { background: var(--admin-accent-soft); }
.empty-row { padding-block: 34px; text-align: center; color: var(--admin-muted); }
.product-count { padding: 12px 21px; color: var(--admin-muted); font-size: 13px; }
</style>
