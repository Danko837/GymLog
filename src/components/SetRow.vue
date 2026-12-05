<script setup>
// SetRow – jeden riadok série: opakovania × váha.
// Má DVA v-modely naraz: <SetRow v-model:reps="set.reps" v-model:weight="set.weight" />
// v-model:reps = prop "reps" + udalosť "update:reps" (rovnako pre weight).
defineProps({
  index: { type: Number, required: true }, // poradie série od 0
  reps: { type: [Number, String], default: '' },
  weight: { type: [Number, String], default: '' },
})

const emit = defineEmits(['update:reps', 'update:weight', 'remove'])

// Prázdne pole posiela '', inak číslo
function toNumber(value) {
  return value === '' ? '' : Number(value)
}
</script>

<template>
  <div class="set-row">
    <span class="set-row__index num">{{ index + 1 }}</span>

    <label class="set-row__field">
      <span class="visually-hidden">Opakovania v sérii {{ index + 1 }}</span>
      <input
        class="field"
        type="number"
        inputmode="numeric"
        min="0"
        step="1"
        placeholder="0"
        :value="reps"
        @input="emit('update:reps', toNumber($event.target.value))"
      />
      <span class="set-row__unit">opak.</span>
    </label>

    <span class="set-row__times" aria-hidden="true">×</span>

    <label class="set-row__field">
      <span class="visually-hidden">Váha v sérii {{ index + 1 }}</span>
      <input
        class="field"
        type="number"
        inputmode="decimal"
        min="0"
        step="0.5"
        placeholder="0"
        :value="weight"
        @input="emit('update:weight', toNumber($event.target.value))"
      />
      <span class="set-row__unit">kg</span>
    </label>

    <button class="set-row__remove" type="button" :aria-label="`Odstrániť sériu ${index + 1}`" @click="emit('remove')">
      ×
    </button>
  </div>
</template>

<style scoped>
.set-row {
  display: grid;
  grid-template-columns: 28px 1fr auto 1fr 36px;
  align-items: center;
  gap: var(--space-2);
}

.set-row__index {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--color-text-faint);
  text-align: center;
}

.set-row__field {
  position: relative;
}

.set-row__field .field {
  padding-right: 3.25rem;
  font-variant-numeric: tabular-nums;
}

.set-row__unit {
  position: absolute;
  top: 50%;
  right: var(--space-3);
  transform: translateY(-50%);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  pointer-events: none;
}

.set-row__times {
  color: var(--color-text-faint);
}

.set-row__remove {
  width: 36px;
  height: 36px;
  background: none;
  border: none;
  border-radius: var(--radius-sm);
  font-size: var(--text-xl);
  line-height: 1;
  color: var(--color-text-faint);
  transition:
    color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.set-row__remove:hover {
  background-color: var(--color-danger-soft);
  color: var(--color-danger);
}
</style>
