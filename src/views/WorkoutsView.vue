<script setup>
// Workouts – história tréningov od najnovšieho a rýchly štart nového tréningu.
import { Dumbbell, Plus } from '@lucide/vue'
import { useWorkoutsStore } from '@/stores/workouts'
import { useExercisesStore } from '@/stores/exercises'
import { formatNumber } from '@/utils/format'
import PageHeader from '@/components/PageHeader.vue'
import StatCard from '@/components/StatCard.vue'
import WorkoutCard from '@/components/WorkoutCard.vue'
import EmptyState from '@/components/EmptyState.vue'

const workoutsStore = useWorkoutsStore()
const exercisesStore = useExercisesStore()

// Názvy cvikov pre kartu tréningu (WorkoutCard sama store nepoužíva)
function exerciseNames(workout) {
  return workout.exercises.map((item) => exercisesStore.getExercise(item.exerciseId)?.name ?? 'Zmazaný cvik')
}
</script>

<template>
  <section>
    <PageHeader
      eyebrow="Tréningový denník"
      title="Tréningy"
      description="Zaznamenávaj tréningy, cviky, série, opakovania a váhy."
    >
      <template #actions>
        <RouterLink :to="{ name: 'workout-new' }" class="btn btn--primary"><Plus :size="18" /> Nový tréning</RouterLink>
      </template>
    </PageHeader>

    <template v-if="workoutsStore.sortedWorkouts.length">
      <div class="stats">
        <StatCard label="Tento týždeň" :value="workoutsStore.thisWeekWorkouts.length" hint="tréningov od pondelka" />
        <StatCard label="Objem tento týždeň" :value="formatNumber(workoutsStore.thisWeekVolume)" unit="kg" />
        <StatCard label="Spolu" :value="workoutsStore.workouts.length" hint="zapísaných tréningov" />
      </div>

      <h2 class="section-title">História</h2>
      <TransitionGroup name="list" tag="div" class="history">
        <WorkoutCard
          v-for="workout in workoutsStore.sortedWorkouts"
          :key="workout.id"
          :workout="workout"
          :exercise-names="exerciseNames(workout)"
        />
      </TransitionGroup>
    </template>

    <EmptyState
      v-else
      :icon="Dumbbell"
      title="Zatiaľ žiadne tréningy"
      description="Zapíš prvý tréning: vyber cviky a doplň série, opakovania a váhy."
    >
      <RouterLink :to="{ name: 'workout-new' }" class="btn btn--primary">Zapísať prvý tréning</RouterLink>
    </EmptyState>
  </section>
</template>

<style scoped>
.stats {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: var(--space-3);
  margin-bottom: var(--space-6);
}

/* Na mobile: nepárna posledná karta sa roztiahne na celý riadok */
.stats > :last-child:nth-child(odd) {
  grid-column: 1 / -1;
}

@media (min-width: 700px) {
  .stats {
    grid-template-columns: repeat(3, 1fr);
  }

  .stats > :last-child:nth-child(odd) {
    grid-column: auto;
  }
}

.section-title {
  margin-bottom: var(--space-3);
  font-size: var(--text-lg);
}

.history {
  display: grid;
  gap: var(--space-3);
}

.list-enter-active {
  transition:
    opacity var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out);
}

.list-enter-from {
  opacity: 0;
  transform: translateY(6px);
}
</style>
