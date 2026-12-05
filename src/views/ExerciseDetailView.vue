<script setup>
// Detail cviku – adresa /exercises/:slug.
// Router odovzdá slug ako prop (v trase je nastavené props: true).
import { computed, ref, watchEffect } from 'vue'
import { useRouter } from 'vue-router'
import { ArrowLeft, Dumbbell, SearchX } from '@lucide/vue'
import { useExercisesStore } from '@/stores/exercises'
import PageHeader from '@/components/PageHeader.vue'
import EmptyState from '@/components/EmptyState.vue'
import BaseModal from '@/components/BaseModal.vue'

const props = defineProps({
  slug: { type: String, required: true },
})

const router = useRouter()
const exercisesStore = useExercisesStore()

const exercise = computed(() => exercisesStore.getExercise(props.slug))
const isCustom = computed(() => exercisesStore.isCustom(props.slug))

// Titulok karty prehliadača podľa názvu cviku
watchEffect(() => {
  if (exercise.value) document.title = `${exercise.value.name} · GymLog`
})

const isDeleteOpen = ref(false)

function deleteExercise() {
  exercisesStore.removeExercise(props.slug)
  isDeleteOpen.value = false
  router.push({ name: 'exercises' })
}
</script>

<template>
  <section v-if="exercise">
    <RouterLink :to="{ name: 'exercises' }" class="back-link"><ArrowLeft :size="16" /> Knižnica cvikov</RouterLink>

    <PageHeader :eyebrow="exercise.muscle" :title="exercise.name">
      <template v-if="isCustom" #actions>
        <button class="btn btn--danger" type="button" @click="isDeleteOpen = true">Zmazať cvik</button>
      </template>
    </PageHeader>

    <dl class="facts">
      <div class="card facts__item">
        <dt class="eyebrow">Svalová partia</dt>
        <dd>{{ exercise.muscle }}</dd>
      </div>
      <div class="card facts__item">
        <dt class="eyebrow">Vybavenie</dt>
        <dd>{{ exercise.equipment }}</dd>
      </div>
      <div class="card facts__item">
        <dt class="eyebrow">Typ</dt>
        <dd>{{ isCustom ? 'Vlastný cvik' : 'Z knižnice GymLog' }}</dd>
      </div>
    </dl>

    <EmptyState
      :icon="Dumbbell"
      title="Zatiaľ bez sérií"
      description="Keď tento cvik zapíšeš v tréningu, uvidíš tu osobný rekord a históriu."
    >
      <RouterLink :to="{ name: 'workouts' }" class="btn btn--primary">Ísť na tréningy</RouterLink>
    </EmptyState>

    <BaseModal v-model="isDeleteOpen" title="Zmazať cvik?">
      <p class="text-muted">Cvik „{{ exercise.name }}“ zmizne z knižnice. Zapísané tréningy ostanú.</p>
      <template #footer>
        <button class="btn btn--ghost" type="button" @click="isDeleteOpen = false">Zrušiť</button>
        <button class="btn btn--danger" type="button" @click="deleteExercise">Zmazať</button>
      </template>
    </BaseModal>
  </section>

  <section v-else>
    <EmptyState :icon="SearchX" title="Cvik neexistuje" description="Možno bol zmazaný alebo je adresa nesprávna.">
      <RouterLink :to="{ name: 'exercises' }" class="btn btn--primary">Späť na knižnicu</RouterLink>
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

.facts {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
  gap: var(--space-3);
  margin-bottom: var(--space-5);
}

.facts__item {
  display: grid;
  gap: var(--space-1);
}

.facts__item dd {
  margin: 0;
  font-weight: 600;
}
</style>
