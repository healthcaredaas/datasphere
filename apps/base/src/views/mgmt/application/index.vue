<template>
  <div class="application-list">
    <avue-crud
      v-model="form"
      :permission="permission"
      :option="option"
      v-model:page="page"
      :data="data"
      :table-loading="loading"
      @row-save="handleSave"
      @row-update="handleUpdate"
      @row-del="handleDelete"
      @refresh-change="loadData"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #appIcon="{ row }">
        <el-icon v-if="row.appIcon"><component :is="row.appIcon" /></el-icon>
      </template>
      <template #isMicroApp="{ row }">
        <el-tag :type="row.isMicroApp ? 'success' : 'info'">
          {{ row.isMicroApp ? '微应用' : '主应用' }}
        </el-tag>
      </template>
      <template #status="{ row }">
        <el-tag :type="row.status ? 'success' : 'danger'">
          {{ row.status ? '启用' : '禁用' }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="application">
import { computed, ref, reactive, onMounted } from 'vue'
import { hasPermission, CrudApi } from '@daas-fe/core'
import useOption from './option'

const resource = 'application'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const loading = ref(false)
const data = ref<any[]>([])
const form = ref({})
const page = reactive({
  current: 1,
  size: 10,
  total: 0
})

const dicParentApp = ref<any[]>([])
const option = computed(() => useOption({ dicParentApp: dicParentApp.value }))

const appApi = new CrudApi({ resource: '/api/foundation/mgmt/application' })

const loadParentApps = async () => {
  try {
    const result = await appApi.tree()
    dicParentApp.value = result || []
  } catch (error) {
    console.error('加载应用树失败:', error)
  }
}

const loadData = async () => {
  loading.value = true
  try {
    const result = await appApi.page({
      current: page.current,
      size: page.size
    })
    data.value = result.records || []
    page.total = result.total || 0
  } catch (error) {
    console.error('加载应用列表失败:', error)
  } finally {
    loading.value = false
  }
}

const handleSave = async (row: any, done: any, loadingFn: any) => {
  try {
    await appApi.add(row)
    done()
    loadData()
  } catch (error) {
    loadingFn()
    console.error('保存失败:', error)
  }
}

const handleUpdate = async (row: any, _index: any, done: any, loadingFn: any) => {
  try {
    await appApi.update(row)
    done()
    loadData()
  } catch (error) {
    loadingFn()
    console.error('更新失败:', error)
  }
}

const handleDelete = async (row: any) => {
  try {
    await appApi.delete(row.id)
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
  }
}

const handleSizeChange = (val: number) => {
  page.size = val
  page.current = 1
  loadData()
}

const handleCurrentChange = (val: number) => {
  page.current = val
  loadData()
}

onMounted(async () => {
  await loadParentApps()
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.application-list {
  padding: 20px;
}
</style>