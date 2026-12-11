import { createRouter, createWebHistory } from 'vue-router'
import PortfolioView from '../views/PortfolioView.vue'

const routes = [
  {
    path: '/',
    name: 'portfolio',
    component: PortfolioView
  },
  {
    // Enlace directo a un proyecto especifico (abre su modal automaticamente)
    path: '/proyecto/:id',
    name: 'project',
    component: PortfolioView
  },
  {
    path: '/admin',
    name: 'admin',
    component: () => import('../views/AdminView.vue')
  },
  {
    // Descarga del respaldo completo (misma sesion que /admin)
    path: '/admin/respaldo',
    name: 'admin-respaldo',
    component: () => import('../views/BackupView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    // Abrir o cerrar un modal de proyecto cambia la URL sin mover el scroll
    const isPortfolioModalNav =
      (to.name === 'project' || to.name === 'portfolio') &&
      (from.name === 'project' || from.name === 'portfolio') &&
      !to.hash
    if (isPortfolioModalNav) return false

    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    if (savedPosition) return savedPosition
    return { top: 0, behavior: 'smooth' }
  }
})

export default router
