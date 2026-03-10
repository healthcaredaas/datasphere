<template>
  <div class="client-list">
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
    >
      <template #authorizedGrantTypes="{ row }">
        <el-tag v-for="item in row.authorizedGrantTypes" :key="item" style="margin-right: 4px">
          {{ item }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="client">
import { computed, ref, reactive, onMounted, watch } from 'vue'
import { hasPermission, CrudApi, CrudService } from '@daas-fe/core'
import { crudOption } from '@/dict'
import useOption from './option'

const resource = 'client'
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

const option = computed(() => ({
  ...crudOption,
  ...useOption()
}))

const clientApi = new CrudApi({ resource: '/api/foundation/rbac/client' })
const service = new CrudService(clientApi, data)

// 使用 service 内部状态
const loading = computed(() => service.state.loading)

const loadData = () => service.getList()

const handleSave = (row: any, done: any, loadingFn: any) => {
  service.add(loadData, row, done, loadingFn)
}

const handleUpdate = (row: any, _index: any, done: any, loadingFn: any) => {
  service.update(loadData, row, _index, done, loadingFn)
}

const handleDelete = (row: any, _index: any) => {
  service.del(loadData, row, _index)
}

const handleSearch = (params: any, done: any) => {
  service.searchChange(loadData, params, done)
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

onMounted(() => {
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.client-list {
  padding: 20px;
}
</style>