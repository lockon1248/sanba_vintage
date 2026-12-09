import { readonly, watchEffect } from 'vue'
import { createI18n } from 'vue-i18n'
import { messages } from './messages'

export type Language = 'zh-Hant' | 'en'
export type MessageKey = keyof typeof messages

const storageKey = 'sanba-vintage-language'
const messageEntries = Object.entries(messages)

export const i18n = createI18n({
  legacy: false,
  locale: readLanguage(),
  fallbackLocale: 'zh-Hant',
  messages: {
    'zh-Hant': Object.fromEntries(messageEntries.map(([key, [chinese]]) => [key, chinese])),
    en: Object.fromEntries(messageEntries.map(([key, [, english]]) => [key, english])),
  },
})

const currentLanguage = i18n.global.locale
export const language = readonly(currentLanguage)

function readLanguage(): Language {
  try {
    return localStorage.getItem(storageKey) === 'en' ? 'en' : 'zh-Hant'
  } catch {
    return 'zh-Hant'
  }
}

export function changeLanguage(value: Language) {
  currentLanguage.value = value

  try {
    localStorage.setItem(storageKey, value)
  } catch {
    // The current page can still switch languages when storage is unavailable.
  }
}

export function t(key: MessageKey, values?: Record<string, string | number>) {
  return values ? i18n.global.t(key, values) : i18n.global.t(key)
}

export function setupPageLanguage(title: MessageKey) {
  watchEffect(() => {
    document.documentElement.lang = currentLanguage.value
    document.title = t(title)
  })

  window.addEventListener('storage', event => {
    if (event.key === storageKey || event.key === null) currentLanguage.value = readLanguage()
  })
}
