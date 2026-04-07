import { computed, ref } from 'vue'
import { defineStore, acceptHMRUpdate } from 'pinia'
import { formatToNetCoreUTCDate } from '../../utils/dateFormatter'

export const useVideosStore = defineStore('videos', () => {
  const error = ref('')
  const isLoading = ref(false)
  const videos = ref([])
  const totalVideos = ref(0)
  const currentPage = ref(0)

  const filter = ref({})

  const errorMessage =
    'К сожалению, сервер не смог обработать ваш запрос. ' +
    'Это может быть связано с проблемами сети, временной недоступностью сервиса или ошибкой в запросе.'

  let options = {}
  function init() {
    options = this.$settings
    console.log('Init videos store')
    //console.log('this.$settings', this.$settings)
  }

  const totalPages = computed(() => Math.ceil(totalVideos.value / options.limit))

  //   /**
  //    * Загрузка файла чанками с повторными попытками
  //    * @param {Number} page - страница
  //    * @param {Number} limit - количество записей
  //    * @param {String} text - строка поиска
  //    * @param {Date} dateStart - дата начала
  //    * @param {Date} dateEnd - дата окончания
  //    **/
  const fetchVideos = async (args) => {
    error.value = ''
    isLoading.value = true
    const { search, dateStart, dateEnd, page } = args || {}
   
    if (page) {
      currentPage.value = page
    } else {
      currentPage.value = 1
    }

    const queryParams = []
    if (search) {
      filter.value.search = search
      queryParams.push(`search=${search}`)
    }
    if (dateStart) {
      filter.value.dateStart = dateStart
      queryParams.push(`dateStart=${formatToNetCoreUTCDate(dateStart)}`)
    }
    if (dateEnd) {
      filter.value.dateEnd = dateEnd
      queryParams.push(`dateEnd=${formatToNetCoreUTCDate(dateEnd)}`)
    }
    queryParams.push(`limit=${options.limit}`)
    if (currentPage.value !== 1) {
      queryParams.push(`page=${currentPage.value}`)
    }

    const endpoint = `${options.api_url.replace(/\/$/, '')}/${options.endpoint_list.replace(/^\//, '')}`
    try {
      const res = await fetch(`${endpoint}?${queryParams.join('&')}`, 
       {
          method: 'GET',
          headers: {
            //Authorization: `Bearer ${token.value}`,
            'X-API-Key': options.api_key,
            'Content-Type': 'application/json',
          },
        })
      if (!res.ok) {
        throw new Error('FetchVideos request error')
      }
      const data = await res.json()
      videos.value = data.items
      totalVideos.value = data.total
    } catch (e) {
      console.error('FetchVideos error', e)
      error.value = errorMessage
    }
    isLoading.value = false
  }

  return {
    isLoading,
    error,
    videos,
    totalVideos,
    totalPages,
    currentPage,
    filter,
    init,
    fetchVideos,
  }
})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useVideosStore, import.meta.hot))
}
