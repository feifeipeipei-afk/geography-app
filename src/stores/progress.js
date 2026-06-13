import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useProgressStore = defineStore('progress', () => {
  function safeParse(key, fallback = []) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback
    } catch {
      return fallback
    }
  }

  const learnedPoints = ref(safeParse('geo_learned'))
  const quizResults = ref(safeParse('geo_quiz'))
  const wrongAnswers = ref(safeParse('geo_wrong'))
  const favorites = ref(safeParse('geo_favorites'))

  function markLearned(pointId) {
    if (!learnedPoints.value.includes(pointId)) {
      learnedPoints.value.push(pointId)
      save()
    }
  }

  function addQuizResult(result) {
    quizResults.value.push({
      ...result,
      timestamp: Date.now()
    })
    save()
  }

  function addWrongAnswer(question) {
    // 检查是否已经存在这道错题
    const existingIndex = wrongAnswers.value.findIndex(q => q.id === question.id)
    if (existingIndex !== -1) {
      // 已存在，增加错误次数
      wrongAnswers.value[existingIndex].wrongCount = (wrongAnswers.value[existingIndex].wrongCount || 1) + 1
      wrongAnswers.value[existingIndex].timestamp = Date.now()
    } else {
      // 不存在，添加新错题
      wrongAnswers.value.push({
        ...question,
        wrongCount: 1,
        timestamp: Date.now()
      })
    }
    save()
  }

  function toggleFavorite(pointId) {
    const index = favorites.value.indexOf(pointId)
    if (index === -1) {
      favorites.value.push(pointId)
    } else {
      favorites.value.splice(index, 1)
    }
    save()
  }

  function save() {
    localStorage.setItem('geo_learned', JSON.stringify(learnedPoints.value))
    localStorage.setItem('geo_quiz', JSON.stringify(quizResults.value))
    localStorage.setItem('geo_wrong', JSON.stringify(wrongAnswers.value))
    localStorage.setItem('geo_favorites', JSON.stringify(favorites.value))
  }

  const totalLearned = computed(() => learnedPoints.value.length)
  const totalQuiz = computed(() => quizResults.value.length)
  const accuracy = computed(() => {
    if (quizResults.value.length === 0) return 0
    const correct = quizResults.value.filter(r => r.correct).length
    return Math.round((correct / quizResults.value.length) * 100)
  })

  return {
    learnedPoints,
    quizResults,
    wrongAnswers,
    favorites,
    markLearned,
    addQuizResult,
    addWrongAnswer,
    toggleFavorite,
    totalLearned,
    totalQuiz,
    accuracy
  }
})
