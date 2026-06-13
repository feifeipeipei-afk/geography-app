<script setup>
import { onMounted, computed } from 'vue'
import { useAppStore } from '../stores/app'
import { useProgressStore } from '../stores/progress'
import { useStreakStore } from '../stores/streak'

const appStore = useAppStore()
const progressStore = useProgressStore()
const streakStore = useStreakStore()

onMounted(async () => {
  await appStore.loadData()
  streakStore.checkIn()
})

const progress = computed(() => {
  const total = appStore.knowledgePoints.length
  if (total === 0) return 0
  return Math.round((progressStore.learnedPoints.length / total) * 100)
})

const menuItems = [
  { path: '/learn', icon: '📚', label: '学习', desc: '知识点学习' },
  { path: '/review', icon: '🔄', label: '错题集', desc: '错题复习' },
  { path: '/quiz', icon: '📝', label: '测试', desc: '知识测验' },
  { path: '/flashcard', icon: '🃏', label: '卡片', desc: '记忆卡片' },
  { path: '/map', icon: '🗺️', label: '地图', desc: '交互地图' },
  { path: '/compare', icon: '⚡', label: '对比', desc: '知识对比' },
  { path: '/stats', icon: '📊', label: '统计', desc: '学习统计' },
]
</script>

<template>
  <div class="p-4">
    <!-- 标题区域 -->
    <div class="text-center py-6">
      <h1 class="text-2xl font-bold text-gray-800">地理学习APP</h1>
      <p class="text-gray-500 mt-1">七年级上册 · 人教版</p>
    </div>

    <!-- 加载状态 -->
    <div v-if="appStore.loading" class="text-center py-12">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
      <p class="mt-3 text-gray-500">加载中...</p>
    </div>

    <div v-else>
      <!-- 连续学习天数 -->
      <div v-if="streakStore.currentStreak > 0" class="card mb-4 bg-gradient-to-r from-orange-50 to-yellow-50">
        <div class="flex items-center justify-center gap-2">
          <span class="text-2xl">🔥</span>
          <span class="font-bold text-orange-600">连续学习 {{ streakStore.currentStreak }} 天</span>
        </div>
      </div>

      <!-- 功能菜单 -->
      <div class="grid grid-cols-2 gap-3">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="card hover:shadow-md transition-all active:scale-95 text-center group"
        >
          <span class="text-3xl block mb-2 group-hover:scale-110 transition-transform">{{ item.icon }}</span>
          <p class="font-medium text-gray-800">{{ item.label }}</p>
          <p class="text-xs text-gray-400 mt-1">{{ item.desc }}</p>
        </router-link>
      </div>

      <!-- 学习进度概览 -->
      <div class="card mt-4">
        <h3 class="font-medium text-gray-700 mb-3">学习进度</h3>
        <div class="flex items-center gap-4">
          <div class="flex-1">
            <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                class="h-full bg-primary rounded-full transition-all"
                :style="{ width: progress + '%' }"
              ></div>
            </div>
          </div>
          <span class="text-sm text-gray-500">{{ progressStore.learnedPoints.length }}/{{ appStore.knowledgePoints.length }}</span>
        </div>
      </div>
    </div>
  </div>
</template>
