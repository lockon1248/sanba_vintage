<script setup lang="ts">
import { changeLanguage, language, t } from '../i18n'
</script>

<template>
  <div class="language-switch" role="group" :aria-label="t('language')">
    <button type="button" lang="zh-Hant" :aria-pressed="language === 'zh-Hant'" @click="changeLanguage('zh-Hant')">
      繁中
    </button>
    <button type="button" lang="en" :aria-pressed="language === 'en'" @click="changeLanguage('en')">
      English
    </button>
  </div>
</template>

<style scoped>
.language-switch {
  display: inline-flex;
  flex: none;
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--sc-line, var(--admin-line));
  border-radius: 9px;
  background: var(--sc-surface, var(--admin-surface));
}
.language-switch button {
  min-height: 36px;
  padding: 4px 8px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--sc-muted, var(--admin-muted));
  font: inherit;
  font-size: 12px;
  white-space: nowrap;
  cursor: pointer;
}
.language-switch button[aria-pressed="true"] {
  background: var(--sc-blush, var(--admin-accent-soft));
  color: var(--sc-berry, var(--admin-accent));
  font-weight: 650;
}
</style>
