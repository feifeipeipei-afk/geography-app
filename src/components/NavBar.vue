<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()

const tabs = [
  { name: 'home', path: '/home', icon: '🏠', label: '首页' },
  { name: 'learn', path: '/learn', icon: '📚', label: '学习' },
  { name: 'review', path: '/review', icon: '🔄', label: '复习' },
  { name: 'quiz', path: '/quiz', icon: '📝', label: '测试' },
  { name: 'stats', path: '/stats', icon: '📊', label: '统计' }
]
</script>

<template>
  <nav class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-50">
    <div class="flex justify-around items-center h-16 max-w-[480px] mx-auto">
      <router-link
        v-for="tab in tabs"
        :key="tab.name"
        :to="tab.path"
        class="flex flex-col items-center justify-center flex-1 h-full transition-colors"
        :class="route.path.startsWith(tab.path) ? 'text-primary' : 'text-gray-500 hover:text-gray-700'"
      >
        <span class="text-xl">{{ tab.icon }}</span>
        <span class="text-xs mt-1 font-medium">{{ tab.label }}</span>
      </router-link>
    </div>
  </nav>
</template>
