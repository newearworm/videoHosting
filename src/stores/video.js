import { defineStore, acceptHMRUpdate } from 'pinia'
import { ref } from 'vue'

export const useVideoStore = defineStore('video', () => {
  const error = ref('')
  const isLoading = ref(false)
  const progress = ref(0)
  const totalLoaded = ref(0)
  const uploadComplete = ref(false)

  const errorMessage =
    'К сожалению, сервер не смог обработать ваш запрос. ' +
    'Это может быть связано с проблемами сети, временной недоступностью сервиса или ошибкой в запросе.'
  const videoInit = {
    size: 0,
    fileName: '',
    type: '',
    lastModified: 0,
    lastModifiedDate: '',
    title: '',
    description: '',
    date: null,
  }
  const video = ref(videoInit)
  const videoInfo = ref({})

  let options = {}
  function init() {
    options = this.$settings
    console.log('Init video store')
    //console.log('this.$settings', this.$settings)
  }

  /**
   * Загрузка файла чанками с повторными попытками
   * @param {File} file - выбранный файл
   **/
  const uploadFileChunked = async (file, data) => {
    error.value = ''
    isLoading.value = true
    console.log('Start sending file to server')

    video.value = {
      id: crypto.randomUUID(),
      size: file.size,
      fileName: file.name,
      type: file.type,
      lastModified: file.lastModified,
      lastModifiedDate: file.lastModifiedDate,
      title: data.title,
      description: data.description,
      date: new Date(),
      chunks: Math.ceil(file.size / options.chunk_size),
    }
    console.log(video.value)

    let uploadedSize = 0
    const totalChunks = video.value.chunks
    let chunkIndex = 0 // инициализация счётчика

    const endpoint = `${options.api_url.replace(/\/$/, '')}/${options.endpoint_upload.replace(/^\//, '')}`
    try {
      while (chunkIndex < totalChunks) {
        const result = await uploadChunk(chunkIndex, uploadedSize)
        uploadedSize += result.chunkSize

        // Последний чанк
        if (chunkIndex === totalChunks - 1) {
          console.log('uploadFileChunked: ', result.responseText)
          const res = JSON.parse(result.responseText)

          if (!res || !res.isSuccess) {
            throw new Error('UploadFileChunked request error')
          } else {
            videoInfo.value = res.data
            video.value = videoInit
            uploadComplete.value = true
          }
        }
        chunkIndex++
      }
    } catch (e) {
      console.log('UploadFileChunked error', e)
      error.value = errorMessage
    }

    isLoading.value = false

    function uploadChunk(chunkIndex, uploadedSize) {
      let uploadChunckPromise = new Promise((resolve, reject) => {
        const start = chunkIndex * options.chunk_size
        const end = Math.min(start + options.chunk_size, file.size)
        const chunkBlob = file.slice(start, end)
        const chunkSize = end - start

        let attempts = 0

        const attempt = () => {
          attempts++
          const xhr = new XMLHttpRequest()
          xhr.open('POST', endpoint, true)
          // The browser sets the Content-Type header automatically
          //xhr.setRequestHeader('Content-Type', 'application/json')
          xhr.setRequestHeader('X-API-KEY', options.api_key)

          const formData = new FormData()
          formData.append('UploadId', video.value.id)
          formData.append('FileChunk', chunkBlob, video.value.fileName)
          formData.append('FileName', video.value.fileName)
          formData.append('TotalChunks', video.value.chunks)
          formData.append('ChunkIndex', chunkIndex)
          formData.append('Title', video.value.title)
          formData.append('Description', video.value.description)

          xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) {
              totalLoaded.value = uploadedSize + e.loaded
              progress.value = (totalLoaded.value / video.value.size) * 100
            }
          }

          xhr.onload = () => {
            if (xhr.status >= 200 && xhr.status < 300) {
              // Success
              resolve({
                responseText: xhr.responseText,
                chunkSize: chunkSize,
              })
            } else if (xhr.status == 422) {
              // File proccessing error
              reject(new Error(`Ошибка при сохранении файла: ${xhr.status} ${xhr.statusText}`))
            } else {
              // HTTP error
              if (attempts < options.max_retries) {
                setTimeout(attempt, options.retry_delay)
              } else {
                reject(
                  new Error(
                    `Ошибка загрузки чанка ${chunkIndex} после ${options.max_retries} попыток: ${xhr.status} ${xhr.statusText}`,
                  ),
                )
              }
            }
          }

          xhr.onerror = () => {
            if (attempts < options.max_retries) {
              setTimeout(attempt, options.retry_delay)
            } else {
              reject(
                new Error(
                  `Сетевая ошибка при загрузке чанка ${chunkIndex} после ${options.max_retries} попыток`,
                ),
              )
            }
          }

          xhr.send(formData)
        }

        attempt()
      })

      uploadChunckPromise.catch((error) => {
        console.error('uploadChunckPromise', error)
        isLoading.value = false
        error.value = errorMessage
      })

      return uploadChunckPromise
    }
  }

  function verifyAccept(fileType, fileName) {
    const acceptString = options.file_types
    const acceptTypes = acceptString.split(',').map((type) => type.trim())

    for (const type of acceptTypes) {
      // Handle full MIME types (e.g., 'image/png')
      if (type === fileType) return true

      // Handle generic MIME types (e.g., 'image/*')
      if (type.endsWith('/*') && fileType.startsWith(type.slice(0, -1))) return true

      // Handle file extensions (e.g., '.jpg')
      if (type.startsWith('.') && fileName.toLowerCase().endsWith(type.toLowerCase())) return true
    }
    return false
  }

  return {
    video,
    error,
    isLoading,
    progress,
    totalLoaded,
    uploadComplete,
    videoInfo,
    init,
    verifyAccept,
    uploadFileChunked,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useVideoStore, import.meta.hot))
}
