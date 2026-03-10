<template>
  <div class="property-list">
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
    />
  </div>
</template>

<script setup lang="ts" name="property">
import { computed, ref, reactive, onMounted } from 'vue'
import { hasPermission, CrudApi } from '@daas-fe/core'
import useOption from './option'

const resource = 'property'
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

const option = computed(() => useOption())

const propertyApi = new CrudApi({ resource: '/api/foundation/mgmt/property' })

const loadData = async () => {
  loading.value = true
  try {
    const result = await propertyApi.page({
      current: page.current,
      size: page.size
    })
    data.value = result.records || []
    page.total = result.total || 0
  } catch (error) {
    console.error('加载配置列表失败:', error)
  } finally {
    loading.value = false
  }
}

const handleSave = async (row: any, done: any, loadingFn: any) => {
  try {
    await propertyApi.add(row)
    done()
    loadData()
  } catch (error) {
    loadingFn()
    console.error('保存失败:', error)
  }
}

const handleUpdate = async (row: any, _index: any, done: any, loadingFn: any) => {
  try {
    await propertyApi.update(row)
    done()
    loadData()
  } catch (error) {
    loadingFn()
    console.error('更新失败:', error)
  }
}

const handleDelete = async (row: any) => {
  try {
    await propertyApi.delete(row.id)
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

onMounted(() => {
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.property-list {
  padding: 20px;
}
</style>