<script setup lang="ts">
import ButtonBase from '@/components/base/ButtonBase.vue'
import { faCheck } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/vue-fontawesome'
import { ref } from 'vue'
const videoCode = ref('')

const placeholder = `<iframe width="100%" height="500" src="https://video.cap.ru/clip/f0a001db-5240-4a4d-b768-ddb69881e660" frameborder="0" allowfullscreen></iframe>`

const videoCodeFormSubmit = () => {
  if (!videoCode.value.trim()) return

  const content = JSON.parse(JSON.stringify(videoCode.value))
  console.log('VideoCodeFormSubmit', content)

  if (window.top) {
    window.top.postMessage(
      {
        mceAction: 'setContentFromVideoHostingApp', // Обязательный префикс для TinyMCE
        content: content,
      },
      '*',
    )
  }
}
</script>

<template>
  <form @submit="videoCodeFormSubmit" class="flex flex-col gap-8">
    <div>
      <label for="videoCodeInput">
        Код вставки видео <span class="font-black text-red-500">*</span>
      </label>
      <textarea
        id="videoCodeInput"
        v-model="videoCode"
        class="w-full rounded-md border border-gray-500 bg-white p-2"
        rows="5"
        maxlength="1024"
        :placeholder="placeholder"
        required
      ></textarea>
    </div>

    <ButtonBase type="submit" class="w-fit">
      <FontAwesomeIcon :icon="faCheck" /> Вставить на страницу
    </ButtonBase>
  </form>
</template>
