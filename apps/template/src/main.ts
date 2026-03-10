/**
 * 微应用模板入口文件
 * 可作为新建子应用的模板
 */
import { createApp } from 'vue'
import { setupMicroApp, getPagesLoader } from '@datasphere/micro-app'
import { install } from '@daas-fe/core'
import Avue from '@smallwei/avue'
import '@daas-fe/core/style.css'
import 'element-plus/dist/index.css'
import '@smallwei/avue/lib/index.css'
import App from './App.vue'

const app = createApp(App)

// 修改 appCode 为你的应用代码
const appCode = 'datasphere-template'

setupMicroApp({ app, appCode, pages: getPagesLoader() })
  .then(() => {
    app.use(Avue)
    app.use(install)
    app.mount('#app')
  })