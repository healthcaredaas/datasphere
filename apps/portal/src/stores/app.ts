import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { MicroAppConfig } from '@datasphere/micro-app'

export interface AppInfo {
  id: string
  appCode: string
  appName: string
  appIcon?: string
  appEntry: string
  description?: string
}

export const useAppStore = defineStore('portal-app', () => {
  const currentApp = ref<AppInfo | null>(null)
  const apps = ref<AppInfo[]>([])

  const setApp = (app: AppInfo) => {
    currentApp.value = app
  }

  const setApps = (appList: AppInfo[]) => {
    apps.value = appList
  }

  const getAppByCode = (code: string) => {
    return apps.value.find(app => app.appCode === code)
  }

  return {
    currentApp,
    apps,
    setApp,
    setApps,
    getAppByCode
  }
})