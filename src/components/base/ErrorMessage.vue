<script setup>
defineProps({
  errorMessage: {
    type: String,
    required: true,    
  },
})
</script>
<template>
  <p class="text-red-700 bg-gray-200 rounded-md shadow py-2 px-4">{{ errorMessage }}</p>
</template>
