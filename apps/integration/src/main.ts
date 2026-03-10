import { createApp } from 'vue'
import { setupMicroApp, getPagesLoader } from '@datasphere/micro-app'
import { install } from '@daas-fe/core'
import Avue from '@smallwei/avue'
import '@daas-fe/core/style.css'
import 'element-plus/dist/index.css'
import '@smallwei/avue/lib/index.css'
import App from './App.vue'

const app = createApp(App)
setupMicroApp({ app, appCode: 'datasphere-integration', pages: getPagesLoader() })
  .then(() => { app.use(Avue).use(install).mount('#app') })