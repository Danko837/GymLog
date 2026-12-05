<script setup>
// Nutrition – kalorický denník a makroživiny. Funkčnosť pribudne v krokoch 15–16.
import { Utensils } from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import EmptyState from '@/components/EmptyState.vue'
</script>

<template>
  <section>
    <PageHeader
      eyebrow="Kalorický denník"
      title="Výživa"
      description="Kalórie, bielkoviny, sacharidy a tuky za každý deň."
    />

    <EmptyState
      :icon="Utensils"
      title="Dnes zatiaľ nič"
      description="Pridaj prvé jedlo a uvidíš, koľko ti chýba do denného cieľa."
    />
  </section>
</template>
