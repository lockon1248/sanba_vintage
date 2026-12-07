import { computed, shallowRef, watch } from 'vue'
import { catalog, type Product } from '../data/catalog'

const storageKey = 'sanba-vintage-shopping-v1'

function readSavedState() {
  const quantities: Record<string, number> = {}
  let recentIds: string[] = []

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null') as {
      quantities?: Record<string, unknown>
      recentIds?: unknown[]
    } | null
    for (const product of catalog) {
      const quantity = saved?.quantities?.[product.id]
      if (typeof quantity === 'number' && Number.isSafeInteger(quantity) && quantity > 0) {
        quantities[product.id] = quantity
      }
    }
    if (Array.isArray(saved?.recentIds)) {
      recentIds = [...new Set(saved.recentIds.filter(
        (id): id is string => typeof id === 'string' && catalog.some(product => product.id === id),
      ))]
    }
  } catch {
    // A blocked or unavailable browser store still permits session use.
  }

  return { quantities, recentIds }
}

export function useShop() {
  const saved = readSavedState()
  const quantities = shallowRef(saved.quantities)
  const recentIds = shallowRef(saved.recentIds)
  const productById = new Map(catalog.map(product => [product.id, product]))

  const recentlyViewed = computed(() => recentIds.value.flatMap(id => {
    const product = productById.get(id)
    return product ? [product] : []
  }))
  const cart = computed(() => catalog.flatMap(product => {
    const quantity = quantities.value[product.id] ?? 0
    return quantity > 0 ? [{ product, quantity }] : []
  }))
  const cartCount = computed(() => cart.value.reduce((sum, item) => sum + item.quantity, 0))
  const subtotal = computed(() => cart.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0))

  function recordView(product: Product) {
    recentIds.value = [product.id, ...recentIds.value.filter(id => id !== product.id)]
  }

  function setQuantity(id: string, quantity: number) {
    const next = { ...quantities.value }
    if (quantity > 0) next[id] = quantity
    else delete next[id]
    quantities.value = next
  }

  watch([quantities, recentIds], ([currentQuantities, currentRecentIds]) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify({
        quantities: currentQuantities,
        recentIds: currentRecentIds,
      }))
    } catch {
      // Retain the in-memory cart and history when persistence is unavailable.
    }
  })

  return { quantities, recentlyViewed, cart, cartCount, subtotal, recordView, setQuantity }
}
