<template>
  <WujieVue
    width="100%"
    height="100%"
    :name="name"
    :url="url"
    :sync="true"
    :props="{ app: currentApp }"
  />
</template>

<script setup lang="ts" name="MicroApp">
import { ref, watch } from 'vue'
import { getRoute } from '@daas-fe/core'
import { storeToRefs } from 'pinia'
import { useAppStore } from '@/stores/app'
import { getEntry } from '@/micro/microAppLoader'

const name = ref('')
const url = ref('')

const route = getRoute()
const store = useAppStore()
const { currentApp } = storeToRefs(store)

// 监听当前应用变化
watch(
  () => currentApp.value,
  (app) => {
    if (app) {
      name.value = app.appCode
      url.value = getEntry(app.appEntry)
    }
  },
  { immediate: true }
)

// 监听路由变化
watch(
  () => route.value.query,
  (query) => {
    console.log('[MicroApp] query changed:', query)
  },
  { immediate: true }
)
</script>

<style scoped>
</style>