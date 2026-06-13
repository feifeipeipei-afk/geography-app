<script setup>
import { ref, computed, watch } from 'vue'

const props = defineProps({
  mode: { type: String, default: 'learn' }
})

const emit = defineEmits(['select'])

const selectedRegion = ref(null)
const hoveredRegion = ref(null)
const quizTarget = ref(null)
const quizAnswered = ref(false)
const quizCorrect = ref(false)
const quizScore = ref(0)
const quizTotal = ref(0)

const allRegions = [
  { id: 'asia', name: '亚洲', type: 'continent', info: '面积最大的大洲，约占世界陆地面积的30%，人口最多的大洲' },
  { id: 'europe', name: '欧洲', type: 'continent', info: '世界第六大洲，以平原为主，发达国家集中' },
  { id: 'africa', name: '非洲', type: 'continent', info: '世界第二大洲，被称为高原大陆，人口增长率最高' },
  { id: 'northAmerica', name: '北美洲', type: 'continent', info: '世界第三大洲，包含美国、加拿大等国家' },
  { id: 'southAmerica', name: '南美洲', type: 'continent', info: '世界第四大洲，拥有亚马孙平原和安第斯山脉' },
  { id: 'oceania', name: '大洋洲', type: 'continent', info: '面积最小的大洲，主要包括澳大利亚和新西兰' },
  { id: 'antarctica', name: '南极洲', type: 'continent', info: '纬度最高、跨经度最广的大洲，唯一无人定居' },
  { id: 'pacific', name: '太平洋', type: 'ocean', info: '面积最大、最深的大洋，约占海洋面积一半' },
  { id: 'atlantic', name: '大西洋', type: 'ocean', info: '世界第二大洋，形状略呈S形' },
  { id: 'indian', name: '印度洋', type: 'ocean', info: '世界第三大洋，全部在东半球' },
  { id: 'arctic', name: '北冰洋', type: 'ocean', info: '面积最小、最浅、纬度最高的大洋' }
]

// 更准确的大洲轮廓路径
const continents = [
  { 
    id: 'northAmerica', 
    path: 'M 50 80 L 70 65 L 90 58 L 120 55 L 145 60 L 165 55 L 180 60 L 195 72 L 205 85 L 210 100 L 215 120 L 210 135 L 200 148 L 195 160 L 188 172 L 175 182 L 160 188 L 148 195 L 135 198 L 120 200 L 105 198 L 90 190 L 78 180 L 68 168 L 60 155 L 55 140 L 52 125 L 50 110 L 48 95 Z', 
    color: '#95E1D3' 
  },
  { 
    id: 'southAmerica', 
    path: 'M 135 215 L 155 210 L 170 215 L 180 225 L 185 240 L 188 258 L 185 275 L 178 295 L 168 312 L 155 325 L 142 332 L 130 328 L 120 318 L 115 302 L 112 285 L 110 268 L 112 250 L 118 235 L 125 222 Z', 
    color: '#F38181' 
  },
  { 
    id: 'europe', 
    path: 'M 280 58 L 300 52 L 320 55 L 335 62 L 340 72 L 338 85 L 330 95 L 318 102 L 305 108 L 292 112 L 278 108 L 268 100 L 262 88 L 265 75 L 272 65 Z', 
    color: '#4ECDC4' 
  },
  { 
    id: 'africa', 
    path: 'M 270 155 L 290 148 L 310 152 L 325 162 L 335 178 L 340 198 L 338 218 L 332 240 L 322 258 L 308 272 L 292 280 L 278 278 L 265 268 L 258 252 L 255 235 L 258 215 L 262 198 L 265 178 Z', 
    color: '#FFE66D' 
  },
  { 
    id: 'asia', 
    path: 'M 340 55 L 365 48 L 395 45 L 425 48 L 450 55 L 472 68 L 485 82 L 492 100 L 495 120 L 490 140 L 482 155 L 470 168 L 455 178 L 438 185 L 418 190 L 398 192 L 378 195 L 358 198 L 345 195 L 335 188 L 328 175 L 325 160 L 328 142 L 335 125 L 340 108 L 342 90 L 340 72 Z', 
    color: '#FF6B6B' 
  },
  { 
    id: 'oceania', 
    path: 'M 445 265 L 468 258 L 490 262 L 505 272 L 510 288 L 505 305 L 492 315 L 475 318 L 458 315 L 445 305 L 438 290 L 440 275 Z', 
    color: '#AA96DA' 
  },
  { 
    id: 'antarctica', 
    path: 'M 80 372 L 130 365 L 200 360 L 280 358 L 360 360 L 430 365 L 490 372 L 520 380 L 530 392 L 510 398 L 470 402 L 420 405 L 350 408 L 280 410 L 200 408 L 130 402 L 90 395 L 75 385 Z', 
    color: '#C4E538' 
  }
]

// 大洋可点击区域
const oceans = [
  { id: 'pacific', name: '太平洋', x: 25, y: 160, width: 110, height: 130 },
  { id: 'atlantic', name: '大西洋', x: 220, y: 130, width: 50, height: 150 },
  { id: 'indian', name: '印度洋', x: 360, y: 210, width: 75, height: 100 },
  { id: 'arctic', name: '北冰洋', x: 230, y: 20, width: 120, height: 35 }
]

const getContinentColor = (continent) => {
  if (props.mode === 'quiz' && quizAnswered.value) {
    if (quizTarget.value?.id === continent.id) {
      return quizCorrect.value ? '#4CAF50' : '#FF9800'
    }
    if (selectedRegion.value?.id === continent.id && !quizCorrect.value) {
      return '#F44336'
    }
  }
  if (selectedRegion.value?.id === continent.id) return '#2196F3'
  if (hoveredRegion.value === continent.id) return '#64B5F6'
  return continent.color
}

const isOceanHighlighted = (ocean) => {
  if (props.mode === 'quiz' && quizAnswered.value) {
    if (quizTarget.value?.id === ocean.id) return true
    if (selectedRegion.value?.id === ocean.id && !quizCorrect.value) return true
  }
  return selectedRegion.value?.id === ocean.id
}

const startNewQuiz = () => {
  const randomIndex = Math.floor(Math.random() * allRegions.length)
  quizTarget.value = allRegions[randomIndex]
  quizAnswered.value = false
  quizCorrect.value = false
  selectedRegion.value = null
}

const selectRegion = (region) => {
  if (props.mode === 'quiz') {
    if (quizAnswered.value) return
    
    selectedRegion.value = region
    quizAnswered.value = true
    quizTotal.value++
    
    if (region.id === quizTarget.value?.id) {
      quizCorrect.value = true
      quizScore.value++
    }
  } else {
    selectedRegion.value = selectedRegion.value?.id === region.id ? null : region
    emit('select', selectedRegion.value)
  }
}

watch(() => props.mode, (newMode) => {
  if (newMode === 'quiz') {
    startNewQuiz()
  } else {
    quizTarget.value = null
    quizAnswered.value = false
  }
})

const quizQuestion = computed(() => {
  if (!quizTarget.value) return ''
  const type = quizTarget.value.type === 'ocean' ? '大洋' : '大洲'
  return `请在地图上找到${type}「${quizTarget.value.name}」`
})
</script>

<template>
  <div class="relative">
    <!-- 测试模式题目 -->
    <div v-if="mode === 'quiz'" class="mb-4">
      <div class="card bg-blue-50 border border-blue-200">
        <div class="flex justify-between items-center">
          <div>
            <p class="text-sm text-blue-600 mb-1">测试题目</p>
            <p class="font-medium text-blue-800">{{ quizQuestion }}</p>
          </div>
          <div class="text-right">
            <p class="text-sm text-gray-500">得分</p>
            <p class="text-xl font-bold text-primary">{{ quizScore }}/{{ quizTotal }}</p>
          </div>
        </div>
      </div>
      
      <!-- 答题反馈 -->
      <div v-if="quizAnswered" class="mt-3">
        <div 
          class="p-3 rounded-lg text-sm font-medium"
          :class="quizCorrect ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'"
        >
          <span v-if="quizCorrect">✅ 回答正确！{{ quizTarget?.info }}</span>
          <span v-else>❌ 回答错误，正确答案是「{{ quizTarget?.name }}」。{{ quizTarget?.info }}</span>
        </div>
        <button 
          @click="startNewQuiz"
          class="btn-primary w-full mt-3"
        >
          下一题
        </button>
      </div>
    </div>
    
    <!-- 地图SVG -->
    <svg viewBox="0 0 560 420" class="w-full h-auto rounded-lg overflow-hidden shadow-inner">
      <!-- 海洋背景 -->
      <defs>
        <linearGradient id="oceanGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1a6fc4;stop-opacity:0.15" />
          <stop offset="100%" style="stop-color:#1a6fc4;stop-opacity:0.25" />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="560" height="420" fill="#D4E6F1" />
      <rect x="0" y="0" width="560" height="420" fill="url(#oceanGradient)" />
      
      <!-- 经纬网格 -->
      <g stroke="#B0C4DE" stroke-width="0.3" opacity="0.5">
        <!-- 赤道 -->
        <line x1="0" y1="210" x2="560" y2="210" stroke-dasharray="6,3" stroke-width="0.8" />
        <!-- 回归线 -->
        <line x1="0" y1="155" x2="560" y2="155" stroke-dasharray="3,3" />
        <line x1="0" y1="265" x2="560" y2="265" stroke-dasharray="3,3" />
        <!-- 极圈 -->
        <line x1="0" y1="85" x2="560" y2="85" stroke-dasharray="2,4" />
        <line x1="0" y1="335" x2="560" y2="335" stroke-dasharray="2,4" />
      </g>
      
      <!-- 大洲 -->
      <g v-for="continent in continents" :key="continent.id">
        <path
          :d="continent.path"
          :fill="getContinentColor(continent)"
          stroke="#FFFFFF"
          stroke-width="1.5"
          stroke-linejoin="round"
          class="cursor-pointer transition-all duration-200"
          @click="selectRegion(allRegions.find(r => r.id === continent.id))"
          @mouseenter="hoveredRegion = continent.id"
          @mouseleave="hoveredRegion = null"
        />
      </g>
      
      <!-- 大洋可点击区域 -->
      <g v-for="ocean in oceans" :key="ocean.id">
        <rect
          :x="ocean.x"
          :y="ocean.y"
          :width="ocean.width"
          :height="ocean.height"
          :fill="isOceanHighlighted(ocean) ? 'rgba(33, 150, 243, 0.4)' : 'transparent'"
          stroke="transparent"
          rx="8"
          class="cursor-pointer transition-all duration-200"
          @click="selectRegion(allRegions.find(r => r.id === ocean.id))"
          @mouseenter="hoveredRegion = ocean.id"
          @mouseleave="hoveredRegion = null"
        />
      </g>
      
      <!-- 大洲标签 -->
      <g class="pointer-events-none select-none">
        <text x="130" y="130" text-anchor="middle" class="text-[11px] font-bold drop-shadow-sm" fill="#2C3E50">北美洲</text>
        <text x="150" y="270" text-anchor="middle" class="text-[11px] font-bold drop-shadow-sm" fill="#2C3E50">南美洲</text>
        <text x="300" y="88" text-anchor="middle" class="text-[10px] font-bold drop-shadow-sm" fill="#2C3E50">欧洲</text>
        <text x="298" y="218" text-anchor="middle" class="text-[11px] font-bold drop-shadow-sm" fill="#2C3E50">非洲</text>
        <text x="420" y="125" text-anchor="middle" class="text-[11px] font-bold drop-shadow-sm" fill="#2C3E50">亚洲</text>
        <text x="475" y="290" text-anchor="middle" class="text-[10px] font-bold drop-shadow-sm" fill="#2C3E50">大洋洲</text>
        <text x="300" y="390" text-anchor="middle" class="text-[10px] font-bold drop-shadow-sm" fill="#2C3E50">南极洲</text>
      </g>
      
      <!-- 大洋标签 -->
      <g class="pointer-events-none select-none">
        <text x="80" y="230" text-anchor="middle" class="text-[12px] font-bold" fill="#1A5276" opacity="0.8">太平洋</text>
        <text x="245" y="210" text-anchor="middle" class="text-[10px] font-bold" fill="#1A5276" opacity="0.8">大西洋</text>
        <text x="400" y="265" text-anchor="middle" class="text-[10px] font-bold" fill="#1A5276" opacity="0.8">印度洋</text>
        <text x="290" y="42" text-anchor="middle" class="text-[9px] font-bold" fill="#1A5276" opacity="0.8">北冰洋</text>
      </g>
      
      <!-- 指南针 -->
      <g transform="translate(530, 395)">
        <circle r="16" fill="white" stroke="#999" stroke-width="1" />
        <text y="-4" text-anchor="middle" class="text-[10px] font-bold" fill="#E74C3C">N</text>
        <line x1="0" y1="-12" x2="0" y2="-6" stroke="#E74C3C" stroke-width="2.5" />
        <line x1="0" y1="6" x2="0" y2="12" stroke="#333" stroke-width="1.5" />
      </g>
    </svg>
    
    <!-- 学习模式信息面板 -->
    <div v-if="mode === 'learn' && selectedRegion" class="mt-4 p-4 bg-white rounded-lg shadow-sm border-l-4 border-primary">
      <div class="flex items-center gap-2 mb-2">
        <span class="text-xl">{{ selectedRegion.type === 'ocean' ? '🌊' : '🌍' }}</span>
        <h3 class="font-semibold text-lg">{{ selectedRegion.name }}</h3>
        <span class="text-xs px-2 py-1 bg-gray-100 rounded-full text-gray-500">
          {{ selectedRegion.type === 'ocean' ? '大洋' : '大洲' }}
        </span>
      </div>
      <p class="text-sm text-gray-600">{{ selectedRegion.info }}</p>
    </div>
  </div>
</template>
