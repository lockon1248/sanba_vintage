<script setup lang="ts">
import { ChevronDown, ChevronRight, Grid2X2, List } from 'lucide-vue-next'
import { computed, onMounted, onUnmounted, shallowRef } from 'vue'
import CatalogFilters from '../components/CatalogFilters.vue'
import ProductCard from '../components/ProductCard.vue'
import { catalog, categories, formatPrice, type Category, type Product } from '../data/catalog'

defineProps<{ recentlyViewed: Product[] }>()
const emit = defineEmits<{ home: [], open: [product: Product, opener: HTMLButtonElement] }>()

const mobileQuery = window.matchMedia('(max-width: 767px)')
const mobile = shallowRef(mobileQuery.matches)
const category = shallowRef<Category>('all')
const tag = shallowRef<string | null>(null)
const selectedColors = shallowRef<string[]>([])
const minPrice = shallowRef(0)
const maxPrice = shallowRef(Infinity)
const sort = shallowRef('featured')
const mode = shallowRef<'grid' | 'list'>('grid')
const tagsExpanded = shallowRef(false)
const filtersExpanded = shallowRef(false)

const availableColors = [...new Set(catalog.flatMap(product => product.color ? [product.color] : []))]
const inCategory = computed(() => catalog.filter(product => category.value === 'all' || product.category === category.value))
const tags = computed(() => [...new Set(inCategory.value.flatMap(product => product.tags))])
const originalPrice = computed(() => {
  const prices = inCategory.value.map(product => product.price)
  return prices.length ? `（原始區間：${formatPrice(Math.min(...prices))}–${formatPrice(Math.max(...prices))}）` : ''
})
const hasFilters = computed(() => selectedColors.value.length > 0 || minPrice.value > 0 || Number.isFinite(maxPrice.value))
const visibleProducts = computed(() => {
  const products = inCategory.value.filter(product =>
    product.price >= minPrice.value && product.price <= maxPrice.value &&
    (!tag.value || product.tags.includes(tag.value)) &&
    (!selectedColors.value.length || (product.color && selectedColors.value.includes(product.color))),
  )
  if (sort.value === 'price-asc') products.sort((a, b) => a.price - b.price)
  if (sort.value === 'price-desc') products.sort((a, b) => b.price - a.price)
  return products
})

function updateViewport(event: MediaQueryListEvent) {
  mobile.value = event.matches
}

onMounted(() => mobileQuery.addEventListener('change', updateViewport))
onUnmounted(() => mobileQuery.removeEventListener('change', updateViewport))

function selectCategory(value: Category) {
  category.value = value
  tag.value = null
}

function changeCategory(event: Event) {
  if (event.target instanceof HTMLSelectElement) selectCategory(event.target.value as Category)
}

function applyPrice(min: number, max: number) {
  minPrice.value = min
  maxPrice.value = max
}
</script>

<template>
  <div class="sc-layout">
    <nav class="sc-breadcrumb" aria-label="目前位置">
      <button type="button" class="cursor-interaction" @click="emit('home')">首頁</button>
      <ChevronRight aria-hidden="true" />
      <span aria-current="page">{{ categories[category] }}</span>
    </nav>
    <aside class="sc-sidebar">
      <h2>商品分類</h2>
      <div class="sc-filters" role="group" aria-label="商品分類">
        <button v-for="(name, value) in categories" :key="value" type="button" class="cursor-interaction"
          :aria-pressed="category === value" @click="selectCategory(value)">{{ name }}</button>
      </div>
      <div id="sc-desktop-filter-slot"></div>
    </aside>

    <main class="sc-main">
      <section class="sc-refinements" aria-labelledby="sc-refinement-label">
        <h2 id="sc-refinement-label">相關分類</h2>
        <div id="sc-related-categories" class="sc-refinement-buttons" role="group" aria-labelledby="sc-refinement-label">
          <button v-for="label in tags" :key="label" type="button" class="cursor-interaction"
            :aria-pressed="tag === label" @click="tag = tag === label ? null : label">{{ label }}</button>
        </div>
        <button type="button" class="sc-refinements-toggle cursor-interaction"
          :aria-label="tagsExpanded ? '收合相關分類' : '展開相關分類'" :aria-expanded="tagsExpanded"
          aria-controls="sc-related-categories" @click="tagsExpanded = !tagsExpanded">
          <ChevronDown aria-hidden="true" />
        </button>
      </section>

      <div class="sc-heading">
        <h1 id="sc-catalog-title" tabindex="-1">分類商品</h1>
        <div id="sc-mobile-sort-slot" class="sc-mobile-controls">
          <label class="sc-mobile-control">
            <span>分類</span>
            <select aria-label="商品分類" :value="category" data-category-select @change="changeCategory">
              <option v-for="(name, value) in categories" :key="value" :value="value">{{ name }}</option>
            </select>
          </label>
          <div class="sc-mobile-control">
            <span id="sc-mobile-filter-label">篩選</span>
            <button type="button" class="cursor-interaction" :aria-expanded="filtersExpanded"
              aria-controls="sc-catalog-filters" aria-labelledby="sc-mobile-filter-label sc-mobile-filter-value"
              @click="filtersExpanded = !filtersExpanded">
              <span id="sc-mobile-filter-value">{{ hasFilters ? '已選擇' : '請選擇' }}</span>
            </button>
          </div>
        </div>
        <Teleport to="#sc-mobile-sort-slot" :disabled="!mobile" defer>
          <label class="sc-sort">
            <span>排序</span>
            <select v-model="sort" aria-label="商品排序">
              <option value="featured">店長推薦</option>
              <option value="price-asc">價格低到高</option>
              <option value="price-desc">價格高到低</option>
            </select>
          </label>
        </Teleport>
        <div id="sc-mobile-filter-slot" class="sc-mobile-price"></div>
        <div class="sc-view-controls" role="group" aria-label="商品檢視">
          <button type="button" class="cursor-interaction" aria-label="列表" :aria-pressed="mode === 'list'" @click="mode = 'list'">
            <List aria-hidden="true" />
          </button>
          <button type="button" class="cursor-interaction" aria-label="格線" :aria-pressed="mode === 'grid'" @click="mode = 'grid'">
            <Grid2X2 aria-hidden="true" />
          </button>
        </div>
        <div class="sc-results">
          <p role="status">共 {{ visibleProducts.length }} 項商品</p>
          <Grid2X2 aria-hidden="true" />
        </div>
      </div>
      <Teleport :to="mobile ? '#sc-mobile-filter-slot' : '#sc-desktop-filter-slot'" defer>
        <CatalogFilters v-show="!mobile || filtersExpanded" :selected-colors="selectedColors"
          :available-colors="availableColors" :original-price="originalPrice" @colors="selectedColors = $event" @price="applyPrice" />
      </Teleport>

      <div class="sc-grid" :data-mode="mode">
        <ProductCard v-for="product in visibleProducts" :key="product.id" :product="product"
          @open="(item, opener) => emit('open', item, opener)" />
      </div>
      <section v-if="recentlyViewed.length" class="sc-recent" aria-labelledby="sc-recent-title">
        <h2 id="sc-recent-title">最近瀏覽</h2>
        <div class="sc-recent-grid">
          <ProductCard v-for="product in recentlyViewed" :key="product.id" :product="product"
            @open="(item, opener) => emit('open', item, opener)" />
        </div>
      </section>
      <p class="sc-caption">商品照片為 AI 生成示意</p>
    </main>
  </div>
</template>
