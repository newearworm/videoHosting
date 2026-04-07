<script setup>
import { useVideoStore } from '@/stores/video';
import { formatDate } from '../../utils/dateFormatter';

const videoStore = useVideoStore()

// const addVideoToPage = () => {
//   alert('Код загруженного видео успешно вставлен на страницу: ' + videoStore.videoInfo.id)
// }

</script>
<template>
    <div v-if="videoStore.uploadComplete">
      <h2 class="text-2xl font-bold">Файл загружен:</h2>
      <p>Id: {{ videoStore.videoInfo.id }}</p>
      <p>{{ videoStore.videoInfo.filename }}</p>
      <p>
        {{
          formatDate(videoStore.videoInfo.uploaded_at, {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
          })
        }}
        <span class="text-gray-500"> (server time: {{ videoStore.videoInfo.uploaded_at }} )</span>
      </p>
      <p class="my-4 font-bold">
        Для вставки на страницу перейдите на вкладку "Список загруженных", выберите нужный из списка
        и нажмите "Вставить на страницу"
      </p>
      <!-- <ButtonBase type="button" @click="addVideoToPage" class="mt-4 mb-8">
        Вставить код видео на страницу
      </ButtonBase> -->
    </div>
</template>