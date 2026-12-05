import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { DEFAULT_EXERCISES } from '@/data/exercises'
import { loadState, saveState } from '@/utils/storage'

// Z názvu cviku vytvorí slug do URL: "Tlaky s jednoručkami" → "tlaky-s-jednoruckami"
function slugify(text) {
  return text
    .normalize('NFD') // rozloží "č" na "c" + mäkčeň
    .replace(/[̀-ͯ]/g, '') // odstráni diakritiku
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-') // všetko okrem písmen a číslic → pomlčka
    .replace(/^-+|-+$/g, '') // pomlčky na začiatku a konci preč
}

export const useExercisesStore = defineStore('exercises', () => {
  // Do localStorage ukladáme iba vlastné cviky. Predvolené sú v kóde.
  const customExercises = ref(loadState('custom-exercises', []))

  watch(customExercises, (value) => saveState('custom-exercises', value), { deep: true })

  // Celá knižnica = predvolené + vlastné, zoradené podľa abecedy
  const exercises = computed(() =>
    [...DEFAULT_EXERCISES, ...customExercises.value].sort((a, b) => a.name.localeCompare(b.name, 'sk')),
  )

  function getExercise(id) {
    return exercises.value.find((exercise) => exercise.id === id)
  }

  function isCustom(id) {
    return customExercises.value.some((exercise) => exercise.id === id)
  }

  // Pridá vlastný cvik a vráti jeho id (slug)
  function addExercise({ name, muscle, equipment }) {
    const base = slugify(name) || 'cvik'
    let id = base
    let counter = 2
    // Ak slug už existuje, pridáme číslo: "drep-2"
    while (getExercise(id)) {
      id = `${base}-${counter}`
      counter++
    }
    customExercises.value.push({ id, name: name.trim(), muscle, equipment, custom: true })
    return id
  }

  function removeExercise(id) {
    customExercises.value = customExercises.value.filter((exercise) => exercise.id !== id)
  }

  return { exercises, getExercise, isCustom, addExercise, removeExercise }
})
