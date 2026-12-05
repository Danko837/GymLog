<script setup>
// WorkoutCard – jeden tréning v histórii. Celá karta je odkaz na detail.
// Názvy cvikov dostane od rodiča, takže sama nepotrebuje žiadny store.
import { computed } from 'vue'
import { ChevronRight } from '@lucide/vue'
import { formatDateShort, formatNumber, plural } from '@/utils/format'
import { workoutSetCount, workoutVolume } from '@/utils/workout'

const props = defineProps({
  workout: { type: Object, required: true },
  exerciseNames: { type: Array, default: () => [] },
})

const volume = computed(() => workoutVolume(props.workout))
const setCount = computed(() => workoutSetCount(props.workout))
</script>

<template>
  <RouterLink :to="{ name: 'workout-detail', params: { id: workout.id } }" class="workout-card">
    <div class="workout-card__date">
      <span class="eyebrow">{{ formatDateShort(workout.date) }}</span>
    </div>

    <div class="workout-card__main">
      <h3 class="workout-card__name">{{ workout.name }}</h3>
      <p class="workout-card__exercises">{{ exerciseNames.join(' · ') }}</p>
    </div>

    <dl class="workout-card__stats">
      <div>
        <dt class="visually-hidden">Objem</dt>
        <dd class="num workout-card__volume">{{ formatNumber(volume) }} <span>kg</span></dd>
      </div>
      <div>
        <dt class="visually-hidden">Rozsah</dt>
        <dd class="text-muted">
          {{ plural(workout.exercises.length, 'cvik', 'cviky', 'cvikov') }} · {{ plural(setCount, 'séria', 'série', 'sérií') }}
        </dd>
      </div>
    </dl>

    <ChevronRight class="workout-card__arrow" :size="18" aria-hidden="true" />
  </RouterLink>
</template>

<style scoped>
.workout-card {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: var(--space-2) var(--space-4);
  align-items: center;
  padding: var(--space-4) var(--space-5);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  color: var(--color-text);
  text-decoration: none;
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.workout-card:hover {
  border-color: var(--color-border-strong);
  background-color: var(--color-surface-2);
  text-decoration: none;
}

.workout-card__date {
  grid-column: 1 / -1;
}

.workout-card__main {
  min-width: 0;
}

.workout-card__name {
  font-size: var(--text-lg);
}

.workout-card__exercises {
  overflow: hidden;
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  white-space: nowrap;
  text-overflow: ellipsis;
}

.workout-card__stats {
  display: grid;
  justify-items: end;
  font-size: var(--text-xs);
  text-align: right;
}

.workout-card__stats dd {
  margin: 0;
}

.workout-card__volume {
  font-size: var(--text-xl);
  font-weight: 700;
}

.workout-card__volume span {
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.workout-card__arrow {
  display: none;
  color: var(--color-text-faint);
}

@media (min-width: 700px) {
  .workout-card {
    grid-template-columns: 110px 1fr auto auto;
  }

  .workout-card__date {
    grid-column: auto;
  }

  .workout-card__arrow {
    display: block;
  }

  .workout-card:hover .workout-card__arrow {
    color: var(--color-accent);
  }
}
</style>
