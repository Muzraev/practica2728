<template>
  <div class="notifications-container">
    <transition-group name="notification" tag="div" class="notifications-list">
      <div 
        v-for="notification in notifications" 
        :key="notification.id"
        class="notification-item"
        :class="notification.type"
        @click="removeNotification(notification.id)"
      >
        <div class="notification-content">
          <div class="notification-icon">
            <span v-if="notification.type === 'success'">✅</span>
            <span v-else-if="notification.type === 'error'">❌</span>
            <span v-else-if="notification.type === 'warning'">⚠️</span>
            <span v-else>ℹ️</span>
          </div>
          <div class="notification-text">
            {{ notification.message }}
          </div>
          <button 
            class="notification-close"
            @click.stop="removeNotification(notification.id)"
          >
            ×
          </button>
        </div>
        <div 
          v-if="notification.duration > 0" 
          class="notification-progress"
          :style="{ animationDuration: `${notification.duration}ms` }"
        ></div>
      </div>
    </transition-group>
  </div>
</template>

<script>
import { inject, computed } from 'vue'

export default {
  name: 'Notification',
  
  setup() {
    const app = inject('app', {})
    
    const notifications = computed(() => {
      return app.notifications?.value || []
    })
    
    const removeNotification = (id) => {
      if (app.removeNotification) {
        app.removeNotification(id)
      }
    }
    
    return {
      notifications,
      removeNotification
    }
  }
}
</script>

<style scoped>
.notifications-container {
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 10px;
  max-width: 400px;
}

.notifications-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.notification-item {
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.3s, opacity 0.3s;
}

.notification-item:hover {
  transform: translateX(-5px);
}

.notification-item.success {
  border-left: 4px solid #2ecc71;
}

.notification-item.error {
  border-left: 4px solid #e74c3c;
}

.notification-item.warning {
  border-left: 4px solid #f39c12;
}

.notification-item.info {
  border-left: 4px solid #3498db;
}

.notification-content {
  display: flex;
  align-items: center;
  padding: 15px;
  gap: 10px;
}

.notification-icon {
  font-size: 1.2rem;
  flex-shrink: 0;
}

.notification-text {
  flex: 1;
  font-size: 0.95rem;
  line-height: 1.4;
  color: #333;
}

.notification-close {
  background: none;
  border: none;
  font-size: 1.5rem;
  line-height: 1;
  color: #95a5a6;
  cursor: pointer;
  padding: 0;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  transition: background-color 0.3s, color 0.3s;
}

.notification-close:hover {
  background-color: #ecf0f1;
  color: #7f8c8d;
}

.notification-progress {
  height: 3px;
  background: linear-gradient(90deg, #3498db, #2ecc71);
  animation: progressBar linear forwards;
}

@keyframes progressBar {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}

/* Анимации появления/исчезновения */
.notification-enter-active,
.notification-leave-active {
  transition: all 0.5s ease;
}

.notification-enter-from {
  opacity: 0;
  transform: translateX(100%);
}

.notification-leave-to {
  opacity: 0;
  transform: translateX(100%);
}

.notification-move {
  transition: transform 0.5s ease;
}
</style>