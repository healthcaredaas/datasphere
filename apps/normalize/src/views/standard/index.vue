<template>
  <div class="standard-list">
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
      <template #menu="{ size, row }">
        <el-button
          v-if="row.status === 'draft'"
          type="success"
          :size="size"
          link
          @click="handlePublish(row)"
        >
          发布
        </el-button>
        <el-button
          v-if="row.status === 'published'"
          type="warning"
          :size="size"
          link
          @click="handleUnpublish(row)"
        >
          下架
        </el-button>
      </template>
      <template #status="{ row }">
        <el-tag :type="getStatusType(row.status)">
          {{ getStatusLabel(row.status) }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="standard-list">
import { computed, ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { StandardApi } from '@/api'
import { crudOption, commonDict } from '@/dict'
import useOption from './option'

const resource = 'standard'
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

const tableHeight = useCrudTableHeight(200)

const standardApi = new StandardApi()
const service = new CrudService(standardApi, data)
service.state.loading = loading
service.state.page = page

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  ...useOption()
}))

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    draft: 'info',
    published: 'success',
    unpublished: 'warning'
  }
  return map[status] || 'info'
}

const getStatusLabel = (status: string) => {
  const item = commonDict.standardStatus.find(d => d.value === status)
  return item?.label || status
}

const loadData = () => service.getList()

const handleSave = (row: any, done: any, loadingFn: any) => {
  service.add(loadData, row, done, loadingFn)
}

const handleUpdate = (row: any, index: any, done: any, loadingFn: any) => {
  service.update(loadData, row, index, done, loadingFn)
}

const handleDelete = (row: any, index: any) => {
  service.del(loadData, row, index)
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

const handlePublish = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要发布该标准吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await standardApi.publish(row.id)
    ElMessage.success('发布成功')
    loadData()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '发布失败')
    }
  }
}

const handleUnpublish = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要下架该标准吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await standardApi.unpublish(row.id)
    ElMessage.success('下架成功')
    loadData()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '下架失败')
    }
  }
}

onMounted(() => {
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.standard-list {
  padding: 20px;
}
</style>