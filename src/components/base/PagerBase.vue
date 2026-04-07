<script setup>
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import {
  faAngleLeft,
  faAngleRight,
  faAngleDoubleLeft,
  faAngleDoubleRight,
} from '@fortawesome/free-solid-svg-icons'

const activeLink = 'underline hover:text-blue-500 cursor-pointer'
const disabledLink = 'text-gray-400'

const props = defineProps({
  currentPage: {
    type: Number,
    required: true,
  },
  totalPages: {
    type: Number,
    required: true,
  },
  onPageChange: {
    type: Function,
    required: true,
  },
})

const goToPage = (page) => {
  //console.log(page)
  props.onPageChange(page)
}
</script>

<template>
  <ul class="flex w-full items-center justify-center gap-4">
    <li>
      <button
        @click="goToPage(1)"
        :disabled="currentPage === 1"
        :class="currentPage === 1 ? disabledLink : activeLink"
      >
        <span class="sr-only">В начало</span>
        <FontAwesomeIcon :icon="faAngleDoubleLeft" />
      </button>
    </li>
    <li>
      <button
        @click="goToPage(currentPage - 1)"
        :disabled="currentPage === 1"
        :class="currentPage === 1 ? disabledLink : activeLink"
      >
        <span class="sr-only">Предыдущая</span>
        <FontAwesomeIcon :icon="faAngleLeft" />
      </button>
    </li>
    <li>{{ currentPage }}</li>
    <li>
      <button
        @click="goToPage(currentPage + 1)"
        :disabled="currentPage === totalPages"
        :class="currentPage === totalPages ? disabledLink : activeLink"
      >
        <span class="sr-only">Следующая</span>
        <FontAwesomeIcon :icon="faAngleRight" />
      </button>
    </li>
    <li>
      <button
        @click="goToPage(totalPages)"
        :disabled="currentPage === totalPages"
        :class="currentPage === totalPages ? disabledLink : activeLink"
      >
        <span class="sr-only"> В конец</span>
        <FontAwesomeIcon :icon="faAngleDoubleRight" />
      </button>
    </li>
  </ul>
</template>
