import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  const textbook = ref(null)
  const loading = ref(true)
  const error = ref(null)
  const dataLoaded = ref(false)

  async function loadData() {
    if (dataLoaded.value && textbook.value) {
      loading.value = false
      return
    }
    
    try {
      loading.value = true
      const baseUrl = import.meta.env.BASE_URL || './'
      const response = await fetch(`${baseUrl}data/textbook.json`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      textbook.value = await response.json()
      dataLoaded.value = true
      loading.value = false
    } catch (err) {
      console.error('Failed to load textbook data:', err)
      error.value = err.message
      loading.value = false
    }
  }

  const chapters = computed(() => {
    if (!textbook.value) return []
    return textbook.value.learning?.chapters || []
  })

  const knowledgePoints = computed(() => {
    if (!textbook.value) return []
    return textbook.value.learning?.knowledgePoints || []
  })

  const totalKnowledgePoints = computed(() => {
    if (!textbook.value) return 0
    return textbook.value.stats?.knowledgePoints || 0
  })

  const quizQuestions = computed(() => {
    if (!textbook.value) return []
    return textbook.value.quizQuestions || []
  })

  const quizLessons = computed(() => {
    if (!textbook.value) return []
    return textbook.value.quiz?.lessons || []
  })

  const comparisons = computed(() => {
    if (!textbook.value) return []
    return textbook.value.comparisons || []
  })

  return {
    textbook,
    loading,
    error,
    dataLoaded,
    loadData,
    chapters,
    knowledgePoints,
    totalKnowledgePoints,
    quizQuestions,
    quizLessons,
    comparisons
  }
})
