<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import { useProgressStore } from '../stores/progress'
import FlashCard from '../components/FlashCard.vue'

const appStore = useAppStore()
const progressStore = useProgressStore()

const selectedChapter = ref('all')
const currentIndex = ref(0)
const shuffleMode = ref(false)
const shuffledCards = ref([])

onMounted(async () => {
  await appStore.loadData()
})

// 将知识点拆分成独立的记忆卡片
const allCards = computed(() => {
  const cards = []
  appStore.knowledgePoints.forEach(kp => {
    const lines = kp.content.split('\n').filter(l => l.trim())
    // 每一行作为一个独立的卡片
    lines.forEach((line, index) => {
      // 跳过标题行和空行
      if (line.startsWith('（') || line.startsWith('定义') || line.length < 5) return
      
      // 提取关键点
      const keyPoints = extractKeyPoints(line, kp.title)
      if (keyPoints) {
        // 正确提取章节ID：ch1-s1-kp01 -> ch1
        const chapterId = kp.id.split('-')[0]
        cards.push({
          id: `${kp.id}-${index}`,
          front: keyPoints.question,
          back: keyPoints.answer,
          chapterId: chapterId
        })
      }
    })
  })
  return cards
})

function extractKeyPoints(line, context) {
  // 清理行内容
  line = line.replace(/^\d+[、.]\s*/, '').replace(/^[①②③④⑤⑥⑦⑧⑨⑩]\s*/, '').trim()
  if (!line || line.length < 5) return null
  
  // 判断是否是可拆分的知识点
  if (line.includes('：') || line.includes(':')) {
    const parts = line.split(/[：:]/, 2)
    if (parts.length === 2 && parts[0] && parts[1] && parts[0].length < 20) {
      return {
        question: `${context}中，${parts[0].trim()}是什么？`,
        answer: parts[1].trim()
      }
    }
  }
  
  // 如果包含数字信息
  if (/\d/.test(line) && line.length < 50) {
    return {
      question: `关于${context}，以下内容是什么？`,
      answer: line
    }
  }
  
  // 其他有实质内容的行
  if (line.length > 8 && line.length < 80) {
    return {
      question: `请回忆：${context}相关内容`,
      answer: line
    }
  }
  
  return null
}

const filteredCards = computed(() => {
  if (selectedChapter.value === 'all') return allCards.value
  return allCards.value.filter(card => card.chapterId === selectedChapter.value)
})

const displayCards = computed(() => {
  return shuffleMode.value ? shuffledCards.value : filteredCards.value
})

const currentCard = computed(() => {
  if (displayCards.value.length === 0) return null
  return displayCards.value[currentIndex.value]
})

const toggleShuffle = () => {
  shuffleMode.value = !shuffleMode.value
  if (shuffleMode.value) {
    shuffledCards.value = [...filteredCards.value].sort(() => Math.random() - 0.5).sort(() => Math.random() - 0.5)
  }
  currentIndex.value = 0
}

const prevCard = () => {
  if (currentIndex.value > 0) {
    currentIndex.value--
  }
}

const nextCard = () => {
  if (currentIndex.value < displayCards.value.length - 1) {
    currentIndex.value++
  }
}

const markLearned = () => {
  if (currentCard.value) {
    progressStore.markLearned(currentCard.value.id)
    nextCard()
  }
}

const isLearned = computed(() => {
  return currentCard.value && progressStore.learnedPoints.includes(currentCard.value.id)
})
</script>

<template>
  <div class="p-4">
    <h1 class="text-xl font-bold mb-4">🃏 知识卡片</h1>
    
    <div v-if="appStore.loading" class="text-center py-12">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
      <p class="mt-3 text-gray-500">加载中...</p>
    </div>
    
    <div v-else>
      <!-- Controls -->
      <div class="card mb-4">
        <div class="flex gap-3">
          <select 
            v-model="selectedChapter"
            @change="currentIndex = 0"
            class="select-field flex-1"
          >
            <option value="all">全部章节 ({{ allCards.length }}张)</option>
            <option v-for="ch in appStore.chapters" :key="ch.id" :value="ch.id">
              {{ ch.title }}
            </option>
          </select>
          <button 
            @click="toggleShuffle"
            class="px-4 py-2 rounded-lg transition-all"
            :class="shuffleMode ? 'bg-primary text-white' : 'bg-gray-200 text-gray-700'"
          >
            🔀
          </button>
        </div>
      </div>
      
      <!-- Card counter -->
      <div class="text-center mb-4">
        <span class="text-sm text-gray-500">
          {{ currentIndex + 1 }} / {{ displayCards.length }}
        </span>
        <span v-if="isLearned" class="ml-2 text-green-500 text-sm">✅ 已学</span>
      </div>
      
      <!-- Flash card -->
      <div v-if="currentCard" class="mb-6">
        <FlashCard 
          :key="currentCard.id"
          :front="currentCard.front"
          :back="currentCard.back"
        />
      </div>
      
      <div v-else class="text-center py-12">
        <p class="text-gray-400">暂无卡片</p>
      </div>
      
      <!-- Navigation -->
      <div class="flex gap-3">
        <button 
          @click="prevCard"
          :disabled="currentIndex === 0"
          class="flex-1 py-3 bg-gray-200 rounded-lg font-medium disabled:opacity-50 transition-all"
        >
          上一张
        </button>
        <button 
          @click="markLearned"
          class="flex-1 py-3 bg-green-500 text-white rounded-lg font-medium transition-all hover:bg-green-600"
        >
          ✅ 已学会
        </button>
        <button 
          @click="nextCard"
          :disabled="currentIndex >= displayCards.length - 1"
          class="flex-1 py-3 bg-primary text-white rounded-lg font-medium disabled:opacity-50 transition-all"
        >
          下一张
        </button>
      </div>
    </div>
  </div>
</template>
