import '@/services/storage.js' // fills localStorage with the sample data on the first visit
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/styles/variables.css'
import './assets/styles/main.css'

const app = createApp(App)

app.use(router)

app.mount('#app')
