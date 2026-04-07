import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

const backendUrl = 'https://localhost:7254'

export default defineConfig({
  //base: './',
  define: {
    'process.env': {}, // This will inline all env variables
  },

  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: backendUrl,
        changeOrigin: true,
        secure: false, // Set to true if your backend is HTTPS with a valid certificate
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },

  plugins: [vue(), vueDevTools(), tailwindcss()],  
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
