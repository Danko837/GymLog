<script setup>
// Workouts – tréningový denník a história. Funkčnosť pribudne v kroku 13.
import { Dumbbell } from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import EmptyState from '@/components/EmptyState.vue'
</script>

<template>
  <section>
    <PageHeader
      eyebrow="Tréningový denník"
      title="Tréningy"
      description="Zaznamenávaj tréningy, cviky, série, opakovania a váhy."
    />

    <EmptyState
      :icon="Dumbbell"
      title="Zatiaľ žiadne tréningy"
      description="Tu sa zobrazí história tvojich tréningov od najnovšieho."
    />
  </section>
</template>
