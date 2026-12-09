<script setup lang="ts">
import { shallowRef } from 'vue'
import { formatPrice, productName, type Product } from '../data/catalog'
import { language, t } from '../i18n'

defineProps<{ items: { product: Product, quantity: number }[], subtotal: number }>()
const emit = defineEmits<{ back: [] }>()
const delivery = shallowRef<'home' | 'store' | ''>('')
</script>

<template>
  <main class="sc-cart-page sc-checkout-page" aria-labelledby="sc-checkout-title">
    <button class="sc-back cursor-interaction" type="button" @click="emit('back')">
      <span aria-hidden="true">←</span> {{ t('backCart') }}
    </button>
    <h1 id="sc-checkout-title">{{ t('checkout') }}</h1>

    <div class="sc-checkout-content">
      <div class="sc-checkout-sections">
        <fieldset class="sc-checkout-panel sc-delivery">
          <legend>{{ t('delivery') }}</legend>
          <label>
            <input v-model="delivery" type="radio" name="delivery" value="home">
            {{ t('homeDelivery') }}
          </label>
          <label>
            <input v-model="delivery" type="radio" name="delivery" value="store">
            {{ t('storePickup') }}
          </label>
        </fieldset>

        <section class="sc-checkout-panel" aria-labelledby="sc-recipient-title">
          <h2 id="sc-recipient-title">{{ t('recipient') }}</h2>
          <div class="sc-recipient-fields">
            <label>
              <span>{{ t('recipientName') }}</span>
              <input type="text" autocomplete="shipping name">
            </label>
            <label>
              <span>{{ t('mobile') }}</span>
              <input type="tel" autocomplete="shipping tel">
            </label>
            <label v-show="delivery === 'home'" class="sc-recipient-address">
              <span>{{ t('deliveryAddress') }}</span>
              <textarea rows="2" autocomplete="shipping street-address"></textarea>
            </label>
            <div v-if="delivery === 'store'" class="sc-recipient-address">
              <span>{{ t('pickupLocation') }}</span>
              <p class="sc-checkout-status">{{ t('notConfigured') }}</p>
            </div>
          </div>
        </section>

        <section class="sc-checkout-panel" aria-labelledby="sc-payment-title">
          <h2 id="sc-payment-title">{{ t('payment') }}</h2>
          <p>{{ t('creditCard') }}</p>
          <p class="sc-checkout-status">{{ t('paymentNotConfigured') }}</p>
        </section>
      </div>

      <section class="sc-checkout-panel sc-order-summary" aria-labelledby="sc-order-title">
        <h2 id="sc-order-title">{{ t('orderSummary') }}</h2>
        <ul class="sc-order-items">
          <li v-for="{ product, quantity } in items" :key="product.id" class="sc-order-item">
            <img :src="product.image" alt="" width="768" height="512">
            <div class="sc-cart-product">
              <strong>{{ productName(product, language) }}</strong>
              <span data-item-unit-price>{{ formatPrice(product.price) }} × {{ quantity }}</span>
            </div>
          </li>
        </ul>
        <dl class="sc-order-totals">
          <div>
            <dt>{{ t('subtotal') }}</dt>
            <dd>{{ formatPrice(subtotal) }}</dd>
          </div>
          <div>
            <dt>{{ t('shippingFee') }}</dt>
            <dd>{{ t('pending') }}</dd>
          </div>
          <div class="sc-order-total">
            <dt>{{ t('amountDue') }}</dt>
            <dd>{{ t('pending') }}</dd>
          </div>
        </dl>
        <button class="sc-add sc-pay" type="button" disabled>{{ t('goToPayment') }}</button>
      </section>
    </div>
  </main>
</template>

<style scoped>
.sc-checkout-content {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(250px, .56fr);
  align-items: start;
  gap: clamp(16px, 3.5vw, 34px);
}
.sc-checkout-sections { display: grid; gap: 16px; }
.sc-checkout-panel {
  min-inline-size: 0;
  margin: 0;
  padding: 16px;
  border: 1px solid var(--sc-line);
  border-radius: 12px;
  background: var(--sc-surface);
}
.sc-checkout-panel h2 { padding-block-end: 9px; }
.sc-checkout-panel h2, .sc-delivery legend { font-size: 16px; font-weight: 650; }
.sc-delivery label { display: inline-flex; align-items: center; gap: 6px; margin-inline-end: 16px; }
.sc-delivery input { accent-color: var(--sc-berry); }
.sc-recipient-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
.sc-recipient-fields label { display: grid; gap: 5px; min-width: 0; }
.sc-recipient-address { grid-column: 1 / -1; }
.sc-recipient-fields :is(input, textarea) {
  width: 100%;
  min-height: 44px;
  padding: 8px 10px;
  border: 1px solid var(--sc-line);
  border-radius: 8px;
  background: var(--sc-paper);
  color: var(--sc-ink);
  font: inherit;
}
.sc-recipient-fields textarea { resize: vertical; }
.sc-checkout-status { color: var(--sc-muted); font-size: 13px; }
.sc-order-summary { background: var(--sc-blush); }
.sc-order-items { margin: 0; padding: 0; list-style: none; }
.sc-order-item {
  display: grid;
  grid-template-columns: 52px minmax(0, 1fr);
  gap: 10px;
  align-items: center;
  padding-block: 9px;
  border-block-end: 1px solid var(--sc-line);
}
.sc-order-item img { display: block; width: 100%; height: auto; aspect-ratio: 4 / 3; object-fit: cover; border-radius: 6px; }
.sc-order-totals { display: grid; gap: 5px; padding-block-start: 10px; }
.sc-order-totals > div { display: flex; justify-content: space-between; flex-wrap: wrap; gap: 4px 10px; }
.sc-order-total { border-block-start: 1px solid var(--sc-line); padding-block-start: 8px; font-weight: 650; }
.sc-pay { width: 100%; margin-block-start: 14px; }
.sc-pay:disabled { opacity: .55; filter: none; }
@media (max-width: 720px) {
  .sc-checkout-content { grid-template-columns: minmax(0, 1fr); }
}
@media (max-width: 420px) {
  .sc-recipient-fields { grid-template-columns: minmax(0, 1fr); }
}
</style>
