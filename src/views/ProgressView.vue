<script setup>
// Progress – telesná hmotnosť, štatistiky a grafy. Funkčnosť pribudne v krokoch 17–18.
import { ChartLine } from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import EmptyState from '@/components/EmptyState.vue'
</script>

<template>
  <section>
    <PageHeader
      eyebrow="Štatistiky"
      title="Progres"
      description="Vývoj telesnej hmotnosti a výkonov v čase."
    />

    <EmptyState
      :icon="ChartLine"
      title="Zatiaľ málo dát"
      description="Grafy sa zobrazia po prvých záznamoch hmotnosti a tréningov."
    />
  </section>
</template>
