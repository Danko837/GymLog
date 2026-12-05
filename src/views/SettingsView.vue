<script setup>
// Settings – zatiaľ ukážka komponentov FormInput (v-model) a BaseModal.
// V kroku 9 sa hodnoty napoja na settings store a budú sa ukladať do localStorage.
import { ref } from 'vue'
import PageHeader from '@/components/PageHeader.vue'
import FormInput from '@/components/FormInput.vue'
import BaseModal from '@/components/BaseModal.vue'

const name = ref('')
const calorieGoal = ref(2500)
const isResetOpen = ref(false)

function confirmReset() {
  // Skutočné mazanie dát doplníme spolu so stores
  isResetOpen.value = false
}
</script>

<template>
  <section>
    <PageHeader eyebrow="Profil a ciele" title="Nastavenia" description="Tvoje meno a denné ciele." />

    <div class="settings">
      <div class="card settings__card">
        <h2 class="settings__title">Profil</h2>
        <FormInput v-model="name" label="Meno" placeholder="Ako ťa máme oslovovať?" />
        <FormInput v-model="calorieGoal" label="Denný cieľ kalórií" type="number" unit="kcal" min="0" step="50" />
        <p class="text-muted settings__preview">
          {{ name ? `Ahoj, ${name}!` : 'Ahoj!' }} Cieľ: <span class="num">{{ calorieGoal || 0 }}</span> kcal denne.
        </p>
      </div>

      <div class="card settings__card settings__card--danger">
        <h2 class="settings__title">Dáta</h2>
        <p class="text-muted">Vymaže všetky tréningy, jedlá a záznamy hmotnosti z tohto prehliadača.</p>
        <div>
          <button class="btn btn--danger" type="button" @click="isResetOpen = true">Vymazať všetky dáta</button>
        </div>
      </div>
    </div>

    <BaseModal v-model="isResetOpen" title="Vymazať všetky dáta?">
      <p class="text-muted">Táto akcia sa nedá vrátiť späť.</p>
      <template #footer>
        <button class="btn btn--ghost" type="button" @click="isResetOpen = false">Zrušiť</button>
        <button class="btn btn--danger" type="button" @click="confirmReset">Vymazať</button>
      </template>
    </BaseModal>
  </section>
</template>

<style scoped>
.settings {
  display: grid;
  gap: var(--space-4);
  max-width: 640px;
}

.settings__card {
  display: grid;
  gap: var(--space-4);
}

.settings__card--danger {
  border-color: var(--color-danger-soft);
}

.settings__title {
  font-size: var(--text-lg);
}

.settings__preview {
  font-size: var(--text-sm);
}
</style>
