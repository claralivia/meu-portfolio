<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const items = ['sites', 'systems', 'automation', 'invites']
</script>

<template>
  <section id="services" class="py-20 md:py-28">
    <h2 v-reveal class="section-title">{{ t('services.title') }}</h2>
    <p v-reveal class="mt-5 max-w-[46ch] text-lg text-muted">{{ t('services.lead') }}</p>

    <ul class="mt-10 grid gap-4 md:grid-cols-2">
      <li v-for="(key, i) in items" :key="key" v-reveal="i * 80" class="rounded-2xl border border-current/10 p-6 md:p-8">
        <h3 class="text-xl font-extrabold text-ink">{{ t(`services.items.${key}.title`) }}</h3>
        <p class="mt-2 text-muted">{{ t(`services.items.${key}.text`) }}</p>
      </li>
    </ul>

    <RouterLink v-reveal to="/#contact" class="pill-solid mt-10 inline-flex">{{ t('services.cta') }}</RouterLink>
  </section>
</template>
