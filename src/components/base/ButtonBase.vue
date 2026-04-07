<template>
  <button
    class="rounded-md bg-blue-500 px-4 py-2 text-white 
    hover:bg-blue-700 disabled:cursor-not-allowed 
    disabled:bg-gray-300 
    flex gap-2 items-center justify-center"
  >
    <slot> Содержимое кнопки </slot>
  </button>
</template>
