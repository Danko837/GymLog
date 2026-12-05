<script setup>
// ExerciseCard – klikateľná karta cviku.
// Sama nevie, čo sa po kliknutí stane: pošle rodičovi udalosť "select" s id cviku.
// Vďaka tomu ju používa knižnica cvikov (otvorí detail) aj výber cviku do tréningu (pridá ho).
import { ChevronRight, Plus } from '@lucide/vue'

const props = defineProps({
  exercise: { type: Object, required: true }, // { id, name, muscle, equipment }
  meta: { type: String, default: '' }, // doplnková informácia, napr. "Rekord 100 kg"
  action: { type: String, default: 'open' }, // 'open' = šípka, 'add' = plus
})

const emit = defineEmits(['select'])

function onClick() {
  emit('select', props.exercise.id)
}
</script>

<template>
  <button class="exercise-card" type="button" @click="onClick">
    <span class="exercise-card__text">
      <span class="exercise-card__name">{{ exercise.name }}</span>
      <span class="exercise-card__tags">
        <span class="exercise-card__tag">{{ exercise.muscle }}</span>
        <span>{{ exercise.equipment }}</span>
        <span v-if="exercise.custom" class="exercise-card__custom">Vlastný</span>
      </span>
    </span>

    <span v-if="meta" class="exercise-card__meta num">{{ meta }}</span>

    <span class="exercise-card__icon" aria-hidden="true">
      <Plus v-if="action === 'add'" :size="18" />
      <ChevronRight v-else :size="18" />
    </span>
  </button>
</template>

<style scoped>
.exercise-card {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  width: 100%;
  padding: var(--space-4);
  text-align: left;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    transform var(--duration-fast) var(--ease-out);
}

.exercise-card:hover {
  border-color: var(--color-border-strong);
  background-color: var(--color-surface-2);
}

.exercise-card:active {
  transform: scale(0.99);
}

.exercise-card__text {
  display: grid;
  gap: var(--space-1);
  flex: 1;
  min-width: 0;
}

.exercise-card__name {
  font-weight: 600;
}

.exercise-card__tags {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.exercise-card__tag {
  padding: 1px 8px;
  border-radius: var(--radius-full);
  background-color: var(--color-surface-3);
  color: var(--color-text);
}

.exercise-card__custom {
  color: var(--color-accent);
}

.exercise-card__meta {
  font-size: var(--text-lg);
  font-weight: 700;
  white-space: nowrap;
}

.exercise-card__icon {
  display: grid;
  place-items: center;
  color: var(--color-text-faint);
  transition: color var(--duration-fast) var(--ease-out);
}

.exercise-card:hover .exercise-card__icon {
  color: var(--color-accent);
}
</style>
