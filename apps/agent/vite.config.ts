import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '@datasphere/micro-app': resolve(__dirname, '../../packages/micro-app/src'),
      '@datasphere/api': resolve(__dirname, '../../packages/shared/api/src'),
      '@datasphere/utils': resolve(__dirname, '../../packages/shared/utils/src')
    }
  },
  server: {
    port: 1811,
    proxy: {
      '/api': {
        target: 'http://localhost:8089',
        changeOrigin: true
      }
    }
  },
  build: { outDir: 'dist' }
})