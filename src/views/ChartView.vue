<script setup>
import ChartDisplay from '../components/ChartDisplay.vue'

const temperatureData = [
  { label: '1月', value: -5, color: 'bg-blue-500' },
  { label: '2月', value: -2, color: 'bg-blue-400' },
  { label: '3月', value: 5, color: 'bg-blue-300' },
  { label: '4月', value: 14, color: 'bg-green-400' },
  { label: '5月', value: 20, color: 'bg-green-500' },
  { label: '6月', value: 26, color: 'bg-yellow-400' },
  { label: '7月', value: 28, color: 'bg-orange-400' },
  { label: '8月', value: 27, color: 'bg-orange-400' },
  { label: '9月', value: 22, color: 'bg-yellow-400' },
  { label: '10月', value: 14, color: 'bg-green-400' },
  { label: '11月', value: 5, color: 'bg-blue-300' },
  { label: '12月', value: -3, color: 'bg-blue-400' }
]

const precipitationData = [
  { label: '1月', value: 3, color: 'bg-blue-200' },
  { label: '2月', value: 5, color: 'bg-blue-200' },
  { label: '3月', value: 10, color: 'bg-blue-300' },
  { label: '4月', value: 25, color: 'bg-blue-400' },
  { label: '5月', value: 35, color: 'bg-blue-500' },
  { label: '6月', value: 80, color: 'bg-blue-600' },
  { label: '7月', value: 180, color: 'bg-blue-700' },
  { label: '8月', value: 160, color: 'bg-blue-600' },
  { label: '9月', value: 50, color: 'bg-blue-500' },
  { label: '10月', value: 20, color: 'bg-blue-400' },
  { label: '11月', value: 8, color: 'bg-blue-300' },
  { label: '12月', value: 2, color: 'bg-blue-200' }
]

const climateZones = [
  { label: '热带雨林', value: 100, color: 'bg-green-600' },
  { label: '热带草原', value: 85, color: 'bg-green-500' },
  { label: '热带季风', value: 80, color: 'bg-green-400' },
  { label: '热带沙漠', value: 20, color: 'bg-yellow-500' },
  { label: '亚热带季风', value: 70, color: 'bg-teal-500' },
  { label: '地中海', value: 50, color: 'bg-orange-400' },
  { label: '温带季风', value: 60, color: 'bg-blue-500' },
  { label: '温带海洋', value: 65, color: 'bg-blue-400' },
  { label: '温带大陆', value: 30, color: 'bg-amber-500' },
  { label: '寒带', value: 15, color: 'bg-gray-500' }
]

const terrainData = [
  { label: '平原', value: 200, color: 'bg-green-400' },
  { label: '丘陵', value: 500, color: 'bg-yellow-400' },
  { label: '高原', value: 1000, color: 'bg-orange-400' },
  { label: '山地', value: 2000, color: 'bg-red-400' },
  { label: '高山', value: 5000, color: 'bg-purple-400' }
]
</script>

<template>
  <div class="p-4">
    <h1 class="text-xl font-bold mb-4">📈 图表</h1>
    
    <div class="space-y-4">
      <ChartDisplay 
        title="🌡️ 气温变化（℃）"
        :data="temperatureData"
        type="bar"
      />
      
      <ChartDisplay 
        title="🌧️ 降水量变化（mm）"
        :data="precipitationData"
        type="bar"
      />
      
      <ChartDisplay 
        title="🌍 气候类型分布"
        :data="climateZones"
        type="comparison"
      />
      
      <ChartDisplay 
        title="⛰️ 地形海拔（米）"
        :data="terrainData"
        type="comparison"
      />
    </div>
  </div>
</template>
