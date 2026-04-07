<script setup>
import { ref } from 'vue'
import LayoutContainer from './components/base/LayoutContainer.vue'

const activeTab = ref('listTab')

const changeTab = (tab) => {
  if (activeTab.value === tab) return
  activeTab.value = tab
}

const tabClass = 'flex -mb-px border-b-transparent px-4 py-4'
const tabActiveClass = `border-t border-l border-r border-gray-500 bg-gray-300`
</script>

<template>
  <LayoutContainer>
    <!-- Tabs -->
    <nav>
      <ul class="relative flex border-b border-gray-500" role="tablist">
        <li role="presentation">
          <RouterLink to="/list" :class="tabClass" :exact-active-class="tabActiveClass" role="tab">Список загруженных</RouterLink>
           </li>
        <li role="presentation">
          <RouterLink to="/upload" :class="tabClass" :exact-active-class="tabActiveClass" role="tab"> Загрузить видео</RouterLink>
        </li>
        <li role="presentation">
          <RouterLink to="/code" :class="tabClass" :exact-active-class="tabActiveClass" role="tab">Код вставки</RouterLink>
        </li>
      </ul>
    </nav>

    <!-- Tab panes -->
    <div
      class="tab-content box-border h-full overflow-y-auto border-r border-b border-l border-gray-500 p-4"
    >
      <RouterView />
    </div>
  </LayoutContainer>
</template>
