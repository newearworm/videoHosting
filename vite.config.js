import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  //base: '/example/',
  define: {
    'process.env': {}, // This will inline all env variables
  },
  plugins: [vue(), tailwindcss()], 
  //assetsInclude: ['**/*.ttf'],
  build: {
    outDir: 'dist',
    assetsDir: '',
    chunkSizeWarningLimit: 1500,

    rollupOptions: {
      input: './src/main-build.js',
      output: {
        dir: 'dist',
        format: 'iife', // сразу выполняется и прикрепляется к window
        name: 'VideoHostingApp', // глобальное имя для IIFE
        exports: 'named', // Указываем, что мы используем именованный экспорт
        entryFileNames: 'video-hosting.js',
        // globals: {
        //   // Если мы используем внешние зависимости, то указываем их глобальные имена
        //   // Но если мы включаем Vue в бандл, то не нужно указывать внешние зависимости
        // },
        assetFileNames: (assetInfo) => {
          // Check if the asset is a font file (adjust extensions as needed)
          if (/\.(woff2?|eot|ttf|otf)$/.test(assetInfo.name)) {
            // Place in an "fonts" directory and use the original name
            //return `assets/fonts/[name].[ext]`
            return `[name].[ext]`
          }
          // Default behavior for other assets (e.g., images, css)
          //return `assets/[name].[hash].[ext]`
          return `[name].[hash].[ext]`
        },
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
