import { createApp } from 'vue'
import { bootstrap, useAppConfig, router } from '@daas-fe/core'
import { install } from '@daas-fe/core'
import '@daas-fe/core/style.css'
import 'element-plus/dist/index.css'
import WujieVue from 'wujie-vue3'
import Portal from '@/Portal.vue'
import { routes } from '@/router'
import './mock'

const app = createApp(Portal)
const appCode = 'portal'

// 使用 wujie 微前端
app.use(WujieVue)

// 配置应用
useAppConfig(appCode, {
  layout: () => import('@/components/layout/PortalLayout.vue')
})

// Bootstrap
bootstrap({
  app,
  appCode,
  routes: routes(appCode),
  fetchApp: true,
  fetchMenu: true
}).then(() => {
  app.use(install)
  app.mount('#app')
})