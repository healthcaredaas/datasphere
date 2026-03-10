<template>
  <div class="pipeline-list">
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
          v-if="row.status !== 'running'"
          type="success"
          :size="size"
          link
          @click="handleStart(row)"
        >
          启动
        </el-button>
        <el-button
          v-else
          type="warning"
          :size="size"
          link
          @click="handleStop(row)"
        >
          停止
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

<script setup lang="ts" name="pipeline-list">
import { computed, ref, reactive, onMounted, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { PipelineApi, ProjectApi } from '@/api'
import { crudOption, commonDict } from '@/dict'
import useOption from './option'

const resource = 'pipeline'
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
const dicProject = ref<any[]>([])

const tableHeight = useCrudTableHeight(200)

const pipelineApi = new PipelineApi()
const service = new CrudService(pipelineApi, data)

// 使用 service 内部状态
const loading = computed(() => service.state.loading)

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  ...useOption({ dicProject: dicProject.value })
}))

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    running: 'success',
    stopped: 'info',
    error: 'danger'
  }
  return map[status] || 'info'
}

const getStatusLabel = (status: string) => {
  const item = commonDict.pipelineStatus.find(d => d.value === status)
  return item?.label || status
}

// 同步分页状态
watch(() => service.state.page, (newPage) => {
  page.current = newPage.current
  page.size = newPage.size
  page.total = newPage.total
}, { deep: true })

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

const handleStart = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要启动该Pipeline吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await pipelineApi.start(row.id)
    ElMessage.success('启动成功')
    loadData()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '启动失败')
    }
  }
}

const handleStop = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要停止该Pipeline吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await pipelineApi.stop(row.id)
    ElMessage.success('停止成功')
    loadData()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '停止失败')
    }
  }
}

onMounted(async () => {
  // 加载项目列表
  const projectApi = new ProjectApi()
  dicProject.value = await projectApi.list() || []

  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.pipeline-list {
  padding: 20px;
}
</style>