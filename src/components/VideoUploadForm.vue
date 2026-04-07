<script setup>
import { computed, inject, ref } from 'vue'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { faArrowUpFromBracket, faFile } from '@fortawesome/free-solid-svg-icons'
import ButtonBase from './base/ButtonBase.vue'
import { useVideoStore } from '@/stores/video'
import { formatDate } from '../../utils/dateFormatter'

const options = inject('options')
const videoStore = useVideoStore()

const dataFormatOption = {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: 'numeric',
  minute: 'numeric',
}

const fileDataInit = {
  title: '',
  description: '',
}
const fileData = ref({ ...fileDataInit })
const file = ref(null)
const fileError = ref(null)

const isUploadFormSuccess = computed(
  () => file.value && file.value.size > 0 && fileData.value.title,
)

const fileInputChange = (event) => {
  file.value = null
  //Access the FileList object from the event target
  const selectedFiles = event.target.files

  if (selectedFiles && selectedFiles.length > 0) {
    console.log('File selected:', selectedFiles[0].name)

    if (!videoStore.verifyAccept(selectedFiles[0].type, selectedFiles[0].name)) {
      console.log('File error: not allowed type', selectedFiles[0].type)
      fileError.value = 'Ошибка, выбран недопустимый тип файла'
      return
    }

    if (selectedFiles[0].size > options.max_file_size) {
      console.log('File error: not allowed size', selectedFiles[0].size)
      fileError.value = 'Ошибка, выбран слишком большой файл'
      return
    }

    file.value = selectedFiles[0]
  }
}

const uploadVideoFormChange = () => {
  console.log('formChange')
}

const uploadVideoFormSubmit = async (formData) => {
  console.log('UploadVideoFormSubmit', formData)
  videoStore.totalLoaded = 0
  videoStore.progress = 0
  await videoStore.uploadFileChunked(file.value, fileData.value)
}
</script>
<template>
  <form
    class="flex flex-col gap-4"
    @submit.prevent="uploadVideoFormSubmit"
    @change="uploadVideoFormChange"
  >
    <div class="flex flex-col">
      <label for="fileNameInput"
        >Название видео&nbsp;<span class="text-sm font-bold text-red-500">*</span></label
      >
      <input
        v-model="fileData.title"
        id="fileNameInput"
        type="text"
        class="w-full rounded-md border border-gray-500 bg-white p-2"
        maxlength="512"
        placeholder="Видео с ИИ-котами"
        required
      />
    </div>
    <div class="flex flex-col">
      <label for="fileDescInput">Краткое описание к видео</label>
      <textarea
        v-model="fileData.description"
        id="fileDescInput"
        class="w-full rounded-md border border-gray-500 bg-white p-2"
        rows="5"
        maxlength="1024"
        placeholder="Рыжий толстый кот и его невероятные приключения. ИИ продолжает удивлять — посмотрите, как реалистично выглядят эти лапки!"
      >
      </textarea>
    </div>
    <div class="pt-4">
      <div class="flex gap-4">
        <label for="fileUploadInput"
          >Файл&nbsp;<span class="text-sm font-bold text-red-500">*</span></label
        >

        <input
          id="fileUploadInput"
          type="file"
          class="block w-full text-blue-500 file:mr-4 file:rounded-md file:border-0 file:bg-blue-500 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-blue-700"
          :accept="options.file_types"
          @change="fileInputChange"
          placeholder="Выбрать файл"
          title="Выбрать файл"
          required
        />
      </div>
      <p>
        <span class="text-sm text-gray-500"> ** Допустимые форматы: {{ options.file_types }} </span
        ><br />
        <span class="text-sm text-gray-500">
          ** Допустимый размер файла: не более
          {{ options.max_file_size / 1024 / 1024 }} Мб
        </span>
      </p>

      <div v-if="fileError" class="text-sm text-red-500">{{ fileError }}</div>

      <div v-if="file" class="mt-4 font-bold">
        <FontAwesomeIcon :icon="faFile" /> {{ file.name }} ({{
          (file.size / 1024 / 1024).toFixed(2)
        }}
        Мб, last modified: {{ formatDate(new Date(file.lastModified), dataFormatOption) }})
      </div>
    </div>

    <ButtonBase type="submit" class="mt-8 w-fit" :disabled="!isUploadFormSuccess">
      <FontAwesomeIcon :icon="faArrowUpFromBracket" />
      Загрузить
    </ButtonBase>
  </form>
</template>
