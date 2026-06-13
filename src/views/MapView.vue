<script setup>
import { ref, onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import MapInteractive from '../components/MapInteractive.vue'

const appStore = useAppStore()
const selectedRegion = ref(null)
const mode = ref('learn')

onMounted(async () => {
  await appStore.loadData()
})

const handleSelect = (region) => {
  selectedRegion.value = region
}

const toggleMode = (newMode) => {
  mode.value = newMode
  selectedRegion.value = null
}
</script>

<template>
  <div class="p-4">
    <h1 class="text-xl font-bold mb-4">🗺️ 世界地图</h1>

    <!-- 模式切换 -->
    <div class="card mb-4">
      <div class="flex gap-2">
        <button
          @click="toggleMode('learn')"
          class="flex-1 py-2 rounded-lg font-medium transition-all"
          :class="mode === 'learn' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
        >
          📖 学习模式
        </button>
        <button
          @click="toggleMode('quiz')"
          class="flex-1 py-2 rounded-lg font-medium transition-all"
          :class="mode === 'quiz' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'"
        >
          📝 测试模式
        </button>
      </div>
      <p class="text-xs text-gray-400 mt-2 text-center">
        {{ mode === 'learn' ? '点击大洲或大洋查看详细信息' : '根据提示在地图上找到对应区域' }}
      </p>
    </div>

    <!-- 地图组件 -->
    <div class="card">
      <MapInteractive :mode="mode" @select="handleSelect" />
    </div>

    <!-- 图例 -->
    <div class="card mt-4">
      <h3 class="font-semibold mb-3 text-gray-700">图例</h3>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <p class="text-xs text-gray-400 mb-2">七大洲</p>
          <div class="space-y-1.5">
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2" style="background-color: #FF6B6B"></div>
              <span class="text-sm text-gray-600">亚洲</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2" style="background-color: #4ECDC4"></div>
              <span class="text-sm text-gray-600">欧洲</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2" style="background-color: #FFE66D"></div>
              <span class="text-sm text-gray-600">非洲</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2" style="background-color: #95E1D3"></div>
              <span class="text-sm text-gray-600">北美洲</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2" style="background-color: #F38181"></div>
              <span class="text-sm text-gray-600">南美洲</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2" style="background-color: #AA96DA"></div>
              <span class="text-sm text-gray-600">大洋洲</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2" style="background-color: #C4E538"></div>
              <span class="text-sm text-gray-600">南极洲</span>
            </div>
          </div>
        </div>
        <div>
          <p class="text-xs text-gray-400 mb-2">四大洋</p>
          <div class="space-y-1.5">
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2 bg-blue-400"></div>
              <span class="text-sm text-gray-600">太平洋</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2 bg-blue-500"></div>
              <span class="text-sm text-gray-600">大西洋</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2 bg-blue-600"></div>
              <span class="text-sm text-gray-600">印度洋</span>
            </div>
            <div class="flex items-center">
              <div class="w-4 h-4 rounded mr-2 bg-blue-300"></div>
              <span class="text-sm text-gray-600">北冰洋</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
