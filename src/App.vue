<script setup>
// Koreňový komponent. <RouterView> vykreslí stránku podľa aktuálnej URL.
</script>

<template>
  <main class="app-main">
    <!-- v-slot nám dá komponent stránky, aby sme ho mohli obaliť animáciou -->
    <RouterView v-slot="{ Component }">
      <Transition name="page" mode="out-in">
        <component :is="Component" />
      </Transition>
    </RouterView>
  </main>
</template>

<style scoped>
.app-main {
  max-width: var(--content-max-width);
  margin: 0 auto;
  padding: var(--space-5) var(--space-4);
}

@media (min-width: 900px) {
  .app-main {
    padding: var(--space-7) var(--space-6);
  }
}

/* Prechod medzi stránkami: stará zmizne, nová jemne vyjde zdola */
.page-enter-active,
.page-leave-active {
  transition:
    opacity var(--duration-base) var(--ease-out),
    transform var(--duration-base) var(--ease-out);
}

.page-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.page-leave-to {
  opacity: 0;
}
</style>
