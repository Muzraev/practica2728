<template>
  <div class="color-palette-container">
    <h2 class="section-title">Цветовая палитра</h2>
    
    <div v-if="colors.length === 0" class="empty-state">
      <p>Палитра пуста. Сгенерируйте цвета!</p>
    </div>
    
    <div v-else class="color-grid">
      <div
        v-for="(color, index) in colors"
        :key="index"
        class="color-card"
        :style="{ backgroundColor: color }"
        @click="handleColorClick(color)"
      >
        <div class="color-card-content" :class="{ 'text-dark': isColorDark(color), 'text-light': !isColorDark(color) }">
          <span class="color-value">
            {{ getFormattedColor(color) }}
          </span>
          <button
            class="pin-button"
            @click.stop="togglePin(color)"
            :title="isPinned(color) ? 'Открепить' : 'Закрепить'"
          >
            {{ isPinned(color) ? '📌' : '📍' }}
          </button>
        </div>
        
        <div class="color-card-overlay" :class="{ pinned: isPinned(color) }">
          {{ isPinned(color) ? 'Закреплен' : 'Нажмите для копирования' }}
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { computed } from 'vue'
import { hexToRgb, isColorLight, copyToClipboard } from '../utils/colorUtils'

export default {
  name: 'ColorPalette',
  props: {
    colors: {
      type: Array,
      required: true,
      default: () => []
    },
    colorFormat: {
      type: String,
      default: 'hex'
    },
    pinnedColors: {
      type: Array,
      default: () => []
    }
  },
  emits: ['pin-color', 'copy-color'],
  setup(props, { emit }) {
    // Проверка, темный ли цвет
    const isColorDark = (color) => {
      return !isColorLight(color)
    }

    // Проверка, закреплен ли цвет
    const isPinned = (color) => {
      return props.pinnedColors.includes(color)
    }

    // Получение цвета в нужном формате
    const getFormattedColor = (color) => {
      if (props.colorFormat === 'rgb') {
        return hexToRgb(color)
      }
      return color.toUpperCase()
    }

    // Обработка клика по цвету
    const handleColorClick = async (color) => {
      const formattedColor = getFormattedColor(color)
      await copyToClipboard(formattedColor)
      emit('copy-color', formattedColor)
    }

    // Закрепление/открепление цвета
    const togglePin = (color) => {
      emit('pin-color', color)
    }

    return {
      isColorDark,
      isPinned,
      getFormattedColor,
      handleColorClick,
      togglePin
    }
  }
}
</script>

<style scoped>
.color-palette-container {
  margin-bottom: 3rem;
}

.section-title {
  margin-bottom: 1.5rem;
  color: #333;
  font-size: 1.8rem;
}

.empty-state {
  text-align: center;
  padding: 3rem;
  background-color: #f8f9fa;
  border-radius: 12px;
  color: #666;
}

.color-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
  gap: 1rem;
}

.color-card {
  height: 180px;
  border-radius: 12px;
  overflow: hidden;
  cursor: pointer;
  position: relative;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.color-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.color-card-content {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1rem;
  background: rgba(0, 0, 0, 0.3);
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.color-value {
  font-family: 'Courier New', monospace;
  font-weight: bold;
  font-size: 0.9rem;
}

.text-dark {
  color: #333;
}

.text-light {
  color: white;
}

.pin-button {
  background: none;
  border: none;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 4px;
  border-radius: 50%;
  transition: background-color 0.2s;
}

.pin-button:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.color-card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
  font-size: 0.9rem;
  text-align: center;
  padding: 1rem;
}

.color-card:hover .color-card-overlay {
  opacity: 1;
}

.color-card-overlay.pinned {
  background: rgba(40, 167, 69, 0.8);
}
</style>