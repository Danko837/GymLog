<script setup>
// Dashboard – prehľad. Zatiaľ bez dát; čísla doplníme, keď vzniknú Pinia stores.
import { Dumbbell } from 'lucide-vue-next'
import PageHeader from '@/components/PageHeader.vue'
import StatCard from '@/components/StatCard.vue'
import EmptyState from '@/components/EmptyState.vue'

// Dnešný dátum po slovensky, napr. "sobota 5. decembra"
const today = new Date().toLocaleDateString('sk-SK', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
})
</script>

<template>
  <section>
    <PageHeader :eyebrow="today" title="Dashboard" description="Prehľad tvojho tréningu, výživy a progresu.">
      <template #actions>
        <RouterLink to="/workouts" class="btn btn--primary">Nový tréning</RouterLink>
      </template>
    </PageHeader>

    <div class="stats">
      <StatCard label="Tréningy tento týždeň" value="0" />
      <StatCard label="Objem tento týždeň" value="0" unit="kg" />
      <StatCard label="Kalórie dnes" value="0" unit="kcal" />
      <StatCard label="Telesná hmotnosť" value="–" unit="kg" />
    </div>

    <EmptyState
      :icon="Dumbbell"
      title="Začni prvým tréningom"
      description="Zapíš si cviky, série a váhy. Dashboard ti potom ukáže objem, rekordy a progres."
    >
      <RouterLink to="/workouts" class="btn btn--primary">Zapísať tréning</RouterLink>
      <RouterLink to="/exercises" class="btn btn--ghost">Knižnica cvikov</RouterLink>
    </EmptyState>
  </section>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}

@media (min-width: 1100px) {
  .stats {
    grid-template-columns: repeat(4, 1fr);
    gap: var(--space-4);
  }
}
</style>
