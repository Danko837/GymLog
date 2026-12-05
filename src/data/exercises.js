// Predvolená knižnica cvikov.
// "id" je zároveň slug do URL (/exercises/bench-press), preto je bez diakritiky a medzier.

export const MUSCLE_GROUPS = ['Hrudník', 'Chrbát', 'Nohy', 'Ramená', 'Ruky', 'Core']

export const EQUIPMENT = ['Veľká činka', 'Jednoručky', 'Stroj', 'Kladka', 'Vlastná váha']

export const DEFAULT_EXERCISES = [
  // Hrudník
  { id: 'bench-press', name: 'Bench press', muscle: 'Hrudník', equipment: 'Veľká činka' },
  { id: 'sikmy-bench-press', name: 'Šikmý bench press', muscle: 'Hrudník', equipment: 'Veľká činka' },
  { id: 'tlaky-s-jednoruckami', name: 'Tlaky s jednoručkami', muscle: 'Hrudník', equipment: 'Jednoručky' },
  { id: 'rozpazovanie-na-kladke', name: 'Rozpažovanie na kladke', muscle: 'Hrudník', equipment: 'Kladka' },
  { id: 'dipy', name: 'Dipy', muscle: 'Hrudník', equipment: 'Vlastná váha' },

  // Chrbát
  { id: 'mrtvy-tah', name: 'Mŕtvy ťah', muscle: 'Chrbát', equipment: 'Veľká činka' },
  { id: 'zhyby', name: 'Zhyby', muscle: 'Chrbát', equipment: 'Vlastná váha' },
  { id: 'pritahy-v-predklone', name: 'Príťahy v predklone', muscle: 'Chrbát', equipment: 'Veľká činka' },
  { id: 'stahovanie-kladky', name: 'Sťahovanie hornej kladky', muscle: 'Chrbát', equipment: 'Kladka' },
  { id: 'veslovanie-na-kladke', name: 'Veslovanie na kladke', muscle: 'Chrbát', equipment: 'Kladka' },

  // Nohy
  { id: 'drep', name: 'Drep', muscle: 'Nohy', equipment: 'Veľká činka' },
  { id: 'leg-press', name: 'Leg press', muscle: 'Nohy', equipment: 'Stroj' },
  { id: 'rumunsky-mrtvy-tah', name: 'Rumunský mŕtvy ťah', muscle: 'Nohy', equipment: 'Veľká činka' },
  { id: 'vypady', name: 'Výpady', muscle: 'Nohy', equipment: 'Jednoručky' },
  { id: 'predkopavanie', name: 'Predkopávanie', muscle: 'Nohy', equipment: 'Stroj' },
  { id: 'zakopavanie', name: 'Zakopávanie', muscle: 'Nohy', equipment: 'Stroj' },

  // Ramená
  { id: 'tlaky-nad-hlavu', name: 'Tlaky nad hlavu', muscle: 'Ramená', equipment: 'Veľká činka' },
  { id: 'upazovanie', name: 'Upažovanie', muscle: 'Ramená', equipment: 'Jednoručky' },
  { id: 'face-pull', name: 'Face pull', muscle: 'Ramená', equipment: 'Kladka' },

  // Ruky
  { id: 'bicepsovy-zdvih', name: 'Bicepsový zdvih', muscle: 'Ruky', equipment: 'Veľká činka' },
  { id: 'kladivove-zdvihy', name: 'Kladivové zdvihy', muscle: 'Ruky', equipment: 'Jednoručky' },
  { id: 'tricepsove-stahovanie', name: 'Tricepsové sťahovanie', muscle: 'Ruky', equipment: 'Kladka' },
  { id: 'francuzsky-tlak', name: 'Francúzsky tlak', muscle: 'Ruky', equipment: 'Veľká činka' },

  // Core
  { id: 'plank', name: 'Plank', muscle: 'Core', equipment: 'Vlastná váha' },
  { id: 'zdvihy-noh-vo-vise', name: 'Zdvihy nôh vo vise', muscle: 'Core', equipment: 'Vlastná váha' },
]
