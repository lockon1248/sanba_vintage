<script setup lang="ts">
import { ChevronDown, ChevronRight, Grid2X2, List } from 'lucide-vue-next'
import { computed, onMounted, onUnmounted, shallowRef } from 'vue'
import CatalogFilters from '../components/CatalogFilters.vue'
import ProductCard from '../components/ProductCard.vue'
import { catalog, categories, formatPrice, productTerm, type Category, type Product, type ProductTerm } from '../data/catalog'
import { language, t } from '../i18n'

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

function uniqueTerms(terms: ProductTerm[]) {
  return [...new Map(terms.map(term => [term.name, term] as const)).values()]
}

const availableColors = uniqueTerms(catalog.flatMap(product => product.color ? [product.color] : []))
const inCategory = computed(() => catalog.filter(product => category.value === 'all' || product.category === category.value))
const tags = computed(() => uniqueTerms(inCategory.value.flatMap(product => product.tags)))
const originalPrice = computed(() => {
  const prices = inCategory.value.map(product => product.price)
  return prices.length ? t('originalPriceRange', { min: formatPrice(Math.min(...prices)), max: formatPrice(Math.max(...prices)) }) : ''
})
const hasFilters = computed(() => selectedColors.value.length > 0 || minPrice.value > 0 || Number.isFinite(maxPrice.value))
const visibleProducts = computed(() => {
  const products = inCategory.value.filter(product =>
    product.price >= minPrice.value && product.price <= maxPrice.value &&
    (!tag.value || product.tags.some(term => term.name === tag.value)) &&
    (!selectedColors.value.length || (product.color && selectedColors.value.includes(product.color.name))),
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
    <nav class="sc-breadcrumb" :aria-label="t('breadcrumb')">
      <button type="button" class="cursor-interaction" @click="emit('home')">{{ t('home') }}</button>
      <ChevronRight aria-hidden="true" />
      <span aria-current="page">{{ t(categories[category]) }}</span>
    </nav>
    <aside class="sc-sidebar">
      <h2>{{ t('productCategories') }}</h2>
      <div class="sc-filters" role="group" :aria-label="t('productCategories')">
        <button v-for="(label, value) in categories" :key="value" type="button" class="cursor-interaction"
          :aria-pressed="category === value" @click="selectCategory(value)">{{ t(label) }}</button>
      </div>
      <div id="sc-desktop-filter-slot"></div>
    </aside>

    <main class="sc-main">
      <section class="sc-refinements" aria-labelledby="sc-refinement-label">
        <h2 id="sc-refinement-label">{{ t('relatedCategories') }}</h2>
        <div id="sc-related-categories" class="sc-refinement-buttons" role="group" aria-labelledby="sc-refinement-label">
          <button v-for="term in tags" :key="term.name" type="button" class="cursor-interaction"
            :aria-pressed="tag === term.name" @click="tag = tag === term.name ? null : term.name">{{ productTerm(term, language) }}</button>
        </div>
        <button type="button" class="sc-refinements-toggle cursor-interaction"
          :aria-label="t(tagsExpanded ? 'collapseCategories' : 'expandCategories')" :aria-expanded="tagsExpanded"
          aria-controls="sc-related-categories" @click="tagsExpanded = !tagsExpanded">
          <ChevronDown aria-hidden="true" />
        </button>
      </section>

      <div class="sc-heading">
        <h1 id="sc-catalog-title" tabindex="-1">{{ t('categoryProducts') }}</h1>
        <div id="sc-mobile-sort-slot" class="sc-mobile-controls">
          <label class="sc-mobile-control">
            <span>{{ t('category') }}</span>
            <select :aria-label="t('productCategories')" :value="category" data-category-select @change="changeCategory">
              <option v-for="(label, value) in categories" :key="value" :value="value">{{ t(label) }}</option>
            </select>
          </label>
          <div class="sc-mobile-control">
            <span id="sc-mobile-filter-label">{{ t('filter') }}</span>
            <button type="button" class="cursor-interaction" :aria-expanded="filtersExpanded"
              aria-controls="sc-catalog-filters" aria-labelledby="sc-mobile-filter-label sc-mobile-filter-value"
              @click="filtersExpanded = !filtersExpanded">
              <span id="sc-mobile-filter-value">{{ t(hasFilters ? 'selected' : 'pleaseSelect') }}</span>
            </button>
          </div>
        </div>
        <Teleport to="#sc-mobile-sort-slot" :disabled="!mobile" defer>
          <label class="sc-sort">
            <span>{{ t('sort') }}</span>
            <select v-model="sort" :aria-label="t('productSort')">
              <option value="featured">{{ t('featured') }}</option>
              <option value="price-asc">{{ t('priceAscending') }}</option>
              <option value="price-desc">{{ t('priceDescending') }}</option>
            </select>
          </label>
        </Teleport>
        <div id="sc-mobile-filter-slot" class="sc-mobile-price"></div>
        <div class="sc-view-controls" role="group" :aria-label="t('productView')">
          <button type="button" class="cursor-interaction" :aria-label="t('listView')" :aria-pressed="mode === 'list'" @click="mode = 'list'">
            <List aria-hidden="true" />
          </button>
          <button type="button" class="cursor-interaction" :aria-label="t('gridView')" :aria-pressed="mode === 'grid'" @click="mode = 'grid'">
            <Grid2X2 aria-hidden="true" />
          </button>
        </div>
        <div class="sc-results">
          <p role="status">{{ t('catalogCount', { count: visibleProducts.length }) }}</p>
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
        <h2 id="sc-recent-title">{{ t('recentlyViewed') }}</h2>
        <div class="sc-recent-grid">
          <ProductCard v-for="product in recentlyViewed" :key="product.id" :product="product"
            @open="(item, opener) => emit('open', item, opener)" />
        </div>
      </section>
      <p class="sc-caption">{{ t('aiPhotos') }}</p>
    </main>
  </div>
</template>
