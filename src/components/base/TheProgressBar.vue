<script setup>
import { computed } from 'vue'

const props = defineProps({
  percent: {
    type: Number,
    default: 0,
  },
  totalLoaded: {
    type: Number,
    default: 0,
  },
  total: { type: Number, default: 0 },
})

const width = computed(() => `width:${props.percent}%`)
const totalLoadedMb = computed(() => props.totalLoaded / (1024 * 1024))
const totalMb = computed(() => props.total / (1024 * 1024))
</script>

<template>
  <div class="flex flex-col gap-2">
    <div class="h-2.5 w-full rounded-full bg-gray-200 dark:bg-gray-700">
      <div class="h-2.5 rounded-full bg-blue-600" :style="width"></div>
    </div>
    <div class="text-gray-500">
      <span>Загружено: </span> <span>{{ totalLoadedMb.toFixed(1) }} из {{ totalMb.toFixed(1) }} Мб</span>
    </div>
  </div>
</template>
