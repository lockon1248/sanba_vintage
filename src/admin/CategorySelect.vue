<script setup lang="ts">
import { Check, ChevronDown } from 'lucide-vue-next'
import { computed, nextTick, onMounted, onUnmounted, shallowRef, useId, useTemplateRef } from 'vue'
import { categories, type Category } from '../data/catalog'
import { t } from '../i18n'

const props = defineProps<{ includeAll?: boolean }>()
const model = defineModel<Category | ''>({ required: true })

const id = useId()
const root = useTemplateRef<HTMLDivElement>('root')
const trigger = useTemplateRef<HTMLButtonElement>('trigger')
const menu = useTemplateRef<HTMLUListElement>('menu')
const open = shallowRef(false)
const choices = computed(() =>
  (Object.keys(categories) as Category[]).filter(category => props.includeAll || category !== 'all'),
)

onMounted(() => document.addEventListener('pointerdown', closeOnOutsidePointer))
onUnmounted(() => document.removeEventListener('pointerdown', closeOnOutsidePointer))

function closeOnOutsidePointer(event: PointerEvent) {
  if (event.target instanceof Node && !root.value?.contains(event.target)) open.value = false
}

function closeOnFocusOut(event: FocusEvent) {
  if (event.relatedTarget instanceof Node && !root.value?.contains(event.relatedTarget)) open.value = false
}

function closeAndFocusTrigger() {
  open.value = false
  trigger.value?.focus()
}

function selectCategory(category: Category) {
  model.value = category
  closeAndFocusTrigger()
}

function closeOnEscape(event: KeyboardEvent) {
  if (!open.value) return
  event.preventDefault()
  closeAndFocusTrigger()
}

async function moveFocus(direction: number) {
  if (!open.value) {
    open.value = true
    await nextTick()
  }

  const buttons = Array.from(menu.value?.querySelectorAll('button') ?? [])
  const focusedIndex = buttons.findIndex(button => button === document.activeElement)
  if (focusedIndex === -1) {
    const selected = buttons.find(button => button.getAttribute('aria-pressed') === 'true')
    const edge = direction > 0 ? buttons[0] : buttons.at(-1)
    const next = selected ?? edge
    next?.focus()
    return
  }

  buttons[focusedIndex + direction]?.focus()
}
</script>

<template>
  <div
    ref="root"
    class="category-select"
    @focusout="closeOnFocusOut"
    @keydown.esc="closeOnEscape"
    @keydown.down.prevent="moveFocus(1)"
    @keydown.up.prevent="moveFocus(-1)"
  >
    <span :id="`${id}-label`">{{ t('category') }}</span>
    <button
      :id="`${id}-trigger`"
      ref="trigger"
      class="admin-input category-trigger"
      type="button"
      :aria-labelledby="`${id}-label ${id}-trigger`"
      :aria-expanded="open"
      :aria-controls="`${id}-options`"
      @click="open = !open"
    >
      {{ model ? t(categories[model]) : t('chooseCategory') }}
      <ChevronDown :size="16" aria-hidden="true" />
    </button>

    <ul v-show="open" :id="`${id}-options`" ref="menu" class="category-options">
      <li v-for="category in choices" :key="category">
        <button type="button" :aria-pressed="model === category" @click="selectCategory(category)">
          {{ t(categories[category]) }}
          <Check v-if="model === category" :size="16" aria-hidden="true" />
        </button>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.category-select { position: relative; display: grid; gap: 6px; }
.category-trigger, .category-options button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  cursor: pointer;
  text-align: start;
}
.category-options {
  position: absolute;
  z-index: 2;
  inset-block-start: calc(100% + 4px);
  inset-inline: 0;
  margin: 0;
  padding: 4px;
  list-style: none;
  border: 1px solid var(--admin-line);
  border-radius: 8px;
  background: var(--admin-surface);
  box-shadow: 0 6px 16px #241a2226;
}
.category-options button {
  width: 100%;
  min-height: 36px;
  padding: 5px 6px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--admin-text);
  font: inherit;
  font-weight: 400;
}
.category-options button:hover,
.category-options button[aria-pressed="true"] {
  background: var(--admin-accent-soft);
  color: var(--admin-accent);
}
</style>
