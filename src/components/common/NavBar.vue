<template>
  <nav class="navbar">
    <div class="navbar-container">
      <!-- Логотип -->
      <router-link to="/" class="navbar-brand">
        <div class="logo">
          🎨
        </div>
        <span class="brand-text">Palette Generator</span>
      </router-link>
      
      <!-- Навигационные ссылки -->
      <div class="navbar-links">
        <router-link 
          to="/" 
          class="nav-link"
          :class="{ active: $route.path === '/' }"
        >
          <span class="nav-icon">🏠</span>
          <span class="nav-text">Генератор</span>
        </router-link>
        
        <router-link 
          to="/library" 
          class="nav-link"
          :class="{ active: $route.path === '/library' }"
        >
          <span class="nav-icon">📚</span>
          <span class="nav-text">Библиотека</span>
        </router-link>
        
        <router-link 
          to="/analysis" 
          class="nav-link"
          :class="{ active: $route.path === '/analysis' }"
        >
          <span class="nav-icon">🔍</span>
          <span class="nav-text">Анализ</span>
        </router-link>
      </div>
    </div>
  </nav>
</template>

<script>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  name: 'NavBar',
  setup() {
    const route = useRoute()
    const isMobileMenuOpen = ref(false)
    
    return {
      isMobileMenuOpen,
      route
    }
  }
}
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.navbar-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.navbar-brand {
  display: flex;
  align-items: center;
  text-decoration: none;
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
}

.logo {
  font-size: 2rem;
  margin-right: 0.5rem;
}

.brand-text {
  display: none;
}

@media (min-width: 768px) {
  .brand-text {
    display: inline;
  }
}

.navbar-links {
  display: flex;
  gap: 1rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  text-decoration: none;
  color: rgba(255, 255, 255, 0.9);
  border-radius: 8px;
  transition: all 0.3s;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: white;
}

.nav-link.active {
  background-color: rgba(255, 255, 255, 0.2);
  color: white;
}

.nav-icon {
  font-size: 1.2rem;
}

.nav-text {
  display: none;
}

@media (min-width: 768px) {
  .nav-text {
    display: inline;
  }
}
</style>