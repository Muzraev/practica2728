<template>
  <div class="preview-container">
    <div class="preview-header">
      <h2 class="section-title">Превью палитры</h2>
      <button
        @click="$emit('toggle-dark-mode')"
        class="theme-toggle"
      >
        {{ isDarkMode ? '🌙 Тёмная тема' : '☀️ Светлая тема' }}
      </button>
    </div>
    
    <div class="preview-content" :class="{ dark: isDarkMode }">
      <div class="preview-card">
        <div class="preview-header" :style="{ backgroundColor: colors[0] || '#667eea' }">
          <h3>Заголовок страницы</h3>
          <p>Подзаголовок с описанием</p>
        </div>
        
        <div class="preview-body">
          <button class="preview-button" :style="{ 
            backgroundColor: colors[1] || '#764ba2',
            color: getContrastColor(colors[1] || '#764ba2')
          }">
            Основная кнопка
          </button>
          
          <button class="preview-button secondary" :style="{ 
            backgroundColor: colors[2] || '#f8f9fa',
            color: colors[1] || '#764ba2',
            borderColor: colors[1] || '#764ba2'
          }">
            Вторичная кнопка
          </button>
          
          <div class="preview-card-item" :style="{ 
            backgroundColor: colors[3] || '#ffffff',
            borderColor: colors[0] || '#667eea'
          }">
            <h4>Карточка элемента</h4>
            <p>Текст карточки с описанием контента</p>
          </div>
          
          <div class="preview-alert" :style="{ 
            backgroundColor: colors[4] || '#d4edda',
            color: getContrastColor(colors[4] || '#d4edda')
          }">
            ⓘ Информационное сообщение
          </div>
        </div>
        
        <div class="preview-footer" :style="{ backgroundColor: colors[0] || '#667eea' }">
          <p>Футер страницы</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { isColorLight } from '../utils/colorUtils'

export default {
  name: 'PalettePreview',
  props: {
    colors: {
      type: Array,
      default: () => []
    },
    isDarkMode: {
      type: Boolean,
      default: false
    }
  },
  emits: ['toggle-dark-mode'],
  setup() {
    // Получение контрастного цвета для текста
    const getContrastColor = (backgroundColor) => {
      return isColorLight(backgroundColor) ? '#333' : '#fff'
    }

    return {
      getContrastColor
    }
  }
}
</script>

<style scoped>
.preview-container {
  background-color: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.preview-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-title {
  color: #333;
  font-size: 1.5rem;
}

.theme-toggle {
  padding: 0.5rem 1rem;
  background-color: #f0f0f0;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.theme-toggle:hover {
  background-color: #e0e0e0;
}

.preview-content {
  border-radius: 8px;
  overflow: hidden;
  transition: background-color 0.3s;
}

.preview-content.dark {
  background-color: #333;
}

.preview-card {
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.preview-header {
  padding: 1.5rem;
  color: white;
}

.preview-header h3 {
  margin: 0 0 0.5rem 0;
  font-size: 1.5rem;
}

.preview-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
  background-color: #f8f9fa;
}

.preview-content.dark .preview-body {
  background-color: #444;
  color: white;
}

.preview-button {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: opacity 0.3s;
}

.preview-button:hover {
  opacity: 0.9;
}

.preview-button.secondary {
  background-color: transparent;
  border: 2px solid;
}

.preview-card-item {
  padding: 1rem;
  border: 2px solid;
  border-radius: 6px;
  background-color: white;
}

.preview-content.dark .preview-card-item {
  background-color: #555;
  color: white;
}

.preview-card-item h4 {
  margin: 0 0 0.5rem 0;
  font-size: 1.2rem;
}

.preview-alert {
  padding: 1rem;
  border-radius: 6px;
  font-size: 0.9rem;
}

.preview-footer {
  padding: 1rem;
  text-align: center;
  color: white;
}
</style>