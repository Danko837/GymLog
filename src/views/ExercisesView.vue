<script setup>
// Exercise Library – vyhľadávanie, filter podľa partie a pridanie vlastného cviku.
import { computed, ref } from 'vue'
import { useRouter } from 'vue-router'
import { Plus, Search } from '@lucide/vue'
import { useExercisesStore } from '@/stores/exercises'
import { EQUIPMENT, MUSCLE_GROUPS } from '@/data/exercises'
import PageHeader from '@/components/PageHeader.vue'
import FormInput from '@/components/FormInput.vue'
import ExerciseCard from '@/components/ExerciseCard.vue'
import EmptyState from '@/components/EmptyState.vue'
import BaseModal from '@/components/BaseModal.vue'

const router = useRouter()
const exercisesStore = useExercisesStore()

// --- Filter ---
const search = ref('')
const activeMuscle = ref('Všetky')
const muscleFilters = ['Všetky', ...MUSCLE_GROUPS]

// Bez diakritiky a veľkých písmen, aby "mrtvy" našlo "Mŕtvy ťah"
function normalize(text) {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

const filteredExercises = computed(() => {
  const query = normalize(search.value.trim())
  return exercisesStore.exercises.filter((exercise) => {
    const matchesMuscle = activeMuscle.value === 'Všetky' || exercise.muscle === activeMuscle.value
    const matchesSearch = normalize(exercise.name).includes(query)
    return matchesMuscle && matchesSearch
  })
})

function openExercise(id) {
  router.push({ name: 'exercise-detail', params: { slug: id } })
}

// --- Nový cvik ---
const isAddOpen = ref(false)
const newExercise = ref({ name: '', muscle: MUSCLE_GROUPS[0], equipment: EQUIPMENT[0] })
const nameError = ref('')

function openAddModal() {
  newExercise.value = { name: '', muscle: MUSCLE_GROUPS[0], equipment: EQUIPMENT[0] }
  nameError.value = ''
  isAddOpen.value = true
}

function saveExercise() {
  if (newExercise.value.name.trim().length < 2) {
    nameError.value = 'Zadaj názov cviku (aspoň 2 znaky).'
    return
  }
  const id = exercisesStore.addExercise(newExercise.value)
  isAddOpen.value = false
  openExercise(id)
}
</script>

<template>
  <section>
    <PageHeader
      eyebrow="Knižnica cvikov"
      title="Cviky"
      :description="`${exercisesStore.exercises.length} cvikov rozdelených podľa svalových partií.`"
    >
      <template #actions>
        <button class="btn btn--primary" type="button" @click="openAddModal">
          <Plus :size="18" /> Vlastný cvik
        </button>
      </template>
    </PageHeader>

    <div class="toolbar">
      <div class="toolbar__search">
        <Search class="toolbar__search-icon" :size="18" />
        <FormInput v-model="search" label="Hľadať cvik" placeholder="napr. drep" />
      </div>

      <div class="chips" role="group" aria-label="Filter podľa partie">
        <button
          v-for="muscle in muscleFilters"
          :key="muscle"
          type="button"
          class="chip"
          :class="{ 'chip--active': activeMuscle === muscle }"
          :aria-pressed="activeMuscle === muscle"
          @click="activeMuscle = muscle"
        >
          {{ muscle }}
        </button>
      </div>
    </div>

    <TransitionGroup v-if="filteredExercises.length" name="list" tag="div" class="exercise-grid">
      <ExerciseCard
        v-for="exercise in filteredExercises"
        :key="exercise.id"
        :exercise="exercise"
        @select="openExercise"
      />
    </TransitionGroup>

    <EmptyState
      v-else
      :icon="Search"
      title="Nič sme nenašli"
      description="Skús iný názov alebo filter, prípadne si pridaj vlastný cvik."
    >
      <button class="btn btn--ghost" type="button" @click="openAddModal">Pridať vlastný cvik</button>
    </EmptyState>

    <BaseModal v-model="isAddOpen" title="Vlastný cvik">
      <FormInput v-model="newExercise.name" label="Názov" placeholder="napr. Hip thrust" :error="nameError" />

      <div>
        <label class="label" for="new-muscle">Svalová partia</label>
        <select id="new-muscle" v-model="newExercise.muscle" class="field">
          <option v-for="muscle in MUSCLE_GROUPS" :key="muscle" :value="muscle">{{ muscle }}</option>
        </select>
      </div>

      <div>
        <label class="label" for="new-equipment">Vybavenie</label>
        <select id="new-equipment" v-model="newExercise.equipment" class="field">
          <option v-for="item in EQUIPMENT" :key="item" :value="item">{{ item }}</option>
        </select>
      </div>

      <template #footer>
        <button class="btn btn--ghost" type="button" @click="isAddOpen = false">Zrušiť</button>
        <button class="btn btn--primary" type="button" @click="saveExercise">Pridať cvik</button>
      </template>
    </BaseModal>
  </section>
</template>

<style scoped>
.toolbar {
  display: grid;
  gap: var(--space-4);
  margin-bottom: var(--space-5);
}

.toolbar__search {
  position: relative;
  max-width: 420px;
}

/* Ikona lupy vnútri poľa; label skryjeme vizuálne, ostane pre čítačky */
.toolbar__search :deep(.label) {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}

.toolbar__search :deep(.field) {
  padding-left: 2.5rem;
}

.toolbar__search-icon {
  position: absolute;
  top: 50%;
  left: var(--space-3);
  z-index: 1;
  transform: translateY(-50%);
  color: var(--color-text-faint);
  pointer-events: none;
}

.chips {
  display: flex;
  gap: var(--space-2);
  overflow-x: auto;
  padding-bottom: var(--space-1);
  scrollbar-width: none;
}

.chip {
  flex-shrink: 0;
  height: 34px;
  padding: 0 var(--space-4);
  background-color: var(--color-surface);
  border: 1px solid var(--color-border-strong);
  border-radius: var(--radius-full);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}

.chip:hover {
  color: var(--color-text);
}

.chip--active {
  background-color: var(--color-accent);
  border-color: var(--color-accent);
  color: var(--color-on-accent);
}

.chip--active:hover {
  color: var(--color-on-accent);
}

.exercise-grid {
  display: grid;
  gap: var(--space-3);
}

@media (min-width: 700px) {
  .exercise-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1200px) {
  .exercise-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

/* Animácia pri filtrovaní zoznamu */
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
