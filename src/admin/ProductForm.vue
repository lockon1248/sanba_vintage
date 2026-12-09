<script setup lang="ts">
import { ImagePlus, X } from 'lucide-vue-next'
import { onMounted, onUnmounted, reactive, shallowRef, useTemplateRef } from 'vue'
import type { Category, Product } from '../data/catalog'
import { t } from '../i18n'
import CategorySelect from './CategorySelect.vue'

const props = defineProps<{ product: Product | null }>()
const emit = defineEmits<{ close: [] }>()

const dialog = useTemplateRef<HTMLDialogElement>('dialog')
const draftCategory = shallowRef<Category | ''>(props.product?.category ?? '')
const draft = reactive({
  id: props.product?.id ?? '',
  name: props.product?.name ?? '',
  englishName: props.product?.english?.name ?? '',
  description: props.product?.description ?? '',
  englishDescription: props.product?.english?.description ?? '',
  price: props.product?.price ?? '',
  salePrice: '',
  color: props.product?.color?.name ?? '',
  tags: props.product?.tags.map(term => term.name).join('、') ?? '',
  specs: props.product?.specs
    .map(([label, value]) => `${label}：${value}`)
    .join('\n') ?? '',
})
const selectedImage = shallowRef<{ url: string, name: string } | null>(null)

onMounted(() => dialog.value?.showModal())
onUnmounted(releaseImage)

function releaseImage() {
  if (selectedImage.value) URL.revokeObjectURL(selectedImage.value.url)
}

function previewImage(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  releaseImage()
  selectedImage.value = file ? { url: URL.createObjectURL(file), name: file.name } : null
}
</script>

<template>
  <dialog ref="dialog" class="admin-drawer" aria-labelledby="product-form-title" @close="emit('close')">
    <header class="admin-drawer-heading">
      <h2 id="product-form-title">{{ t(product ? 'editProduct' : 'addProduct') }}</h2>
      <button class="admin-button admin-drawer-close" type="button" :aria-label="t('close')" @click="dialog?.close()">
        <X :size="21" aria-hidden="true" />
      </button>
    </header>

    <form class="form-layout" @submit.prevent>
      <div class="form-fields">
        <label class="field full-width">
          <span>{{ t('chineseProductName') }}</span>
          <input v-model="draft.name" class="admin-input" type="text" lang="zh-Hant" autofocus>
        </label>
        <label class="field full-width">
          <span>{{ t('englishProductName') }}</span>
          <input v-model="draft.englishName" class="admin-input" type="text" lang="en">
        </label>
        <label class="field full-width">
          <span>{{ t('chineseProductDescription') }}</span>
          <textarea v-model="draft.description" class="admin-input" rows="3" lang="zh-Hant"></textarea>
        </label>
        <label class="field full-width">
          <span>{{ t('englishProductDescription') }}</span>
          <textarea v-model="draft.englishDescription" class="admin-input" rows="3" lang="en"></textarea>
        </label>
        <label class="field">
          <span>{{ t('productId') }}</span>
          <input v-model="draft.id" class="admin-input" type="text">
        </label>
        <CategorySelect v-model="draftCategory" class="field" />
        <label class="field">
          <span>{{ t('priceField') }}</span>
          <input v-model="draft.price" class="admin-input" type="number" inputmode="decimal" step="any">
        </label>
        <label class="field">
          <span>{{ t('salePrice') }}</span>
          <input v-model="draft.salePrice" class="admin-input" type="number" inputmode="decimal" step="any">
        </label>
        <label class="field">
          <span>{{ t('color') }}</span>
          <input v-model="draft.color" class="admin-input" type="text">
        </label>
        <label class="field full-width">
          <span>{{ t('tags') }}</span>
          <input v-model="draft.tags" class="admin-input" type="text">
        </label>
        <label class="field full-width">
          <span>{{ t('image') }}</span>
          <span class="image-field">
            <span class="image-preview">
              <img v-if="selectedImage || product?.image" :src="selectedImage?.url ?? product?.image" :alt="t('imagePreview')">
              <ImagePlus v-else :size="24" aria-hidden="true" />
            </span>
            <span class="image-picker">
              <span class="admin-button image-choose" aria-hidden="true">{{ t('chooseImage') }}</span>
              <input class="image-input" type="file" accept="image/*" :aria-label="t('chooseImage')" @change="previewImage">
              <span class="image-filename" aria-hidden="true">{{ selectedImage?.name ?? t('noImageSelected') }}</span>
            </span>
          </span>
        </label>
        <label class="field full-width">
          <span>{{ t('specifications') }}</span>
          <textarea v-model="draft.specs" class="admin-input" rows="4"></textarea>
        </label>
      </div>
      <footer class="form-footer">
        <span>{{ t('previewOnly') }}</span>
        <button class="admin-button" type="button" @click="dialog?.close()">{{ t('cancel') }}</button>
        <button class="admin-button admin-button-primary" type="submit" disabled>{{ t('save') }}</button>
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
.image-picker { position: relative; display: grid; justify-items: start; gap: 4px; min-width: 0; }
.image-input { position: absolute; inset: 0; width: 100%; opacity: 0; cursor: pointer; }
.image-picker:focus-within .image-choose { outline: 2px solid var(--admin-accent); outline-offset: 2px; }
.image-picker:hover .image-choose { background: var(--admin-background); }
.image-choose { min-height: 36px; }
.image-filename { max-width: 100%; overflow-wrap: anywhere; color: var(--admin-muted); font-weight: 400; }
.form-footer { justify-content: flex-end; flex-wrap: wrap; border-block-start: 1px solid var(--admin-line); }
.form-footer span { margin-inline-end: auto; color: var(--admin-muted); font-size: 12px; }
</style>
