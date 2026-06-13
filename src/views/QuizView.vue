<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { useProgressStore } from '../stores/progress'
import QuizQuestion from '../components/QuizQuestion.vue'

const appStore = useAppStore()
const progressStore = useProgressStore()

const selectedChapter = ref('all')
const currentIndex = ref(0)
const score = ref(0)
const answered = ref(0)
const showResult = ref(false)

onMounted(async () => {
  await appStore.loadData()
})

const questions = computed(() => {
  if (selectedChapter.value === 'all') return appStore.quizQuestions
  return appStore.quizQuestions.filter(q => q.chapterId === selectedChapter.value)
})

const currentQuestion = computed(() => {
  if (questions.value.length === 0) return null
  return questions.value[currentIndex.value]
})

const handleAnswer = (correct) => {
  answered.value++
  if (correct) score.value++
  
  if (currentQuestion.value) {
    progressStore.addQuizResult({
      questionId: currentQuestion.value.id,
      correct,
      chapterId: currentQuestion.value.chapterId
    })
    
    if (!correct) {
      progressStore.addWrongAnswer(currentQuestion.value)
    }
  }
}

const nextQuestion = () => {
  if (currentIndex.value < questions.value.length - 1) {
    currentIndex.value++
  } else {
    showResult.value = true
  }
}

const restart = () => {
  currentIndex.value = 0
  score.value = 0
  answered.value = 0
  showResult.value = false
}

const accuracy = computed(() => {
  if (answered.value === 0) return 0
  return Math.round((score.value / answered.value) * 100)
})
</script>

<template>
  <div class="p-4">
    <h1 class="text-xl font-bold mb-4">📝 测试</h1>
    
    <!-- 加载状态 -->
    <div v-if="appStore.loading" class="text-center py-12">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
      <p class="mt-3 text-gray-500">加载中...</p>
    </div>
    
    <div v-else>
      <!-- 章节选择 -->
      <div class="card mb-4">
        <label class="text-sm text-gray-600 mb-2 block">选择章节</label>
        <select 
          v-model="selectedChapter"
          @change="restart"
          class="select-field"
        >
          <option value="all">全部章节 ({{ appStore.quizQuestions.length }}题)</option>
          <option v-for="ch in appStore.chapters" :key="ch.id" :value="ch.id">
            {{ ch.title }}
          </option>
        </select>
      </div>
      
      <!-- 测试进行中 -->
      <div v-if="!showResult && questions.length > 0">
        <!-- 进度信息 -->
        <div class="card mb-4">
          <div class="flex justify-between items-center">
            <span class="text-sm text-gray-500">
              第 {{ currentIndex + 1 }} / {{ questions.length }} 题
            </span>
            <span class="text-sm font-medium">
              得分: {{ score }} / {{ answered }}
            </span>
          </div>
          <div class="h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
            <div 
              class="h-full bg-primary rounded-full transition-all"
              :style="{ width: ((currentIndex + 1) / questions.length * 100) + '%' }"
            ></div>
          </div>
        </div>
        
        <!-- 题目 -->
        <QuizQuestion 
          v-if="currentQuestion"
          :key="currentQuestion.id"
          :question="currentQuestion"
          @answer="handleAnswer"
        />
        
        <!-- 下一题按钮 -->
        <button 
          @click="nextQuestion"
          :disabled="answered === currentIndex"
          class="btn-primary w-full mt-4"
          :class="{ 'opacity-50 cursor-not-allowed': answered === currentIndex }"
        >
          {{ currentIndex < questions.length - 1 ? '下一题' : '查看结果' }}
        </button>
      </div>
      
      <!-- 测试结果 -->
      <div v-if="showResult" class="card text-center py-8">
        <div class="text-6xl mb-4">
          {{ accuracy >= 80 ? '🎉' : accuracy >= 60 ? '👍' : '💪' }}
        </div>
        <h2 class="text-2xl font-bold mb-2">测试完成！</h2>
        <p class="text-gray-600 mb-4">
          答对 {{ score }} / {{ questions.length }} 题
        </p>
        <div class="text-4xl font-bold text-primary mb-6">{{ accuracy }}%</div>
        <div class="flex gap-3">
          <button @click="restart" class="btn-primary flex-1">
            再次测试
          </button>
        </div>
      </div>
      
      <!-- 无题目 -->
      <div v-if="questions.length === 0" class="text-center py-12">
        <p class="text-gray-400">暂无题目</p>
      </div>
    </div>
  </div>
</template>
