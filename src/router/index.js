import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/startSeite.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../pages/AboutView.vue')
  },
  {
    path: '/wine/',
    name: 'wine-details',
    component: () => import('../pages/WineDetailView.vue'),
    props: true 
  }
]

const router = createRouter({
  history: createWebHistory(), 
  routes
})


export default router
