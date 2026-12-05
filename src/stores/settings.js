import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'
import { loadState, saveState } from '@/utils/storage'

// Predvolené hodnoty pre nového používateľa
const DEFAULTS = {
  name: '',
  calorieGoal: 2500,
  proteinGoal: 160,
  carbsGoal: 280,
  fatGoal: 80,
  weightGoal: '',
}

// Pinia store zapísaný v Composition API štýle (ako <script setup>):
// ref = stav, computed = odvodené hodnoty (getters), funkcie = akcie.
export const useSettingsStore = defineStore('settings', () => {
  // Uložené hodnoty prekryjú predvolené. Ak v budúcnosti pribudne nové
  // nastavenie, dostane hodnotu z DEFAULTS.
  const profile = ref({ ...DEFAULTS, ...loadState('settings', {}) })

  // Pri každej zmene (aj vnorenej) ulož profil do localStorage
  watch(profile, (value) => saveState('settings', value), { deep: true })

  // Kalórie vypočítané z makier: bielkoviny a sacharidy 4 kcal/g, tuky 9 kcal/g
  const macroCalories = computed(() => {
    const { proteinGoal, carbsGoal, fatGoal } = profile.value
    return Number(proteinGoal || 0) * 4 + Number(carbsGoal || 0) * 4 + Number(fatGoal || 0) * 9
  })

  // Oslovenie pre dashboard
  const displayName = computed(() => profile.value.name.trim())

  function resetSettings() {
    profile.value = { ...DEFAULTS }
  }

  return { profile, macroCalories, displayName, resetSettings }
})
