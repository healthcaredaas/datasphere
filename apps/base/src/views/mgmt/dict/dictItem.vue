<template>
  <div class="dict-item-list">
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
      @search-reset="handleSearchReset"
      @search-change="handleSearch"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup lang="ts" name="dictItem">
import { computed, ref, reactive, watch } from 'vue'
import { hasPermission, CrudApi, CrudService } from '@daas-fe/core'
import useOption from './dictItemOption'

const props = defineProps<{
  dictId: string
}>()

const resource = 'dictItem'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const data = ref<any[]>([])
const form = ref({})
const page = reactive({
  current: 1,
  size: 10,
  total: 0
})

const option = computed(() => useOption())

const dictItemApi = new CrudApi({ resource: '/api/foundation/mgmt/dict-item' })
const service = new CrudService(dictItemApi, data)

// 使用 service 内部状态
const loading = computed(() => service.state.loading)

const loadData = () => {
  if (!props.dictId) return
  service.getList({ dictId: props.dictId })
}

const handleSave = (row: any, done: any, loadingFn: any) => {
  const saveData = { ...row, dictId: props.dictId }
  service.add(loadData, saveData, done, loadingFn)
}

const handleUpdate = (row: any, _index: any, done: any, loadingFn: any) => {
  service.update(loadData, row, _index, done, loadingFn)
}

const handleDelete = (row: any, _index: any) => {
  service.del(loadData, row, _index)
}

const handleSearch = (params: any, done: any) => {
  service.searchChange(() => service.getList({ dictId: props.dictId }), params, done)
}

const handleSearchReset = () => {
  service.refreshChange(loadData)
}

const handleSizeChange = (val: number) => {
  service.sizeChange(loadData, val)
}

const handleCurrentChange = (val: number) => {
  service.currentChange(loadData, val)
}

// 同步分页状态
watch(() => service.state.page, (newPage) => {
  page.current = newPage.current
  page.size = newPage.size
  page.total = newPage.total
}, { deep: true })

watch(() => props.dictId, () => {
  loadData()
}, { immediate: true })
</script>

<style scoped>
.dict-item-list {
  padding: 10px;
}
</style>