<script setup>
// Exercise Library – knižnica cvikov. Funkčnosť pribudne v krokoch 10–11.
import { Library } from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import EmptyState from '@/components/EmptyState.vue'
</script>

<template>
  <section>
    <PageHeader
      eyebrow="Knižnica cvikov"
      title="Cviky"
      description="Prehľad cvikov podľa svalových partií a tvoje osobné rekordy."
    />

    <EmptyState
      :icon="Library"
      title="Knižnica sa pripravuje"
      description="Čoskoro tu nájdeš základné cviky a budeš si môcť pridať vlastné."
    />
  </section>
</template>
