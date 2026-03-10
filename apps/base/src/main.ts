import { createApp } from 'vue'
import { setupMicroApp, getPagesLoader } from '@datasphere/micro-app'
import { install } from '@daas-fe/core'
import Avue from '@smallwei/avue'
import '@daas-fe/core/style.css'
import 'element-plus/dist/index.css'
import '@smallwei/avue/lib/index.css'
import App from './App.vue'
import './mock'

const app = createApp(App)
const appCode = 'datasphere-base'

// 初始化微应用
setupMicroApp({
  app,
  appCode,
  pages: getPagesLoader()
}).then(() => {
  // 注册 Avue
  app.use(Avue)
  // 注册组件
  app.use(install)
  app.mount('#app')
})