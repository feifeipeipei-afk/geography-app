import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useStreakStore = defineStore('streak', () => {
  function safeParse(key, fallback = {}) {
    try {
      return JSON.parse(localStorage.getItem(key)) || fallback
    } catch {
      return fallback
    }
  }

  const streakData = ref(safeParse('geo_streak'))

  function checkIn() {
    const today = new Date().toISOString().split('T')[0]
    const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0]

    if (streakData.value.lastCheckIn === today) {
      return
    }

    if (streakData.value.lastCheckIn === yesterday) {
      streakData.value.currentStreak = (streakData.value.currentStreak || 0) + 1
    } else {
      streakData.value.currentStreak = 1
    }

    streakData.value.lastCheckIn = today
    streakData.value.maxStreak = Math.max(
      streakData.value.maxStreak || 0,
      streakData.value.currentStreak
    )
    save()
  }

  function save() {
    localStorage.setItem('geo_streak', JSON.stringify(streakData.value))
  }

  const currentStreak = computed(() => streakData.value.currentStreak || 0)
  const maxStreak = computed(() => streakData.value.maxStreak || 0)
  const hasCheckedInToday = computed(() => {
    const today = new Date().toISOString().split('T')[0]
    return streakData.value.lastCheckIn === today
  })

  return {
    streakData,
    checkIn,
    currentStreak,
    maxStreak,
    hasCheckedInToday
  }
})
