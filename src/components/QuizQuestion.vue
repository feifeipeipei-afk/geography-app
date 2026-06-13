<script setup>
import { ref, computed } from 'vue'

const props = defineProps({
  question: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['answer'])

const selected = ref(null)
const confirmed = ref(false)
const answered = ref(false)

const selectOption = (index) => {
  if (answered.value) return
  selected.value = index
}

const confirmAnswer = () => {
  if (selected.value === null || answered.value) return
  confirmed.value = true
  answered.value = true
  emit('answer', selected.value === props.question.answer)
}

const isCorrect = computed(() => {
  return answered.value && selected.value === props.question.answer
})

const getOptionClass = (index) => {
  if (!answered.value) {
    return selected.value === index
      ? 'border-primary bg-primary/10'
      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
  }
  // 确认后显示结果
  if (index === props.question.answer) {
    return 'border-green-500 bg-green-50 text-green-700'
  }
  if (index === selected.value && index !== props.question.answer) {
    return 'border-red-500 bg-red-50 text-red-700'
  }
  return 'border-gray-200 opacity-50'
}
</script>

<template>
  <div class="bg-white rounded-lg p-4 shadow-sm">
    <p class="font-medium mb-4 text-base">{{ question.question }}</p>

    <div class="space-y-2">
      <button
        v-for="(option, index) in question.options"
        :key="index"
        @click="selectOption(index)"
        :class="[
          'w-full text-left p-3 rounded-lg border-2 transition-all text-sm',
          getOptionClass(index)
        ]"
        :disabled="answered"
      >
        <span class="font-medium mr-2">{{ ['A', 'B', 'C', 'D'][index] }}.</span>
        {{ option }}
      </button>
    </div>

    <!-- 确认提交按钮 -->
    <div v-if="!answered" class="mt-4">
      <button
        @click="confirmAnswer"
        :disabled="selected === null"
        class="w-full py-3 rounded-lg font-medium transition-all"
        :class="selected !== null ? 'bg-primary text-white hover:bg-primary/90' : 'bg-gray-200 text-gray-400 cursor-not-allowed'"
      >
        {{ selected !== null ? '确认提交' : '请先选择答案' }}
      </button>
    </div>

    <!-- 答案结果 -->
    <div v-if="answered" class="mt-4 space-y-3">
      <!-- 正确/错误提示 -->
      <div 
        class="p-3 rounded-lg text-sm font-medium"
        :class="isCorrect ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'"
      >
        <span v-if="isCorrect">✅ 回答正确！</span>
        <span v-else>❌ 回答错误，正确答案是 {{ ['A', 'B', 'C', 'D'][question.answer] }}</span>
      </div>

      <!-- 答案解析 -->
      <div v-if="question.explanation" class="p-3 bg-blue-50 rounded-lg text-sm text-blue-800 border border-blue-200">
        <p class="font-medium mb-1">📝 解析</p>
        <p>{{ question.explanation }}</p>
      </div>
    </div>
  </div>
</template>
