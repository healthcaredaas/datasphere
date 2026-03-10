/**
 * 微应用初始化
 * 统一处理子应用的初始化逻辑
 */

import type { App } from 'vue'
import { createPinia } from 'pinia'
import { bootstrap } from '@daas-fe/core'

export interface MicroAppSetupOptions {
  app: App
  appCode: string
  pages?: () => Record<string, () => Promise<any>>
  routes?: any[]
  onReady?: () => void
  onError?: (error: Error) => void
}

/**
 * 初始化子应用
 */
export async function setupMicroApp(options: MicroAppSetupOptions) {
  const { app, appCode, pages, routes = [], onReady, onError } = options

  try {
    // 设置 Pinia
    const pinia = createPinia()
    app.use(pinia)

    // Bootstrap
    await bootstrap({
      app,
      appCode,
      pages: pages ? pages() : undefined,
      routes,
      fetchApp: false, // 子应用不获取应用信息
      fetchMenu: false // 子应用不获取菜单
    })

    // 调用就绪回调
    if (onReady) {
      onReady()
    }

    return app
  } catch (error) {
    console.error('[MicroApp] Setup failed:', error)
    if (onError) {
      onError(error as Error)
    }
    throw error
  }
}

/**
 * 获取页面加载器
 */
export function getPagesLoader() {
  return () => import.meta.glob('@/views/**/*.vue')
}

export default {
  setupMicroApp,
  getPagesLoader
}