import { createApp } from 'vue'
import { createPinia } from 'pinia'

// Fonty sú súčasťou projektu (npm balíčky), nesťahujú sa z Google Fonts
import '@fontsource-variable/archivo'
import '@fontsource/barlow-condensed/600.css'
import '@fontsource/barlow-condensed/700.css'

// Globálny dizajnový systém
import './assets/main.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

app.use(createPinia())
app.use(router)

app.mount('#app')
