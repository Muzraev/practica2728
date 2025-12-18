import { createRouter, createWebHistory } from 'vue-router'

// Импортируем компоненты страниц
const HomeView = () => import('../views/HomeView.vue')
const PaletteLibrary = () => import('../views/PaletteLibrary.vue')
const ColorAnalysis = () => import('../views/ColorAnalysis.vue')
const ExportView = () => import('../views/ExportView.vue')
const SettingsView = () => import('../views/SettingsView.vue')

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/library',
    name: 'library',
    component: PaletteLibrary
  },
  {
    path: '/analysis',
    name: 'analysis',
    component: ColorAnalysis
  },
  {
    path: '/export',
    name: 'export',
    component: ExportView
  },
  {
    path: '/settings',
    name: 'settings',
    component: SettingsView
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: HomeView // Можно заменить на специальную страницу 404
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router