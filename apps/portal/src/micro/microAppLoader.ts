import WujieVue from 'wujie-vue3'
import { router } from '@daas-fe/core'
import type { AppInfo } from '@/stores/app'

const { setupApp, preloadApp } = WujieVue

/**
 * 生命周期处理
 */
const lifecycles = {
  beforeLoad: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} beforeLoad`)
  },
  beforeMount: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} beforeMount`)
  },
  afterMount: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} afterMount`)
  },
  beforeUnmount: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} beforeUnmount`)
  },
  afterUnmount: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} afterUnmount`)
  },
  activated: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} activated`)
  },
  deactivated: (appWindow: any) => {
    console.log(`[MicroApp] ${appWindow.__WUJIE.id} deactivated`)
  },
  loadError: (url: string, e: Error) => {
    console.error(`[MicroApp] ${url} 加载失败`, e)
  }
}

/**
 * 获取应用入口 URL
 */
export function getEntry(entry: string): string {
  if (entry.startsWith('http')) {
    return entry
  }
  if (entry.startsWith(':')) {
    const host = window.location.host.split(':')[0]
    return `${document.location.protocol}//${host}${entry}`
  }
  return window.origin + entry
}

/**
 * 注册应用路由
 */
function registerAppRoute(app: AppInfo) {
  router.addRoute('portal', {
    name: app.appCode,
    path: `${app.appCode}/:pathMatch(.*)*`,
    component: () => import('@/components/MicroApp.vue'),
    meta: {
      title: app.appName
    }
  })
}

/**
 * 设置微应用
 */
function setupMicroApp(app: AppInfo) {
  setupApp({
    name: app.appCode,
    url: getEntry(app.appEntry),
    exec: true,
    ...lifecycles
  })
}

/**
 * 注册所有子应用
 */
export function registerApps(apps: AppInfo[]) {
  apps.forEach(app => {
    registerAppRoute(app)
    setupMicroApp(app)
  })
}

/**
 * 预加载应用
 */
export function preloadApps(apps: AppInfo[]) {
  apps.forEach(app => {
    preloadApp({
      name: app.appCode,
      url: getEntry(app.appEntry)
    })
  })
}

export default {
  registerApps,
  preloadApps,
  getEntry,
  lifecycles
}