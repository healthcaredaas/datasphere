<template>
  <div class="job-list">
    <avue-crud
      v-model="form"
      :permission="permission"
      :option="option"
      v-model:page="page"
      :data="data"
      :table-loading="loading"
      @refresh-change="loadData"
      @search-reset="handleSearchReset"
      @search-change="handleSearch"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #status="{ row }">
        <el-tag :type="getStatusType(row.status)">
          {{ getStatusLabel(row.status) }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="job-list">
import { computed, ref, reactive, onMounted, watch } from 'vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { DataJobApi } from '@/api'
import { crudOption, commonDict } from '@/dict'

const resource = 'dataJob'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: false,
  addBtn: false,
  delBtn: false
}))

const data = ref<any[]>([])
const form = ref({})
const page = reactive({
  current: 1,
  size: 10,
  total: 0
})

const tableHeight = useCrudTableHeight(200)

const jobApi = new DataJobApi()
const service = new CrudService(jobApi, data)

// 使用 service 内部状态
const loading = computed(() => service.state.loading)

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  column: [
    {
      label: '任务名称',
      prop: 'name',
      search: true
    },
    {
      label: '所属Pipeline',
      prop: 'pipelineName'
    },
    {
      label: '状态',
      prop: 'status',
      search: true,
      type: 'select',
      dicData: commonDict.jobStatus
    },
    {
      label: '开始时间',
      prop: 'startTime',
      type: 'datetime',
      width: 160
    },
    {
      label: '结束时间',
      prop: 'endTime',
      type: 'datetime',
      width: 160
    },
    {
      label: '耗时',
      prop: 'duration',
      width: 100
    },
    {
      label: '创建时间',
      prop: 'createTime',
      type: 'datetime',
      width: 160
    }
  ]
}))

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    success: 'success',
    running: 'warning',
    failed: 'danger'
  }
  return map[status] || 'info'
}

const getStatusLabel = (status: string) => {
  const item = commonDict.jobStatus.find(d => d.value === status)
  return item?.label || status
}

// 同步分页状态
watch(() => service.state.page, (newPage) => {
  page.current = newPage.current
  page.size = newPage.size
  page.total = newPage.total
}, { deep: true })

const loadData = () => service.getList()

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

onMounted(() => {
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.job-list {
  padding: 20px;
}
</style>