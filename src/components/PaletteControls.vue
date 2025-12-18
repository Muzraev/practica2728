<template>
  <div class="controls-container">
    <h2 class="section-title">Управление палитрой</h2>
    
    <div class="controls-grid">
      <div class="control-group">
        <label>Количество цветов:</label>
        <select 
          :value="colorCount" 
          @change="$emit('update:color-count', parseInt($event.target.value))"
          class="control-select"
        >
          <option value="3">3 цвета</option>
          <option value="5">5 цветов</option>
          <option value="7">7 цветов</option>
        </select>
      </div>
      
      <div class="control-group">
        <label>Формат отображения:</label>
        <div class="format-buttons">
          <button
            :class="{ active: colorFormat === 'hex' }"
            @click="$emit('update:color-format', 'hex')"
            class="format-button"
          >
            HEX
          </button>
          <button
            :class="{ active: colorFormat === 'rgb' }"
            @click="$emit('update:color-format', 'rgb')"
            class="format-button"
          >
            RGB
          </button>
        </div>
      </div>
      
      <div class="control-group">
        <label>Закрепленные цвета:</label>
        <div class="pinned-colors">
          <div
            v-for="(color, index) in pinnedColors"
            :key="index"
            class="pinned-color"
            :style="{ backgroundColor: color }"
            :title="color"
          ></div>
          <div
            v-if="pinnedColors.length === 0"
            class="no-pinned"
          >
            Нет закрепленных
          </div>
        </div>
        <button
          v-if="pinnedColors.length > 0"
          @click="$emit('clear-pinned')"
          class="clear-button"
        >
          Очистить закрепленные
        </button>
      </div>
    </div>
    
    <div class="action-buttons">
      <button @click="$emit('generate')" class="generate-button">
        🎲 Случайная палитра
      </button>
      <button @click="savePalette" class="save-button">
        💾 Сохранить палитру
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PaletteControls',
  props: {
    colorCount: {
      type: Number,
      default: 5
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
  emits: ['update:color-count', 'update:color-format', 'generate', 'clear-pinned'],
  setup() {
    const savePalette = () => {
      alert('Палитра сохранена! (В следующей практике добавим сохранение в коллекции)')
    }

    return {
      savePalette
    }
  }
}
</script>

<style scoped>
.controls-container {
  background-color: white;
  border-radius: 12px;
  padding: 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.section-title {
  margin-bottom: 1.5rem;
  color: #333;
  font-size: 1.5rem;
}

.controls-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-bottom: 1.5rem;
}

.control-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.control-group label {
  font-weight: 600;
  color: #555;
}

.control-select {
  padding: 0.5rem;
  border: 2px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.control-select:focus {
  outline: none;
  border-color: #667eea;
}

.format-buttons {
  display: flex;
  gap: 0.5rem;
}

.format-button {
  flex: 1;
  padding: 0.5rem 1rem;
  border: 2px solid #ddd;
  background-color: white;
  border-radius: 6px;
  cursor: pointer;
  transition: all 0.3s;
}

.format-button.active {
  background-color: #667eea;
  color: white;
  border-color: #667eea;
}

.format-button:hover:not(.active) {
  background-color: #f0f0f0;
}

.pinned-colors {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 0.5rem;
}

.pinned-color {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
}

.no-pinned {
  color: #999;
  font-style: italic;
}

.clear-button {
  padding: 0.25rem 0.75rem;
  background-color: #ff6b6b;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: background-color 0.3s;
}

.clear-button:hover {
  background-color: #ff5252;
}

.action-buttons {
  display: flex;
  gap: 1rem;
  justify-content: center;
}

.generate-button,
.save-button {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.generate-button {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
}

.save-button {
  background-color: #28a745;
  color: white;
}

.generate-button:hover,
.save-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.15);
}
</style>