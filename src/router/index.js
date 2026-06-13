import { createRouter, createWebHashHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    redirect: '/home'
  },
  {
    path: '/home',
    name: 'Home',
    component: () => import('../views/HomeView.vue')
  },
  {
    path: '/learn/:chapterId?',
    name: 'Learn',
    component: () => import('../views/LearnView.vue')
  },
  {
    path: '/review',
    name: 'Review',
    component: () => import('../views/ReviewView.vue')
  },
  {
    path: '/quiz/:lessonId?',
    name: 'Quiz',
    component: () => import('../views/QuizView.vue')
  },
  {
    path: '/stats',
    name: 'Stats',
    component: () => import('../views/StatsView.vue')
  },
  {
    path: '/map',
    name: 'Map',
    component: () => import('../views/MapView.vue')
  },
  {
    path: '/chart',
    name: 'Chart',
    component: () => import('../views/ChartView.vue')
  },
  {
    path: '/flashcard',
    name: 'Flashcard',
    component: () => import('../views/FlashcardView.vue')
  },
  {
    path: '/compare',
    name: 'Compare',
    component: () => import('../views/CompareView.vue')
  }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router
