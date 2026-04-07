<script setup>
import { ref } from 'vue'

import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faSearch,faRefresh } from '@fortawesome/free-solid-svg-icons'
import { useVideosStore } from '@/stores/videos'
import ButtonBase from './base/ButtonBase.vue'

const videosStore = useVideosStore()

const filterInit = {
  search: '',
  dateStart: null,
  dateEnd: null,
}
const filter = ref({...filterInit})

const searchVideoFormSubmit = (formData) => {
  console.log('SearchVideoFormSubmit', formData)

  videosStore.fetchVideos(filter.value)
}

const searchVideoFormReset = () => {
    console.log('SearchVideoFormReset')
    filter.value = filterInit
    videosStore.fetchVideos()
}
</script>
<template>
  <form
    class="flex flex-wrap items-center justify-start gap-4"
    @submit.prevent="searchVideoFormSubmit"
  >
    <input
      id="searchInput"
      v-model="filter.search"
      type="text"
      class="f-full max-w-50 rounded-md border border-gray-500 bg-white p-2"
      maxlength="64"
      placeholder="Искать по тексту"
    />
    <input
      id="dateStartInput"
      v-model="filter.dateStart"
      type="date"
      class="f-full max-w-40 rounded-md border border-gray-500 bg-white p-2"
      placeholder="c"
    />
    <input
      id="dateEndInput"
      v-model="filter.dateEnd"
      type="date"
      class="f-full max-w-40 rounded-md border border-gray-500 bg-white p-2"
      placeholder="по"
    />
    <ButtonBase type="submit" class="py-3">
      <span class="sr-only">Искать</span>
      <FontAwesomeIcon :icon="faSearch" />
    </ButtonBase>
    <ButtonBase type="button" class="py-3" @click="searchVideoFormReset">
      <span class="sr-only">Очистить</span>
      <FontAwesomeIcon :icon="faRefresh" />
    </ButtonBase>
  </form>
</template>
