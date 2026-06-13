<script setup>
import { ref, onMounted, computed } from 'vue'
import { useAppStore } from '../stores/app'
import { useProgressStore } from '../stores/progress'

const appStore = useAppStore()
const progressStore = useProgressStore()

const expandedChapters = ref([])
const expandedSections = ref([])
const selectedPoint = ref(null)

onMounted(async () => {
  await appStore.loadData()
})

const toggleChapter = (chapterId) => {
  const index = expandedChapters.value.indexOf(chapterId)
  if (index === -1) {
    expandedChapters.value.push(chapterId)
  } else {
    expandedChapters.value.splice(index, 1)
  }
}

const toggleSection = (sectionId) => {
  const index = expandedSections.value.indexOf(sectionId)
  if (index === -1) {
    expandedSections.value.push(sectionId)
  } else {
    expandedSections.value.splice(index, 1)
  }
}

const getSectionKP = (sectionId) => {
  return appStore.knowledgePoints.filter(kp => kp.sectionId === sectionId)
}

const isLearned = (pointId) => progressStore.learnedPoints.includes(pointId)
const isFavorite = (pointId) => progressStore.favorites.includes(pointId)

const progress = computed(() => {
  const total = appStore.knowledgePoints.length
  if (total === 0) return 0
  return Math.round((progressStore.learnedPoints.length / total) * 100)
})
</script>

<template>
  <div class="p-4">
    <h1 class="text-xl font-bold mb-4">📚 学习</h1>

    <!-- 加载状态 -->
    <div v-if="appStore.loading" class="text-center py-12">
      <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-primary mx-auto"></div>
      <p class="mt-3 text-gray-500">加载中...</p>
    </div>

    <div v-else-if="appStore.error" class="text-center py-12">
      <p class="text-red-500">加载失败: {{ appStore.error }}</p>
      <button @click="appStore.loadData()" class="btn-primary mt-4">重试</button>
    </div>

    <div v-else>
      <!-- 进度条 -->
      <div class="card mb-4">
        <div class="flex justify-between text-sm mb-2">
          <span class="text-gray-600">学习进度</span>
          <span class="font-medium text-primary">{{ progress }}%</span>
        </div>
        <div class="h-2 bg-gray-100 rounded-full overflow-hidden">
          <div class="h-full bg-primary rounded-full transition-all" :style="{ width: progress + '%' }"></div>
        </div>
        <p class="text-xs text-gray-400 mt-2">
          已学 {{ progressStore.learnedPoints.length }} / {{ appStore.knowledgePoints.length }} 个知识点
        </p>
      </div>

      <!-- 章节列表 -->
      <div v-for="chapter in appStore.chapters" :key="chapter.id" class="mb-3">
        <div 
          @click="toggleChapter(chapter.id)"
          class="card cursor-pointer flex justify-between items-center hover:bg-gray-50 transition-colors"
        >
          <h2 class="font-semibold text-gray-800">{{ chapter.title }}</h2>
          <span class="text-gray-400 text-sm">{{ expandedChapters.includes(chapter.id) ? '▼' : '▶' }}</span>
        </div>

        <div v-if="expandedChapters.includes(chapter.id)" class="mt-2 ml-4 space-y-2">
          <div 
            v-for="section in chapter.sections" 
            :key="section.id"
          >
            <div 
              @click="toggleSection(section.id)"
              class="bg-gray-50 rounded-lg p-3 cursor-pointer flex justify-between items-center hover:bg-gray-100 transition-colors"
            >
              <span class="text-sm text-gray-700">{{ section.title }}</span>
              <span class="text-gray-400 text-xs">{{ expandedSections.includes(section.id) ? '▼' : '▶' }}</span>
            </div>

            <div v-if="expandedSections.includes(section.id)" class="mt-2 ml-3 space-y-2">
              <div 
                v-for="kp in getSectionKP(section.id)" 
                :key="kp.id"
                @click="selectedPoint = selectedPoint?.id === kp.id ? null : kp"
                class="bg-white rounded-lg p-3 shadow-sm cursor-pointer border-l-4 transition-all hover:shadow-md"
                :class="{
                  'border-green-500': isLearned(kp.id),
                  'border-primary': !isLearned(kp.id) && selectedPoint?.id === kp.id,
                  'border-transparent': !isLearned(kp.id) && selectedPoint?.id !== kp.id
                }"
              >
                <div class="flex justify-between items-start">
                  <h3 class="font-medium text-sm text-gray-800">{{ kp.title }}</h3>
                  <div class="flex gap-2">
                    <button 
                      @click.stop="progressStore.toggleFavorite(kp.id)"
                      class="text-lg hover:scale-110 transition-transform"
                    >
                      {{ isFavorite(kp.id) ? '⭐' : '☆' }}
                    </button>
                    <button 
                      @click.stop="progressStore.markLearned(kp.id)"
                      class="text-lg hover:scale-110 transition-transform"
                    >
                      {{ isLearned(kp.id) ? '✅' : '⬜' }}
                    </button>
                  </div>
                </div>

                <div v-if="selectedPoint?.id === kp.id" class="mt-3 pt-3 border-t border-gray-100">
                  <div class="text-sm text-gray-600 whitespace-pre-wrap leading-relaxed">{{ kp.content }}</div>
                </div>
              </div>

              <p v-if="getSectionKP(section.id).length === 0" class="text-gray-400 text-sm py-2 text-center">
                暂无知识点
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
