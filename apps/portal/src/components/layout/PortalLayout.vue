<template>
  <AdminLayout :show-tags="false" :content-style="contentStyle">
    <template #left-nav>
      <NavMenu
        modal="dark"
        :menu="modules"
        :menu-state="moduleState"
        @change-menu="changeModule"
      />
    </template>
    <template #content>
      <router-view />
    </template>
  </AdminLayout>
</template>

<script setup lang="ts" name="PortalLayout">
import { onMounted, ref, reactive } from 'vue'
import { useArrayFind } from '@vueuse/core'
import { storeToRefs } from 'pinia'
import { AdminLayout, NavMenu, router, getRoute, useMainStore } from '@daas-fe/core'
import { useAppStore, type AppInfo } from '@/stores/app'
import PortalApi from '@/api/portalApi'
import { registerApps } from '@/micro/microAppLoader'
import WujieVue from 'wujie-vue3'

const contentStyle = {
  height: '100%'
}

// wujie 事件监听
const { bus } = WujieVue
bus.$on('micro-route-change', (name: string, path: string) => {
  console.log('[Portal] micro-route-change:', name, path)
})

// Store
const mainStore = useMainStore()
const { app } = storeToRefs(mainStore)
const appStore = useAppStore()
const { setApp, setApps } = appStore

// 模块数据
const modules = ref<any[]>([])
const moduleState = reactive({
  active: null as string | null
})

// 切换模块
const changeModule = (m: AppInfo) => {
  setApp(m)
  moduleState.active = m.appCode
  router.push({ name: m.appCode, params: { pathMatch: '' } })
}

// 从路由初始化应用
const initAppFromRoute = () => {
  const route = getRoute()
  if (route.value.params.pathMatch?.length) {
    const appCode = route.value.params.pathMatch[0] as string
    const foundApp = useArrayFind(modules.value, (val: any) => val.appCode === appCode)
    if (foundApp.value) {
      moduleState.active = appCode
      setApp(foundApp.value as AppInfo)
    }
  }
}

// 加载应用列表
onMounted(async () => {
  try {
    const data = await PortalApi.getApp(app.value.id)
    if (data) {
      modules.value = data.map(m => ({
        ...m,
        name: m.appName,
        code: m.appCode,
        icon: m.appIcon
      }))
      setApps(data)
      registerApps(data)
      initAppFromRoute()
    }
  } catch (error) {
    console.error('[Portal] 加载应用列表失败:', error)
  }
})
</script>

<style scoped>
</style>