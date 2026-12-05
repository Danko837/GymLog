// Výpočty nad tréningom. Čisté funkcie: dostanú dáta, vrátia výsledok, nič nemenia.
//
// Tvar tréningu:
// {
//   id, name, date: '2026-12-05',
//   exercises: [ { exerciseId: 'drep', sets: [ { reps: 8, weight: 100 }, ... ] } ]
// }

// Objem série = opakovania × váha (napr. 8 × 100 kg = 800 kg)
export function setVolume(set) {
  return Number(set.reps || 0) * Number(set.weight || 0)
}

// Objem jedného cviku v tréningu = súčet objemov jeho sérií
export function exerciseVolume(sets) {
  return sets.reduce((sum, set) => sum + setVolume(set), 0)
}

// Celkový objem tréningu
export function workoutVolume(workout) {
  return workout.exercises.reduce((sum, item) => sum + exerciseVolume(item.sets), 0)
}

// Počet sérií v tréningu
export function workoutSetCount(workout) {
  return workout.exercises.reduce((sum, item) => sum + item.sets.length, 0)
}

// Najlepšia séria = najvyššia váha; pri rovnakej váhe viac opakovaní
export function bestSet(sets) {
  return sets.reduce((best, set) => {
    if (!best) return set
    if (set.weight > best.weight) return set
    if (set.weight === best.weight && set.reps > best.reps) return set
    return best
  }, null)
}
