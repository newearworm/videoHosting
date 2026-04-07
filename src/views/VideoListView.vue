<script setup>
import { onBeforeMount } from 'vue'
import { useVideosStore } from '@/stores/videos'
import VideoListFilter from '@/components/VideoListFilter.vue'
import ErrorMessage from '@/components/base/ErrorMessage.vue'
import PreLoader from '@/components/base/PreLoader.vue'
import VideoList from '@/components/VideoList.vue'

const videosStore = useVideosStore()

//Тут потому что иначе isLoading всегда false будет
onBeforeMount(() => {
  videosStore.init()
  videosStore.fetchVideos()
})
</script>

<template>
  <div class="flex flex-col gap-8 py-4" role="tabpanel">
    <VideoListFilter />
    <ErrorMessage v-show="videosStore.error" :error-message="videosStore.error" />
    <PreLoader v-if="videosStore.isLoading" />
    <VideoList v-if="!videosStore.isLoading && !videosStore.error" />
  </div>
</template>
