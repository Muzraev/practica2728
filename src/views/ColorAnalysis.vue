<template>
  <div class="analysis-view">
    <h1>🔍 Анализ цветов</h1>
    <p>Скоро здесь будут инструменты анализа контрастности...</p>
    <router-link to="/" class="back-link">
      ← Вернуться к генератору
    </router-link>
  </div>
</template>

<script>
export default {
  name: 'ColorAnalysis'
}
</script>

<style scoped>
.analysis-view {
  padding: 2rem;
  text-align: center;
}

.analysis-view h1 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
  color: #2c3e50;
}

.analysis-view p {
  font-size: 1.1rem;
  color: #7f8c8d;
  margin-bottom: 2rem;
}

.back-link {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background-color: #2ecc71;
  color: white;
  text-decoration: none;
  border-radius: 8px;
  transition: background-color 0.3s;
}

.back-link:hover {
  background-color: #27ae60;
}
</style>