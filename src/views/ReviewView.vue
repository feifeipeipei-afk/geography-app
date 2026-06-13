<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { useProgressStore } from '../stores/progress'
import QuizQuestion from '../components/QuizQuestion.vue'

const appStore = useAppStore()
const progressStore = useProgressStore()

onMounted(async () => {
  await appStore.loadData()
})

const selectedChapter = ref('all')
const practicing = ref(false)
const currentIndex = ref(0)
const showDetail = ref(null)

const wrongAnswers = computed(() => {
  if (selectedChapter.value === 'all') return progressStore.wrongAnswers
  return progressStore.wrongAnswers.filter(q => q.chapterId === selectedChapter.value)
})

// 从题库中获取完整的错题信息（包含答案和解析）
const wrongQuestionsWithAnswer = computed(() => {
  return wrongAnswers.value.map(wrong => {
    const fullQuestion = appStore.quizQuestions.find(q => q.id === wrong.id)
    return fullQuestion ? { ...fullQuestion, wrongCount: wrong.wrongCount || 1 } : null
  }).filter(q => q !== null)
})

const practiceQuestions = computed(() => {
  return wrongQuestionsWithAnswer.value
})

const currentQuestion = computed(() => {
  if (practiceQuestions.value.length === 0) return null
  return practiceQuestions.value[currentIndex.value]
})

const startPractice = () => {
  if (practiceQuestions.value.length === 0) return
  practicing.value = true
  currentIndex.value = 0
}

const handleAnswer = (correct) => {
  if (correct && currentQuestion.value) {
    // 答对了，从错题集中移除
    const questionId = currentQuestion.value.id
    const index = progressStore.wrongAnswers.findIndex(q => q.id === questionId)
    if (index !== -1) {
      progressStore.wrongAnswers.splice(index, 1)
      localStorage.setItem('geo_wrong', JSON.stringify(progressStore.wrongAnswers))
    }
  }
}

const nextQuestion = () => {
  if (currentIndex.value < practiceQuestions.value.length - 1) {
    currentIndex.value++
  } else {
    practicing.value = false
    currentIndex.value = 0
  }
}

const prevQuestion = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const clearAll = () => {
  if (confirm('确定清空所有错题记录？')) {
    progressStore.wrongAnswers = []
    localStorage.setItem('geo_wrong', '[]')
  }
}

const removeQuestion = (questionId) => {
  const index = progressStore.wrongAnswers.findIndex(q => q.id === questionId)
  if (index !== -1) {
    progressStore.wrongAnswers.splice(index, 1)
    localStorage.setItem('geo_wrong', JSON.stringify(progressStore.wrongAnswers))
  }
}

const getChapterName = (chapterId) => {
  const chapter = appStore.chapters.find(ch => ch.id === chapterId)
  return chapter ? chapter.title : '未知章节'
}
</script>

<template>
  <div class="p-4 pb-20">
    <h1 class="text-xl font-bold mb-4">📝 错题集</h1>
    
    <div v-if="appStore.loading" class="text-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
    </div>
    
    <div v-else>
      <!-- 练习模式 -->
      <div v-if="practicing">
        <div class="flex justify-between items-center mb-4">
          <span class="text-sm text-gray-500">
            {{ currentIndex + 1 }} / {{ practiceQuestions.length }}
          </span>
          <button @click="practicing = false; currentIndex = 0" class="text-sm text-primary font-medium">
            退出练习
          </button>
        </div>
        
        <QuizQuestion 
          v-if="currentQuestion"
          :key="currentQuestion.id"
          :question="currentQuestion"
          @answer="handleAnswer"
        />
        
        <div class="flex gap-3 mt-4">
          <button 
            @click="prevQuestion"
            :disabled="currentIndex === 0"
            class="flex-1 py-3 bg-gray-200 rounded-lg font-medium disabled:opacity-50"
          >
            上一题
          </button>
          <button 
            @click="nextQuestion"
            class="flex-1 py-3 bg-primary text-white rounded-lg font-medium"
          >
            {{ currentIndex < practiceQuestions.length - 1 ? '下一题' : '完成练习' }}
          </button>
        </div>
      </div>
      
      <!-- 错题列表模式 -->
      <div v-else>
        <!-- 统计卡片 -->
        <div class="bg-white rounded-lg p-4 shadow-sm mb-4">
          <div class="grid grid-cols-3 gap-4 text-center">
            <div>
              <p class="text-2xl font-bold text-red-500">{{ wrongQuestionsWithAnswer.length }}</p>
              <p class="text-xs text-gray-500">错题总数</p>
            </div>
            <div>
              <p class="text-2xl font-bold text-primary">{{ progressStore.quizResults.length }}</p>
              <p class="text-xs text-gray-500">答题总数</p>
            </div>
            <div>
              <p class="text-2xl font-bold text-green-500">{{ progressStore.accuracy }}%</p>
              <p class="text-xs text-gray-500">正确率</p>
            </div>
          </div>
        </div>
        
        <!-- 章节筛选 -->
        <div class="mb-4">
          <select 
            v-model="selectedChapter"
            class="w-full p-3 border rounded-lg bg-white"
          >
            <option value="all">全部章节</option>
            <option v-for="ch in appStore.chapters" :key="ch.id" :value="ch.id">
              {{ ch.title }}
            </option>
          </select>
        </div>
        
        <!-- 操作按钮 -->
        <div class="grid grid-cols-2 gap-3 mb-4">
          <button 
            @click="startPractice"
            :disabled="practiceQuestions.length === 0"
            class="py-3 bg-primary text-white rounded-lg font-medium disabled:opacity-50"
          >
            🔁 错题练习 ({{ practiceQuestions.length }})
          </button>
          <button 
            @click="clearAll"
            :disabled="wrongAnswers.length === 0"
            class="py-3 bg-red-500 text-white rounded-lg font-medium disabled:opacity-50"
          >
            🗑️ 清空错题
          </button>
        </div>
        
        <!-- 错题列表 -->
        <div class="space-y-3">
          <div 
            v-for="question in wrongQuestionsWithAnswer" 
            :key="question.id"
            class="bg-white rounded-lg shadow-sm overflow-hidden"
          >
            <!-- 题目头部 -->
            <div 
              @click="showDetail = showDetail === question.id ? null : question.id"
              class="p-4 cursor-pointer"
            >
              <div class="flex justify-between items-start">
                <div class="flex-1">
                  <span class="text-xs text-gray-400">{{ getChapterName(question.chapterId) }}</span>
                  <p class="font-medium text-sm mt-1">{{ question.question }}</p>
                </div>
                <div class="flex items-center gap-2 ml-2">
                  <span class="text-xs text-red-500 bg-red-50 px-2 py-1 rounded">
                    错{{ question.wrongCount }}次
                  </span>
                  <span class="text-gray-400">
                    {{ showDetail === question.id ? '▼' : '▶' }}
                  </span>
                </div>
              </div>
            </div>
            
            <!-- 详细信息（展开显示） -->
            <div v-if="showDetail === question.id" class="px-4 pb-4 border-t">
              <!-- 选项 -->
              <div class="mt-3 space-y-2">
                <div 
                  v-for="(option, index) in question.options" 
                  :key="index"
                  class="p-2 rounded text-sm"
                  :class="{
                    'bg-green-50 text-green-700 border border-green-200': index === question.answer,
                    'bg-gray-50': index !== question.answer
                  }"
                >
                  <span class="font-medium mr-2">{{ ['A', 'B', 'C', 'D'][index] }}.</span>
                  {{ option }}
                  <span v-if="index === question.answer" class="text-green-600 ml-2">✓ 正确答案</span>
                </div>
              </div>
              
              <!-- 解析 -->
              <div v-if="question.explanation" class="mt-3 p-3 bg-blue-50 rounded-lg text-sm text-blue-800">
                <p class="font-medium mb-1">📝 解析</p>
                <p>{{ question.explanation }}</p>
              </div>
              
              <!-- 操作按钮 -->
              <div class="mt-3 flex gap-2">
                <button 
                  @click="removeQuestion(question.id)"
                  class="flex-1 py-2 bg-gray-100 text-gray-600 rounded text-sm"
                >
                  从错题集移除
                </button>
              </div>
            </div>
          </div>
          
          <!-- 空状态 -->
          <div v-if="wrongQuestionsWithAnswer.length === 0" class="text-center py-12">
            <p class="text-4xl mb-4">🎉</p>
            <p class="text-gray-500">暂无错题记录</p>
            <p class="text-sm text-gray-400 mt-1">继续加油！</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
