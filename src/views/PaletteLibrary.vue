<template>
  <div class="library-view">
    <h1>📚 Библиотека палитр</h1>
    <p>Скоро здесь будут ваши сохраненные палитры...</p>
    <router-link to="/" class="back-link">
      ← Вернуться к генератору
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'PaletteLibrary'
}
</script>

<style scoped>
.library-view {
  padding: 2rem;
  text-align: center;
}

.library-view h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.library-view p {
  font-size: 1.1rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.back-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #3498db;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background-color 0.3s;
}

.back-link:hover {
  background-color: #2980b9;
}
</style>