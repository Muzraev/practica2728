<template>
  <div class="home-view">
    <h1>🎨 Генератор цветовых палитр</h1>
    <p>Добро пожаловать! Создавайте красивые цветовые схемы.</p>
    
    <div class="quick-actions">
      <router-link to="/" class="action-button">
        🎲 Случайная палитра
      </router-link>
      <router-link to="/library" class="action-button">
        📚 Мои палитры
      </router-link>
      <router-link to="/analysis" class="action-button">
        🔍 Анализ цветов
      </router-link>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.home-view {
  padding: 2rem;
  text-align: center;
}

.home-view h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.home-view p {
  font-size: 1.1rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.quick-actions {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-width: 300px;
  margin: 0 auto;
}

@media (min-width: 768px) {
  .quick-actions {
    flex-direction: row;
    max-width: 100%;
  }
}

.action-button {
  padding: 1rem 1.5rem;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  text-decoration: none;
  border-radius: 12px;
  font-weight: bold;
  transition: transform 0.3s, box-shadow 0.3s;
  text-align: center;
}

.action-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
}
</style>