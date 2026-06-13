<script setup>
import { ref } from 'vue'

const props = defineProps({
  title: String,
  items: Array
})

const selectedItem = ref(null)

const selectItem = (name) => {
  selectedItem.value = selectedItem.value === name ? null : name
}
</script>

<template>
  <div class="bg-white rounded-lg shadow-sm overflow-hidden">
    <div class="bg-gray-50 px-4 py-3 border-b">
      <h3 class="font-semibold">{{ title }}</h3>
    </div>
    
    <div class="p-4">
      <div class="grid gap-4" :style="{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }">
        <div 
          v-for="item in items" 
          :key="item.name"
          @click="selectItem(item.name)"
          class="border-2 rounded-lg p-4 cursor-pointer transition-all"
          :class="{
            'border-primary bg-blue-50': selectedItem === item.name,
            'border-gray-200 hover:border-gray-300': selectedItem !== item.name
          }"
        >
          <h4 class="font-medium text-center mb-3 pb-2 border-b">
            {{ item.name }}
          </h4>
          <ul class="space-y-2">
            <li 
              v-for="(feature, index) in item.features" 
              :key="index"
              class="text-sm text-gray-600 flex items-start"
            >
              <span class="text-primary mr-2">•</span>
              {{ feature }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>
