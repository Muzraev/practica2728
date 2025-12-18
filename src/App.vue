<template>
  <div id="app">
    <!-- Навигационная панель -->
    <NavBar />
    
    <!-- Основной контент -->
    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>
    
    <!-- Уведомления -->
    <Notification />
    
    <!-- Футер -->
    <footer class="app-footer">
      <div class="footer-content">
        <p>Vue 3 Palette Generator • Практика 28</p>
        <p class="footer-links">
          <router-link to="/" class="footer-link">Главная</router-link> |
          <router-link to="/library" class="footer-link">Библиотека</router-link> |
          <router-link to="/analysis" class="footer-link">Анализ</router-link> |
          <a href="https://github.com/astafiev-rustam/frontend-and-backend-development" 
             target="_blank" class="footer-link">GitHub</a>
        </p>
      </div>
    </footer>
  </div>
</template>

<script>
import { ref, provide } from 'vue'
import NavBar from './components/common/NavBar.vue'
import Notification from './components/common/Notification.vue'

export default {
  name: 'App',
  components: {
    NavBar,
    Notification
  },
  setup() {
    // Глобальное состояние приложения
    const currentPalette = ref([])
    const savedPalettes = ref([])
    const notifications = ref([])
    const userPreferences = ref({
      defaultColorCount: 5,
      defaultFormat: 'hex',
      autoSave: true,
      theme: 'light'
    })

    // Добавление уведомления
    const addNotification = (message, type = 'info') => {
      const id = Date.now()
      notifications.value.push({
        id,
        message,
        type,
        timestamp: new Date()
      })
      
      // Автоматическое удаление через 5 секунд
      setTimeout(() => {
        removeNotification(id)
      }, 5000)
    }

    // Удаление уведомления
    const removeNotification = (id) => {
      const index = notifications.value.findIndex(n => n.id === id)
      if (index !== -1) {
        notifications.value.splice(index, 1)
      }
    }

    // Сохранение палитры
    const savePalette = (palette) => {
      const newPalette = {
        id: Date.now(),
        ...palette,
        createdAt: new Date().toISOString(),
        isFavorite: false
      }
      
      savedPalettes.value.unshift(newPalette)
      saveToLocalStorage()
      addNotification('Палитра сохранена в библиотеку', 'success')
      return newPalette
    }

    // Удаление палитры
    const deletePalette = (id) => {
      const index = savedPalettes.value.findIndex(p => p.id === id)
      if (index !== -1) {
        savedPalettes.value.splice(index, 1)
        saveToLocalStorage()
        addNotification('Палитра удалена', 'warning')
      }
    }

    // Сохранение в localStorage
    const saveToLocalStorage = () => {
      localStorage.setItem('savedPalettes', JSON.stringify(savedPalettes.value))
      localStorage.setItem('userPreferences', JSON.stringify(userPreferences.value))
    }

    // Загрузка из localStorage
    const loadFromLocalStorage = () => {
      const saved = localStorage.getItem('savedPalettes')
      const prefs = localStorage.getItem('userPreferences')
      
      if (saved) {
        savedPalettes.value = JSON.parse(saved)
      }
      
      if (prefs) {
        userPreferences.value = JSON.parse(prefs)
      }
    }

    // Предоставляем глобальные методы и состояние
    provide('app', {
      currentPalette,
      savedPalettes,
      userPreferences,
      addNotification,
      removeNotification,
      savePalette,
      deletePalette,
      loadFromLocalStorage,
      saveToLocalStorage
    })

    return {
      currentPalette,
      savedPalettes,
      userPreferences
    }
  },
  mounted() {
    this.loadFromLocalStorage()
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f5f5f5;
  color: #333;
  line-height: 1.6;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  width: 100%;
}

/* Анимации переходов */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Футер */
.app-footer {
  background-color: #2c3e50;
  color: #ecf0f1;
  padding: 1.5rem;
  margin-top: auto;
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  text-align: center;
}

.footer-links {
  margin-top: 0.5rem;
}

.footer-link {
  color: #3498db;
  text-decoration: none;
  margin: 0 0.5rem;
  transition: color 0.3s;
}

.footer-link:hover {
  color: #1abc9c;
  text-decoration: underline;
}
</style>