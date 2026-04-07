import { createMemoryHistory, createRouter } from 'vue-router'
import VideoListView from '@/views/VideoListView.vue'

const router = createRouter({
  //history: createWebHistory(import.meta.env.BASE_URL),
  history: createMemoryHistory(),

  routes: [
    { path: '', redirect: '/list' },
    { path: '/', redirect: '/list' },

    //history: createWebHistory(import.meta.env.BASE_URL),
    // {
    //   path: '/api/test',
    //   redirect: '/list',
    // },
    // {
    //   path: '/example/index.html',
    //   redirect: '/list',
    // },
    // {
    //   path: '/admin/tinymceplugin/uploadvideo',
    //   redirect: '/list',
    // },
    {
      path: '/list',
      name: 'list',
      component: VideoListView,
    },
    {
      path: '/upload',
      name: 'upload',
      component: () => import('../views/VideoUploadView.vue'),
    },
    {
      path: '/code',
      name: 'code',
      component: () => import('../views/VideoCodeView.vue'),
    },
  ],
})

export default router
