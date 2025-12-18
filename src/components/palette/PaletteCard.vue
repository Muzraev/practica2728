<template>
  <div class="palette-card">
    <div class="card-header">
      <h3 class="palette-name">{{ palette.name }}</h3>
      <div class="card-actions">
        <button 
          @click="$emit('toggle-favorite', palette)"
          class="action-button favorite"
          :title="palette.isFavorite ? 'Удалить из избранного' : 'Добавить в избранное'"
        >
          {{ palette.isFavorite ? '⭐' : '☆' }}
        </button>
        <div class="dropdown">
          <button class="action-button more">⋮</button>
          <div class="dropdown-menu">
            <button @click="$emit('edit', palette)" class="dropdown-item">
              ✏️ Редактировать
            </button>
            <button @click="$emit('duplicate', palette)" class="dropdown-item">
              📝 Дублировать
            </button>
            <button @click="$emit('export', palette)" class="dropdown-item">
              📤 Экспорт
            </button>
            <div class="dropdown-divider"></div>
            <button @click="$emit('delete', palette)" class="dropdown-item delete">
              🗑️ Удалить
            </button>
          </div>
        </div>
      </div>
    </div>
    
    <div class="palette-colors">
      <div 
        v-for="(color, index) in palette.colors" 
        :key="index"
        class="palette-color"
        :style="{ backgroundColor: color }"
        :title="color"
        @click="copyColor(color)"
      >
        <span class="color-hex">{{ color }}</span>
      </div>
    </div>
    
    <div class="card-footer">
      <div class="palette-info">
        <span class="info-item">
          <span class="info-label">Тип:</span>
          {{ palette.type || 'Случайная' }}
        </span>
        <span class="info-item">
          <span class="info-label">Цветов:</span>
          {{ palette.colors.length }}
        </span>
        <span class="info-item">
          <span class="info-label">Создана:</span>
          {{ formatDate(palette.createdAt) }}
        </span>
      </div>
    </div>
  </div>
</template>

<script>
import { inject } from 'vue'

export default {
  name: 'PaletteCard',
  props: {
    palette: {
      type: Object,
      required: true
    }
  },
  emits: ['edit', 'delete', 'toggle-favorite', 'duplicate', 'export'],
  setup() {
    const app = inject('app')
    
    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'short',
        year: 'numeric'
      })
    }
    
    const copyColor = async (color) => {
      try {
        await navigator.clipboard.writeText(color)
        app.addNotification(`Цвет ${color} скопирован`, 'success')
      } catch (err) {
        console.error('Ошибка копирования:', err)
      }
    }
    
    return {
      formatDate,
      copyColor
    }
  }
}
</script>

<style scoped>
.palette-card {
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  display: flex;
  flex-direction: column;
}

.palette-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 1.5rem;
  background-color: #f8f9fa;
  border-bottom: 1px solid #eee;
}

.palette-name {
  font-size: 1.2rem;
  font-weight: 600;
  color: #2c3e50;
  margin: 0;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 70%;
}

.card-actions {
  display: flex;
  gap: 0.5rem;
}

.action-button {
  width: 32px;
  height: 32px;
  border: none;
  border-radius: 6px;
  background-color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  font-size: 1rem;
}

.action-button.favorite:hover {
  background-color: #fff3cd;
  color: #ffc107;
}

.action-button.more:hover {
  background-color: #e9ecef;
}

.dropdown {
  position: relative;
}

.dropdown-menu {
  position: absolute;
  top: 100%;
  right: 0;
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  min-width: 160px;
  z-index: 1000;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-10px);
  transition: all 0.3s;
}

.dropdown:hover .dropdown-menu {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.dropdown-item {
  width: 100%;
  padding: 0.75rem 1rem;
  border: none;
  background: none;
  text-align: left;
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: background-color 0.3s;
}

.dropdown-item:hover {
  background-color: #f8f9fa;
}

.dropdown-item.delete {
  color: #e74c3c;
}

.dropdown-divider {
  height: 1px;
  background-color: #eee;
  margin: 0.25rem 0;
}

.palette-colors {
  display: flex;
  height: 100px;
}

.palette-color {
  flex: 1;
  position: relative;
  cursor: pointer;
  transition: transform 0.3s;
}

.palette-color:hover {
  transform: scale(1.05);
  z-index: 1;
}

.palette-color:hover .color-hex {
  opacity: 1;
}

.color-hex {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 0.25rem;
  background-color: rgba(0, 0, 0, 0.7);
  color: white;
  font-family: 'Courier New', monospace;
  font-size: 0.75rem;
  text-align: center;
  opacity: 0;
  transition: opacity 0.3s;
}

.card-footer {
  padding: 1rem 1.5rem;
  background-color: #f8f9fa;
  border-top: 1px solid #eee;
}

.palette-info {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  font-size: 0.85rem;
}

.info-item {
  display: flex;
  gap: 0.25rem;
}

.info-label {
  color: #7f8c8d;
  font-weight: 500;
}
</style>