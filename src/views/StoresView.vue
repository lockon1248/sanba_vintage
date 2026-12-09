<script setup lang="ts">
import { t } from '../i18n'
</script>

<template>
  <main class="sc-info-page" aria-labelledby="sc-stores-title">
    <h1 id="sc-stores-title">{{ t('storeDetails') }}</h1>
    <section class="sc-info-block" aria-labelledby="sc-store-name">
      <h2 id="sc-store-name" lang="zh-Hant">三八花兒古著商行</h2>
      <dl>
        <div>
          <dt>{{ t('registeredAddress') }}</dt>
          <dd>
            {{ t('storeAddress') }}
          </dd>
        </div>
      </dl>
      <p>{{ t('confirmStoreHours') }}</p>
      <iframe class="sc-store-map"
        src="https://www.google.com/maps/embed?origin=mfe&amp;pb=!1m2!2m1!1z5paw56u55biC5YyX5Y2A5LiW55WM6KGXMTcy6Jmf"
        :title="t('storeMap')"
        height="360"
        loading="lazy"
        referrerpolicy="no-referrer"></iframe>
      <a href="https://www.instagram.com/138ifar/" target="_blank" rel="noopener noreferrer">{{ t('instagramMessage') }}</a>
    </section>
  </main>
</template>
