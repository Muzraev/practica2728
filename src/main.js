import { createApp } from 'vue'
import App from './App.vue'
import router from './router'

// Создаем приложение
const app = createApp(App)

// Используем роутер
app.use(router)

// Монтируем приложение
app.mount('#app')