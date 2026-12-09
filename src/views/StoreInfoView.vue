<script setup lang="ts">
import { t } from '../i18n'
</script>

<template>
  <main class="sc-info-page" aria-labelledby="sc-info-title">
    <h1 id="sc-info-title">{{ t('storeInfo') }}</h1>
    <section class="sc-info-block" aria-labelledby="sc-about-title">
      <h2 id="sc-about-title">{{ t('about') }}</h2>
      <p>{{ t('brandIntro') }}</p>
      <dl>
        <div><dt>{{ t('businessName') }}</dt><dd lang="zh-Hant">三八花兒古著商行</dd></div>
        <div><dt>{{ t('businessNumber') }}</dt><dd>60295279</dd></div>
      </dl>
    </section>
    <section class="sc-info-block" aria-labelledby="sc-contact-title">
      <h2 id="sc-contact-title">{{ t('contact') }}</h2>
      <p>{{ t('instagramHelp') }}</p>
      <a href="https://www.instagram.com/138ifar/" target="_blank" rel="noopener noreferrer">Instagram @138ifar</a>
    </section>
    <section class="sc-info-block" aria-labelledby="sc-announcements">
      <h2 id="sc-announcements">{{ t('announcements') }}</h2>
      <a href="https://mall.iopenmall.tw/044846/index.php?action=news" target="_blank" rel="noopener noreferrer">{{ t('mallAnnouncements') }}</a>
    </section>
  </main>
</template>
