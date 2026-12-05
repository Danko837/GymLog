<script setup>
// Zápis tréningu. Jedna stránka pre dve trasy:
//   /workouts/new       → nový tréning (prop id je prázdny)
//   /workouts/:id/edit  → úprava existujúceho tréningu
// Úpravy robíme na kópii ("draft"). Do store ide tréning až po kliknutí na Uložiť.
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Plus, SearchX, Trash2 } from '@lucide/vue'
import { useWorkoutsStore } from '@/stores/workouts'
import { useExercisesStore } from '@/stores/exercises'
import { normalizeText, todayISO } from '@/utils/format'
import PageHeader from '@/components/PageHeader.vue'
import FormInput from '@/components/FormInput.vue'
import SetRow from '@/components/SetRow.vue'
import ExerciseCard from '@/components/ExerciseCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import BaseModal from '@/components/BaseModal.vue'

const props = defineProps({
  id: { type: String, default: '' },
})

const router = useRouter()
const workoutsStore = useWorkoutsStore()
const exercisesStore = useExercisesStore()

const isEdit = Boolean(props.id)
const existing = isEdit ? workoutsStore.getWorkout(props.id) : null

// Hlboká kópia cez JSON: zmeny v drafte sa nedotknú dát v store
const draft = ref(
  existing
    ? JSON.parse(JSON.stringify({ name: existing.name, date: existing.date, exercises: existing.exercises }))
    : { name: '', date: todayISO(), exercises: [] },
)

const error = ref('')

function exerciseName(id) {
  return exercisesStore.getExercise(id)?.name ?? 'Zmazaný cvik'
}

// --- Výber cviku ---
const isPickerOpen = ref(false)
const pickerSearch = ref('')

const pickerExercises = computed(() => {
  const query = normalizeText(pickerSearch.value.trim())
  const usedIds = draft.value.exercises.map((item) => item.exerciseId)
  return exercisesStore.exercises.filter(
    (exercise) => !usedIds.includes(exercise.id) && normalizeText(exercise.name).includes(query),
  )
})

function openPicker() {
  pickerSearch.value = ''
  isPickerOpen.value = true
}

function addExercise(exerciseId) {
  // Predvyplníme série z posledného tréningu tohto cviku – stačí ich prepísať
  const last = workoutsStore.getExerciseHistory(exerciseId)[0]
  const sets = last ? last.sets.map((set) => ({ ...set })) : [{ reps: '', weight: '' }]
  draft.value.exercises.push({ exerciseId, sets })
  isPickerOpen.value = false
  error.value = ''
}

function removeExercise(index) {
  draft.value.exercises.splice(index, 1)
}

// Nová séria skopíruje hodnoty predchádzajúcej (najčastejší prípad v posilňovni)
function addSet(item) {
  const previous = item.sets[item.sets.length - 1]
  item.sets.push(previous ? { ...previous } : { reps: '', weight: '' })
}

function removeSet(item, index) {
  item.sets.splice(index, 1)
}

// --- Uloženie ---
function save() {
  // Ponecháme iba série s opakovaniami > 0; prázdnu váhu berieme ako 0 kg (vlastná váha)
  const exercises = draft.value.exercises
    .map((item) => ({
      exerciseId: item.exerciseId,
      sets: item.sets
        .filter((set) => Number(set.reps) > 0)
        .map((set) => ({ reps: Number(set.reps), weight: Number(set.weight || 0) })),
    }))
    .filter((item) => item.sets.length > 0)

  if (exercises.length === 0) {
    error.value = 'Pridaj aspoň jeden cvik s jednou sériou (opakovania väčšie ako 0).'
    return
  }

  const data = {
    name: draft.value.name.trim() || 'Tréning',
    date: draft.value.date || todayISO(),
    exercises,
  }

  let id = props.id
  if (isEdit) {
    workoutsStore.updateWorkout(id, data)
  } else {
    id = workoutsStore.addWorkout(data)
  }
  router.push({ name: 'workout-detail', params: { id } })
}

function cancel() {
  if (isEdit) {
    router.push({ name: 'workout-detail', params: { id: props.id } })
  } else {
    router.push({ name: 'workouts' })
  }
}
</script>

<template>
  <section v-if="!isEdit || existing" class="editor">
    <RouterLink :to="{ name: 'workouts' }" class="back-link"><ArrowLeft :size="16" /> Tréningy</RouterLink>

    <PageHeader :eyebrow="isEdit ? 'Úprava tréningu' : 'Nový tréning'" :title="draft.name || 'Tréning'">
      <template #actions>
        <button class="btn btn--ghost" type="button" @click="cancel">Zrušiť</button>
        <button class="btn btn--primary" type="button" @click="save">Uložiť tréning</button>
      </template>
    </PageHeader>

    <div class="card editor__meta">
      <FormInput v-model="draft.name" label="Názov tréningu" placeholder="napr. Push, Nohy, Full body" />
      <FormInput v-model="draft.date" label="Dátum" type="date" />
    </div>

    <TransitionGroup name="list" tag="div" class="editor__exercises">
      <article v-for="(item, exerciseIndex) in draft.exercises" :key="item.exerciseId" class="card exercise-block">
        <header class="exercise-block__header">
          <h2 class="exercise-block__title">{{ exerciseName(item.exerciseId) }}</h2>
          <button
            class="exercise-block__remove"
            type="button"
            :aria-label="`Odstrániť cvik ${exerciseName(item.exerciseId)}`"
            @click="removeExercise(exerciseIndex)"
          >
            <Trash2 :size="18" />
          </button>
        </header>

        <div class="exercise-block__sets">
          <SetRow
            v-for="(set, setIndex) in item.sets"
            :key="setIndex"
            v-model:reps="set.reps"
            v-model:weight="set.weight"
            :index="setIndex"
            @remove="removeSet(item, setIndex)"
          />
        </div>

        <button class="btn btn--ghost exercise-block__add" type="button" @click="addSet(item)">
          <Plus :size="16" /> Séria
        </button>
      </article>
    </TransitionGroup>

    <button class="add-exercise" type="button" @click="openPicker"><Plus :size="20" /> Pridať cvik</button>

    <p v-if="error" class="editor__error" role="alert">{{ error }}</p>

    <div class="editor__footer">
      <button class="btn btn--primary" type="button" @click="save">Uložiť tréning</button>
    </div>

    <BaseModal v-model="isPickerOpen" title="Pridať cvik">
      <FormInput v-model="pickerSearch" label="Hľadať" placeholder="napr. bench" />
      <div class="picker-list">
        <ExerciseCard
          v-for="exercise in pickerExercises"
          :key="exercise.id"
          :exercise="exercise"
          action="add"
          @select="addExercise"
        />
        <p v-if="pickerExercises.length === 0" class="text-muted">Žiadny cvik nezodpovedá hľadaniu.</p>
      </div>
    </BaseModal>
  </section>

  <section v-else>
    <EmptyState :icon="SearchX" title="Tréning neexistuje" description="Možno bol zmazaný.">
      <RouterLink :to="{ name: 'workouts' }" class="btn btn--primary">Späť na tréningy</RouterLink>
    </EmptyState>
  </section>
</template>

<style scoped>
.back-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  margin-bottom: var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
}

.back-link:hover {
  color: var(--color-text);
  text-decoration: none;
}

.editor {
  max-width: 760px;
}

.editor__meta {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}

@media (min-width: 600px) {
  .editor__meta {
    grid-template-columns: 2fr 1fr;
  }
}

.editor__exercises {
  display: grid;
  gap: var(--space-4);
  margin-bottom: var(--space-4);
}

.exercise-block {
  display: grid;
  gap: var(--space-3);
}

.exercise-block__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
}

.exercise-block__title {
  font-size: var(--text-lg);
}

.exercise-block__remove {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  background: none;
  border: none;
  border-radius: var(--radius-sm);
  color: var(--color-text-faint);
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.exercise-block__remove:hover {
  background-color: var(--color-danger-soft);
  color: var(--color-danger);
}

.exercise-block__sets {
  display: grid;
  gap: var(--space-2);
}

.exercise-block__add {
  justify-self: start;
  height: 34px;
}

.add-exercise {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-2);
  width: 100%;
  padding: var(--space-5);
  background: none;
  border: 1px dashed var(--color-border-strong);
  border-radius: var(--radius-lg);
  font-weight: 600;
  color: var(--color-text-muted);
  transition:
    color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}

.add-exercise:hover {
  border-color: var(--color-accent);
  color: var(--color-accent);
}

.editor__error {
  margin-top: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-radius: var(--radius-md);
  background-color: var(--color-danger-soft);
  font-size: var(--text-sm);
  color: var(--color-danger);
}

.editor__footer {
  display: flex;
  justify-content: flex-end;
  margin-top: var(--space-5);
}

.picker-list {
  display: grid;
  gap: var(--space-2);
  max-height: 50vh;
  overflow-y: auto;
}

.list-enter-active,
.list-leave-active {
  transition:
    opacity var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out);
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(8px);
}
</style>
