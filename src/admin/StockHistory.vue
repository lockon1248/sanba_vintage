<script setup lang="ts">
import { Plus, X } from 'lucide-vue-next'
import { computed, nextTick, onMounted, shallowRef, useTemplateRef } from 'vue'
import type { Product } from '../data/catalog'
import StockMovementForm from './StockMovementForm.vue'

const props = defineProps<{ product: Product }>()
const emit = defineEmits<{ close: [] }>()

const sampleMovements = [
  { id: 1, productId: 'P4484608904112', date: '2026-12-03', type: '出貨', quantity: 1, note: '出貨示意' },
  { id: 2, productId: 'P4484608904112', date: '2026-12-01', type: '進貨', quantity: 2, note: '進貨示意' },
] as const
const movements = computed(() => sampleMovements.filter(movement => movement.productId === props.product.id))
const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const formMovement = shallowRef<(typeof sampleMovements)[number] | null>()
let formOpener: HTMLElement | null = null

onMounted(() => dialog.value?.showModal())

function openForm(movement: (typeof sampleMovements)[number] | null, event: MouseEvent) {
  formOpener = event.currentTarget instanceof HTMLElement ? event.currentTarget : null
  formMovement.value = movement
}

async function closeForm() {
  formMovement.value = undefined
  await nextTick()
  formOpener?.focus()
}

function cancelDialog(event: Event) {
  if (formMovement.value === undefined) return
  event.preventDefault()
  void closeForm()
}
</script>

<template>
  <dialog ref="dialog" class="admin-drawer" aria-labelledby="stock-history-title" @close="emit('close')" @cancel="cancelDialog">
    <header class="admin-drawer-heading">
      <h2 id="stock-history-title">進出貨紀錄</h2>
      <button class="admin-button admin-drawer-close" type="button" aria-label="關閉" @click="dialog?.close()">
        <X :size="21" aria-hidden="true" />
      </button>
    </header>

    <div class="stock-content">
      <div class="stock-product">
        <img :src="product.image" width="46" height="46" alt="">
        <div>
          <strong>{{ product.name }}</strong>
          <p>{{ product.id }}</p>
        </div>
      </div>

      <StockMovementForm v-if="formMovement !== undefined" :movement="formMovement" @cancel="closeForm" />

      <div v-show="formMovement === undefined">
        <div class="stock-actions">
          <button class="admin-button admin-button-primary" type="button" @click="openForm(null, $event)">
            <Plus :size="18" aria-hidden="true" />
            登記進出貨
          </button>
        </div>
        <table>
          <caption>示意資料</caption>
          <thead>
            <tr>
              <th scope="col">日期</th>
              <th scope="col">類型</th>
              <th class="quantity" scope="col">數量</th>
              <th scope="col">備註</th>
              <th class="actions" scope="col">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="movement in movements" :key="movement.id">
              <td><time :datetime="movement.date">{{ movement.date }}</time></td>
              <td>{{ movement.type }}</td>
              <td class="quantity">{{ movement.quantity }}</td>
              <td>{{ movement.note }}</td>
              <td class="actions">
                <button class="admin-button stock-edit" type="button" :aria-label="`編輯 ${movement.date} ${movement.type}紀錄`" @click="openForm(movement, $event)">
                  編輯
                </button>
              </td>
            </tr>
            <tr v-if="!movements.length">
              <td class="empty-row" colspan="5">目前沒有進出貨紀錄</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.stock-content { overflow: auto; padding: 21px clamp(16px, 4vw, 26px); }
.stock-product { display: flex; align-items: center; gap: 12px; margin-block-end: 18px; }
.stock-product img { object-fit: cover; border-radius: 7px; }
.stock-product p { margin: 0; color: var(--admin-muted); font-size: 13px; }
.stock-actions { display: flex; justify-content: flex-end; margin-block-end: 12px; }
.actions { text-align: end; }
.stock-edit { min-height: 34px; padding: 4px 8px; white-space: nowrap; }
table { width: 100%; border-collapse: collapse; }
caption { margin-block-end: 7px; text-align: start; color: var(--admin-muted); font-size: 13px; }
thead { background: #f8f7f9; color: var(--admin-muted); font-size: 13px; }
th, td { padding: 10px 8px; border-block: 1px solid var(--admin-line); text-align: start; }
time { white-space: nowrap; }
.quantity { text-align: end; font-variant-numeric: tabular-nums; }
.empty-row { padding-block: 30px; text-align: center; color: var(--admin-muted); }
</style>
