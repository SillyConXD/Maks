import { createRouter, createWebHistory } from 'vue-router'
import RoleSelect from '../views/RoleSelect.vue'
import EngineerDashboard from '../views/EngineerDashboard.vue'
import ManagerDashboard from '../views/ManagerDashboard.vue'
import LeaderDashboard from '../views/LeaderDashboard.vue'

const routes = [
  { path: '/', name: 'RoleSelect', component: RoleSelect },
  { path: '/engineer', name: 'EngineerDashboard', component: EngineerDashboard },
  { path: '/manager', name: 'ManagerDashboard', component: ManagerDashboard },
  { path: '/leader', name: 'LeaderDashboard', component: LeaderDashboard }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
