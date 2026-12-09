<script setup lang="ts">
import { onMounted, reactive, useTemplateRef } from 'vue'
import { t, type MessageKey } from '../i18n'

const props = defineProps<{
  movement: { date: string; type: 'in' | 'out'; quantity: number; note: MessageKey } | null
}>()
const emit = defineEmits<{ cancel: [] }>()

const dateField = useTemplateRef<HTMLInputElement>('dateField')
const draft = reactive({
  date: props.movement?.date ?? '',
  type: props.movement?.type ?? '',
  quantity: props.movement?.quantity ?? '',
  note: props.movement ? t(props.movement.note) : '',
})

onMounted(() => dateField.value?.focus())
</script>

<template>
  <form class="movement-form" aria-labelledby="movement-form-title" @submit.prevent>
    <h3 id="movement-form-title">{{ t(movement ? 'editMovement' : 'recordMovement') }}</h3>
    <div class="movement-fields">
      <label class="movement-field">
        <span>{{ t('date') }}</span>
        <input ref="dateField" v-model="draft.date" class="admin-input" type="date">
      </label>
      <label class="movement-field">
        <span>{{ t('quantity') }}</span>
        <input v-model="draft.quantity" class="admin-input" type="number" inputmode="numeric">
      </label>
      <fieldset class="movement-types">
        <legend>{{ t('movementType') }}</legend>
        <label><input v-model="draft.type" type="radio" name="movement-type" value="in"> {{ t('stockIn') }}</label>
        <label><input v-model="draft.type" type="radio" name="movement-type" value="out"> {{ t('stockOut') }}</label>
      </fieldset>
      <label class="movement-field movement-note">
        <span>{{ t('note') }}</span>
        <textarea v-model="draft.note" class="admin-input" rows="3"></textarea>
      </label>
    </div>
    <footer class="movement-footer">
      <span>{{ t('previewOnly') }}</span>
      <button class="admin-button" type="button" @click="emit('cancel')">{{ t('cancel') }}</button>
      <button class="admin-button admin-button-primary" type="submit" disabled>{{ t('save') }}</button>
    </footer>
  </form>
</template>

<style scoped>
.movement-form { border: 1px solid var(--admin-line); border-radius: 8px; }
.movement-form h3 { margin: 0; padding: 13px 16px; border-block-end: 1px solid var(--admin-line); font-size: 16px; }
.movement-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; padding: 16px; }
.movement-field { display: grid; min-width: 0; gap: 6px; font-size: 13px; font-weight: 650; }
.movement-types, .movement-note { grid-column: 1 / -1; }
.movement-types { margin: 0; padding: 0; border: 0; font-size: 13px; font-weight: 650; }
.movement-types legend { padding: 0; margin-block-end: 6px; }
.movement-types label { display: inline-flex; align-items: center; gap: 4px; margin-inline-end: 16px; font-weight: 400; }
.movement-types input { accent-color: var(--admin-accent); }
.movement-note textarea { resize: vertical; }
.movement-footer { display: flex; justify-content: flex-end; align-items: center; flex-wrap: wrap; gap: 10px; padding: 12px 16px; border-block-start: 1px solid var(--admin-line); }
.movement-footer span { margin-inline-end: auto; color: var(--admin-muted); font-size: 12px; }
</style>
