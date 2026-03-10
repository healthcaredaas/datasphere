import { createApp } from 'vue'
import { setupMicroApp, getPagesLoader } from '@datasphere/micro-app'
import { install } from '@daas-fe/core'
import Avue from '@smallwei/avue'
import '@daas-fe/core/style.css'
import 'element-plus/dist/index.css'
import '@smallwei/avue/lib/index.css'
import App from './App.vue'

const app = createApp(App)
const appCode = 'datasphere-database'

setupMicroApp({
  app,
  appCode,
  pages: getPagesLoader()
}).then(() => {
  app.use(Avue)
  app.use(install)
  app.mount('#app')
})