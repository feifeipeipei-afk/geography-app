<script setup>
import { onMounted } from 'vue'
import { useAppStore } from '../stores/app'
import CompareTable from '../components/CompareTable.vue'

const appStore = useAppStore()

onMounted(async () => {
  await appStore.loadData()
})
</script>

<template>
  <div class="p-4 pb-20">
    <h1 class="text-xl font-bold mb-4">⚡ 对比学习</h1>
    
    <div v-if="appStore.loading" class="text-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
    </div>
    
    <div v-else class="space-y-6">
      <CompareTable 
        v-for="comp in appStore.comparisons" 
        :key="comp.id"
        :title="comp.title"
        :items="comp.items"
      />
      
      <div v-if="appStore.comparisons.length === 0" class="text-center text-gray-500 py-8">
        暂无对比数据
      </div>
    </div>
  </div>
</template>
