<script setup>
import { ref } from 'vue'

const props = defineProps({
  front: String,
  back: String
})

const flipped = ref(false)

const flip = () => {
  flipped.value = !flipped.value
}
</script>

<template>
  <div 
    @click="flip"
    class="relative w-full h-64 cursor-pointer perspective-1000"
  >
    <div 
      class="absolute inset-0 transition-transform duration-500 transform-style-preserve-3d"
      :class="{ 'rotate-y-180': flipped }"
    >
      <!-- Front -->
      <div class="absolute inset-0 bg-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center backface-hidden">
        <div class="text-4xl mb-4">📖</div>
        <p class="text-lg font-medium text-center">{{ front }}</p>
        <p class="text-sm text-gray-400 mt-4">点击翻转</p>
      </div>
      
      <!-- Back -->
      <div class="absolute inset-0 bg-primary text-white rounded-xl shadow-lg p-6 flex flex-col items-center justify-center backface-hidden rotate-y-180">
        <p class="text-base text-center whitespace-pre-wrap">{{ back }}</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.perspective-1000 {
  perspective: 1000px;
}
.transform-style-preserve-3d {
  transform-style: preserve-3d;
}
.backface-hidden {
  backface-visibility: hidden;
}
.rotate-y-180 {
  transform: rotateY(180deg);
}
</style>
