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
    port: 1801,
    proxy: {
      '/oauth2': {
        target: 'http://localhost:30001',
        changeOrigin: true
      },
      '/account': {
        target: 'http://localhost:30001',
        changeOrigin: true
      },
      '/api': {
        target: 'http://localhost:30000',
        changeOrigin: true
      }
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})