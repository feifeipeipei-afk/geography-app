<script setup>
import { computed } from 'vue'

const props = defineProps({
  title: String,
  data: Array,
  type: { type: String, default: 'bar' } // 'bar' or 'comparison'
})

const maxValue = computed(() => {
  if (!props.data || props.data.length === 0) return 0
  return Math.max(...props.data.map(d => d.value))
})

const getBarHeight = (value) => {
  if (maxValue.value === 0) return 0
  return (value / maxValue.value) * 100
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm p-4">
    <h3 class="font-semibold mb-4">{{ title }}</h3>
    
    <div v-if="type === 'bar'" class="flex items-end justify-around h-48 border-b border-l pb-2 pl-2">
      <div 
        v-for="item in data" 
        :key="item.label"
        class="flex flex-col items-center flex-1 mx-1"
      >
        <div class="text-xs mb-1 text-gray-600">{{ item.value }}</div>
        <div 
          class="w-full rounded-t transition-all"
          :class="item.color || 'bg-primary'"
          :style="{ height: getBarHeight(item.value) + '%' }"
        ></div>
        <div class="text-xs mt-2 text-gray-500 text-center">{{ item.label }}</div>
      </div>
    </div>
    
    <div v-if="type === 'comparison'" class="space-y-3">
      <div 
        v-for="item in data" 
        :key="item.label"
        class="flex items-center"
      >
        <div class="w-20 text-sm text-gray-600">{{ item.label }}</div>
        <div class="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
          <div 
            class="h-full rounded-full transition-all flex items-center justify-end pr-2"
            :class="item.color || 'bg-primary'"
            :style="{ width: (maxValue > 0 ? (item.value / maxValue * 100) : 0) + '%' }"
          >
            <span class="text-xs text-white font-medium">{{ item.value }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
