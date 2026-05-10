import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        expertise: resolve(__dirname, 'expertise.html'),
        booking: resolve(__dirname, 'book-online.html')
      }
    }
  }
})
