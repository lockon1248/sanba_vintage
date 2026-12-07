<script setup lang="ts">
import { ImagePlus, X } from 'lucide-vue-next'
import { onMounted, onUnmounted, reactive, shallowRef, useTemplateRef } from 'vue'
import type { Category, Product } from '../data/catalog'
import CategorySelect from './CategorySelect.vue'

const props = defineProps<{ product: Product | null }>()
const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const draftCategory = shallowRef<Category | ''>(props.product?.category ?? '')
const draft = reactive({
  id: props.product?.id ?? '',
  name: props.product?.name ?? '',
  price: props.product?.price ?? '',
  salePrice: '',
  color: props.product?.color ?? '',
  tags: props.product?.tags.join('、') ?? '',
  specs: props.product?.specs.map(([label, value]) => `${label}：${value}`).join('\n') ?? '',
})
const selectedImage = shallowRef('')

onMounted(() => dialog.value?.showModal())
onUnmounted(releaseImage)

function releaseImage() {
  if (selectedImage.value) URL.revokeObjectURL(selectedImage.value)
}

function previewImage(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  releaseImage()
  selectedImage.value = file ? URL.createObjectURL(file) : ''
}
</script>

<template>
  <dialog ref="dialog" class="admin-drawer" aria-labelledby="product-form-title" @close="emit('close')">
    <header class="admin-drawer-heading">
      <h2 id="product-form-title">{{ product ? '編輯商品' : '新增商品' }}</h2>
      <button class="admin-button admin-drawer-close" type="button" aria-label="關閉" @click="dialog?.close()">
        <X :size="21" aria-hidden="true" />
      </button>
    </header>

    <form class="form-layout" @submit.prevent>
      <div class="form-fields">
        <label class="field full-width">
          <span>商品名稱</span>
          <input v-model="draft.name" class="admin-input" type="text" autofocus>
        </label>
        <label class="field">
          <span>商品編號</span>
          <input v-model="draft.id" class="admin-input" type="text">
        </label>
        <CategorySelect v-model="draftCategory" class="field" />
        <label class="field">
          <span>售價（NT$）</span>
          <input v-model="draft.price" class="admin-input" type="number" inputmode="decimal" step="any">
        </label>
        <label class="field">
          <span>特價（NT$）</span>
          <input v-model="draft.salePrice" class="admin-input" type="number" inputmode="decimal" step="any">
        </label>
        <label class="field">
          <span>顏色</span>
          <input v-model="draft.color" class="admin-input" type="text">
        </label>
        <label class="field full-width">
          <span>標籤</span>
          <input v-model="draft.tags" class="admin-input" type="text">
        </label>
        <label class="field full-width">
          <span>圖片</span>
          <span class="image-field">
            <span class="image-preview">
              <img v-if="selectedImage || product?.image" :src="selectedImage || product?.image" alt="商品圖片預覽">
              <ImagePlus v-else :size="24" aria-hidden="true" />
            </span>
            <input class="admin-input image-input" type="file" accept="image/*" @change="previewImage">
          </span>
        </label>
        <label class="field full-width">
          <span>規格</span>
          <textarea v-model="draft.specs" class="admin-input" rows="4"></textarea>
        </label>
      </div>
      <footer class="form-footer">
        <span>介面預覽，資料不會儲存</span>
        <button class="admin-button" type="button" @click="dialog?.close()">取消</button>
        <button class="admin-button admin-button-primary" type="submit" disabled>儲存</button>
      </footer>
    </form>
  </dialog>
</template>

<style scoped>
.form-footer {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 16px clamp(16px, 4vw, 26px);
}
.form-layout { display: grid; grid-template-rows: minmax(0, 1fr) auto; }
.form-fields {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  align-content: start;
  gap: 16px;
  overflow-y: auto;
  padding: 21px clamp(16px, 4vw, 26px);
}
.field { display: grid; gap: 6px; min-width: 0; font-size: 13px; font-weight: 650; }
.full-width { grid-column: 1 / -1; }
textarea { resize: vertical; }
.image-field {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px;
  border: 1px solid var(--admin-line);
  border-radius: 8px;
}
.image-preview {
  display: grid;
  flex: 0 0 72px;
  place-items: center;
  width: 72px;
  height: 72px;
  overflow: hidden;
  border-radius: 6px;
  background: var(--admin-background);
  color: var(--admin-muted);
}
.image-preview img { width: 100%; height: 100%; object-fit: cover; }
.image-input { padding-inline: 0; border-color: transparent; }
.form-footer { justify-content: flex-end; flex-wrap: wrap; border-block-start: 1px solid var(--admin-line); }
.form-footer span { margin-inline-end: auto; color: var(--admin-muted); font-size: 12px; }
</style>
