<script setup>
import { computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { useProgressStore } from '../stores/progress'
import { useStreakStore } from '../stores/streak'

const appStore = useAppStore()
const progressStore = useProgressStore()
const streakStore = useStreakStore()

onMounted(async () => {
  await appStore.loadData()
})

const totalKP = computed(() => appStore.knowledgePoints.length)
const learnedKP = computed(() => progressStore.learnedPoints.length)
const progressPercent = computed(() => {
  if (totalKP.value === 0) return 0
  return Math.round((learnedKP.value / totalKP.value) * 100)
})

const chapterStats = computed(() => {
  return appStore.chapters.map(chapter => {
    const chapterKPs = appStore.knowledgePoints.filter(kp => 
      chapter.sections.some(s => s.id === kp.sectionId)
    )
    const learned = chapterKPs.filter(kp => progressStore.learnedPoints.includes(kp.id)).length
    
    return {
      ...chapter,
      total: chapterKPs.length,
      learned,
      percent: chapterKPs.length > 0 ? Math.round((learned / chapterKPs.length) * 100) : 0
    }
  })
})

const recentQuizzes = computed(() => {
  return progressStore.quizResults.slice(-10).reverse()
})

const favoriteCount = computed(() => progressStore.favorites.length)
const wrongCount = computed(() => progressStore.wrongAnswers.length)
</script>

<template>
  <div class="p-4">
    <h1 class="text-xl font-bold mb-4">📊 统计</h1>
    
    <!-- 加载状态 -->
    <div v-if="appStore.loading" class="text-center py-12">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
      <p class="mt-3 text-gray-500">加载中...</p>
    </div>
    
    <div v-else>
      <!-- 总览卡片 -->
      <div class="grid grid-cols-2 gap-3 mb-4">
        <div class="card text-center">
          <p class="text-3xl font-bold text-primary">{{ progressPercent }}%</p>
          <p class="text-xs text-gray-500 mt-1">学习进度</p>
        </div>
        <div class="card text-center">
          <p class="text-3xl font-bold text-green-500">{{ learnedKP }}/{{ totalKP }}</p>
          <p class="text-xs text-gray-500 mt-1">已学知识点</p>
        </div>
        <div class="card text-center">
          <p class="text-3xl font-bold text-orange-500">{{ progressStore.accuracy }}%</p>
          <p class="text-xs text-gray-500 mt-1">测试正确率</p>
        </div>
        <div class="card text-center">
          <p class="text-3xl font-bold text-red-500">🔥 {{ streakStore.currentStreak }}</p>
          <p class="text-xs text-gray-500 mt-1">连续学习天数</p>
        </div>
      </div>
      
      <!-- 连续学习记录 -->
      <div class="card mb-4">
        <h2 class="font-semibold text-gray-800 mb-3">🔥 学习连续记录</h2>
        <div class="flex justify-between items-center">
          <div class="text-center">
            <p class="text-sm text-gray-500">当前连续</p>
            <p class="text-xl font-bold text-gray-800">{{ streakStore.currentStreak }} 天</p>
          </div>
          <div class="text-center">
            <p class="text-sm text-gray-500">最长连续</p>
            <p class="text-xl font-bold text-gray-800">{{ streakStore.maxStreak }} 天</p>
          </div>
          <div class="text-center">
            <p class="text-sm text-gray-500">今日状态</p>
            <p class="text-xl">{{ streakStore.hasCheckedInToday ? '✅' : '⬜' }}</p>
          </div>
        </div>
      </div>
      
      <!-- 章节进度 -->
      <div class="card mb-4">
        <h2 class="font-semibold text-gray-800 mb-3">📚 章节进度</h2>
        <div class="space-y-3">
          <div v-for="chapter in chapterStats" :key="chapter.id">
            <div class="flex justify-between text-sm mb-1">
              <span class="text-gray-600">{{ chapter.title }}</span>
              <span class="text-gray-500">{{ chapter.learned }}/{{ chapter.total }}</span>
            </div>
            <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
              <div 
                class="h-full bg-primary rounded-full transition-all" 
                :style="{ width: chapter.percent + '%' }"
              ></div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 其他统计 -->
      <div class="card mb-4">
        <h2 class="font-semibold text-gray-800 mb-3">📈 其他统计</h2>
        <div class="space-y-3">
          <div class="flex justify-between items-center">
            <span class="text-gray-600">总测试次数</span>
            <span class="font-medium text-gray-800">{{ progressStore.totalQuiz }}</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-gray-600">收藏知识点</span>
            <span class="font-medium text-gray-800">{{ favoriteCount }}</span>
          </div>
          <div class="flex justify-between items-center">
            <span class="text-gray-600">待复习错题</span>
            <span class="font-medium text-red-500">{{ wrongCount }}</span>
          </div>
        </div>
      </div>
      
      <!-- 最近测试 -->
      <div v-if="recentQuizzes.length > 0" class="card">
        <h2 class="font-semibold text-gray-800 mb-3">📝 最近测试</h2>
        <div class="space-y-2">
          <div 
            v-for="quiz in recentQuizzes" 
            :key="quiz.timestamp"
            class="flex justify-between items-center text-sm py-2 border-b border-gray-50 last:border-0"
          >
            <span class="text-gray-500">
              {{ new Date(quiz.timestamp).toLocaleDateString() }}
            </span>
            <span :class="quiz.correct ? 'text-green-500' : 'text-red-500'" class="font-medium">
              {{ quiz.correct ? '✅ 正确' : '❌ 错误' }}
            </span>
          </div>
        </div>
      </div>
      
      <div v-if="recentQuizzes.length === 0" class="text-center py-12">
        <p class="text-gray-400">暂无测试记录</p>
      </div>
    </div>
  </div>
</template>
