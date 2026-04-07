<script setup>
import { computed, inject } from 'vue'

import { useVideosStore } from '@/stores/videos'
import { formatDate } from '../../utils/dateFormatter'
import ButtonBase from './base/ButtonBase.vue'
import PagerBase from './base/PagerBase.vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faCheck, faFileCircleXmark, faHourglass1 } from '@fortawesome/free-solid-svg-icons'

const options = inject('options')
const videosStore = useVideosStore()

const dateFormatOption = {
  day: 'numeric',
  month: 'numeric',
  year: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
}

const posterUrl = (item) =>
  `${options.api_url.replace(/\/$/, '')}/${item.preview?.replace(/^\/+/, '')}`

const sourceUrl = (item) =>
  `${options.api_url.replace(/\/$/, '')}/${options.endpoint_list.replace(/\/$/, '').replace(/^\/+/, '')}/${item.id}`

const sizes = computed(() => {
  var s = options.video_container.split(/[,;|]/).filter(Boolean)
  if (s.length < 2) {
    s = [640, 360]
  }
  return s
})

const appendContent = (item) => {
  const code = `<figure class="fsvideo_container">
    <video controls poster="${posterUrl(item)}" width="${sizes.value[0]}" height="${sizes.value[1]}">
      <source src="${sourceUrl(item)}" type="video/mp4" codecs="avc1.42E01E, mp4a.40.2" style="max-width:100%; height:auto; aspect-ratio:16/9;" loading="lazy">
    </video>
    <figcaption>${item.title}</figcaption>
  </figure>&nbsp;`
    .replace(/[\n\r\t]/gm, '')
    .replace(/\s\s+/g, ' ')

  const content = JSON.parse(JSON.stringify(code))
  console.log('AppendContent', content)

  if (window.top) {
    window.top.postMessage(
      {
        mceAction: 'setContentFromVideoHostingApp', // Обязательный префикс для TinyMCE
        content: content,
      },
      '*',
    )

    if (window.top === window.self)
      alert(
        'Следующее сообщение будет отправлено в window.top через postMessage: ' +
          JSON.stringify({
            mceAction: 'setContentFromVideoHostingApp', // Обязательный префикс для TinyMCE
            content: content,
          }),
      )
  }
}

const changePageHandler = (page) => {
  const args = { ...videosStore.filter, page }
  console.log('ChangePageHandler', args)
  videosStore.fetchVideos(args)
}
</script>

<template>
  <div class="relative flex flex-col gap-8">
    <ul v-if="videosStore.videos.length" class="flex flex-col gap-4">
      <li
        v-for="video in videosStore.videos"
        :key="video.id"
        class="border-b-2 border-b-gray-300 pb-2"
      >
        <div class="flex items-start justify-between gap-4">
          <div class="flex w-44 shrink-0 justify-center bg-gray-300">
            <img :src="posterUrl(video)" class="max-h-28 object-cover" :alt="`originalId: ${video.id}`" />
          </div>
          <div class="grow">
            <div class="flex gap-2 text-sm font-bold">
              <div>
                {{ formatDate(video.uploaded_at, dateFormatOption) }}
              </div>

              <div v-if="video.is_processing" class="text-red-500">
                <FontAwesomeIcon :icon="faHourglass1" />
                <span class="sr-only">Видео обрабатывается</span>
              </div>
              <div v-else-if="video.is_error" class="text-red-500">
                <FontAwesomeIcon :icon="faFileCircleXmark" />
                <span class="sr-only">Ошибка конвертации</span>
              </div>
            </div>

            <div>
              <span class="pr-1">{{ video.title }}</span>
              <span class="text-gray-500">( {{ video.filename }} )</span>
            </div>
            <div class="mb-2 text-sm text-gray-500">
              размер: {{ (parseInt(video.size) / 1024 / 1024).toFixed(2) }} Mb / время:
              {{ video.duration.toFixed(1) }} сек
            </div>

            <ButtonBase type="button" class="text-nowrap" @click="appendContent(video)">
              <FontAwesomeIcon :icon="faCheck" /> Вставить на страницу
            </ButtonBase>
          </div>
        </div>
        <details v-if="video.description" class="mb-2">
          <summary class="font-bold">Описание</summary>
          <div class="text-sm">
            <p class="whitespace-pre-wrap">{{ video.description }}</p>
          </div>
        </details>
      </li>
    </ul>

    <PagerBase
      v-if="videosStore.totalPages > 1"
      :total-pages="videosStore.totalPages"
      :current-page="videosStore.currentPage"
      @page-change="changePageHandler"
    />
    <p v-if="videosStore.totalVideos">
      <span class="text-gray-500"
        >Всего: {{ videosStore.totalVideos }} / страниц: {{ videosStore.totalPages }}</span
      >
    </p>
    <p v-else class="text-gray-500">
      По заданным условиям поиска ничего не найдено. Попробуйте изменить параметры запроса.
    </p>
  </div>
</template>
