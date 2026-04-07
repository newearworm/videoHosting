<script setup>
import { computed, onBeforeMount } from 'vue'
import { useVideoStore } from '@/stores/video'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowUpFromBracket } from '@fortawesome/free-solid-svg-icons'
import ErrorMessage from '@/components/base/ErrorMessage.vue'
import VideoUploadForm from '@/components/VideoUploadForm.vue'
import TheProgressBar from '@/components/base/TheProgressBar.vue'
import PreLoader from '@/components/base/PreLoader.vue'
import VideoUploadResult from '@/components/VideoUploadResult.vue'
import ButtonBase from '@/components/base/ButtonBase.vue'


const videoStore = useVideoStore()

const isUploadFormVisible = computed(
  () => !videoStore.isLoading && !videoStore.error && !videoStore.uploadComplete,
)

const showUploadVideoForm = () => {
  videoStore.error = ''
  videoStore.uploadComplete = false
  videoStore.videoInfo = {}
}

onBeforeMount(() => {
  videoStore.init()
})
</script>

<template>
  <div class="flex flex-col gap-8">
    <ErrorMessage v-show="videoStore.error" :error-message="videoStore.error" />

    <VideoUploadForm v-if="isUploadFormVisible" />

    <div v-if="videoStore.isLoading">
      <TheProgressBar
        v-if="videoStore.isLoading"
        :total="videoStore.video.size"
        :total-loaded="videoStore.totalLoaded"
        :percent="videoStore.progress"
        class="mt-4 mb-8"
      />
      <PreLoader v-if="videoStore.totalLoaded === 0" />
    </div>

    <VideoUploadResult v-if="videoStore.uploadComplete" />

    <ButtonBase
      v-if="videoStore.uploadComplete || videoStore.error"
      class="w-fit"
      type="button"
      @click="showUploadVideoForm"
    >
      <FontAwesomeIcon :icon="faArrowUpFromBracket" />
      Загрузить еще
    </ButtonBase>
  </div>
</template>

<style scoped></style>
