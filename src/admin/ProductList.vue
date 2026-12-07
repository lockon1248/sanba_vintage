<script setup lang="ts">
import { Pencil, Search } from 'lucide-vue-next'
import { computed, shallowRef } from 'vue'
import { catalog, categories, formatPrice, type Category, type Product } from '../data/catalog'
import CategorySelect from './CategorySelect.vue'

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
    const matchesQuery = product.name.toLowerCase().includes(keyword) || product.id.toLowerCase().includes(keyword)
    return matchesCategory && matchesQuery
  })
})
</script>

<template>
  <section class="product-panel" aria-label="商品列表">
    <div class="product-filters">
      <label class="product-search">
        <span>搜尋</span>
        <span class="search-input">
          <Search :size="17" aria-hidden="true" />
          <input v-model="query" class="admin-input" type="search" placeholder="商品名稱或編號">
        </span>
      </label>
      <CategorySelect v-model="category" class="product-category" include-all />
    </div>

    <div class="table-scroll" tabindex="0" role="region" aria-label="商品資料表">
      <table>
        <thead>
          <tr>
            <th scope="col">商品名稱</th>
            <th scope="col">商品編號</th>
            <th scope="col">分類</th>
            <th class="price" scope="col">售價</th>
            <th class="actions" scope="col">操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="product in filteredProducts" :key="product.id">
            <th scope="row">
              <div class="product-name">
                <img :src="product.image" alt="" width="46" height="46">
                {{ product.name }}
              </div>
            </th>
            <td class="product-id">{{ product.id }}</td>
            <td><span class="category-label">{{ categories[product.category] }}</span></td>
            <td class="price">{{ formatPrice(product.price) }}</td>
            <td class="actions">
              <div class="row-actions">
                <button class="admin-button row-button" type="button" :aria-label="`編輯 ${product.name}`" @click="emit('edit', product)">
                  <Pencil :size="15" aria-hidden="true" />
                  編輯
                </button>
                <button class="admin-button row-button" type="button" :aria-label="`${product.name} 的進出貨紀錄`" @click="emit('showHistory', product)">
                  進出貨紀錄
                </button>
              </div>
            </td>
          </tr>
          <tr v-if="!filteredProducts.length">
            <td class="empty-row" colspan="5">查無符合條件的商品</td>
          </tr>
        </tbody>
      </table>
    </div>

    <footer class="product-count" aria-live="polite">共 {{ filteredProducts.length }} 筆商品</footer>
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
