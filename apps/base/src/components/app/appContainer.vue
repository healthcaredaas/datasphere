<template>
  <el-tabs v-model="activeApp" type="card" @tab-change="handleTabChange">
    <el-tab-pane
      v-for="app in apps"
      :key="app.id"
      :label="app.appName"
      :name="app.id"
    >
      <slot :app="app" />
    </el-tab-pane>
  </el-tabs>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ApplicationApi } from '@/api'

interface AppInfo {
  id: string
  appCode: string
  appName: string
}

const activeApp = ref('')
const apps = ref<AppInfo[]>([])
const applicationApi = new ApplicationApi()

const emit = defineEmits<{
  change: [app: AppInfo]
}>()

const handleTabChange = (name: string) => {
  const app = apps.value.find(a => a.id === name)
  if (app) {
    emit('change', app)
  }
}

onMounted(async () => {
  try {
    const result = await applicationApi.list()
    apps.value = result || []
    if (apps.value.length) {
      activeApp.value = apps.value[0].id
    }
  } catch (error) {
    console.error('加载应用列表失败:', error)
  }
})
</script>

<style scoped>
</style>