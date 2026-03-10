<template>
  <div class="report-list">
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
        <el-tag :type="row.status === 'success' ? 'success' : 'danger'">
          {{ row.status === 'success' ? '通过' : '未通过' }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="report-list">
import { computed, ref, reactive, onMounted } from 'vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { ReportApi } from '@/api'
import { crudOption } from '@/dict'

const resource = 'qualityReport'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: false,
  addBtn: false,
  delBtn: false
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

const reportApi = new ReportApi()
const service = new CrudService(reportApi, data)
service.state.loading = loading
service.state.page = page

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  column: [
    {
      label: '任务名称',
      prop: 'taskName',
      search: true
    },
    {
      label: '规则名称',
      prop: 'ruleName',
      search: true
    },
    {
      label: '检查数量',
      prop: 'totalCount',
      width: 100
    },
    {
      label: '通过数量',
      prop: 'passCount',
      width: 100
    },
    {
      label: '失败数量',
      prop: 'failCount',
      width: 100
    },
    {
      label: '通过率',
      prop: 'passRate',
      width: 100,
      formatter: (row: any) => {
        if (row.totalCount && row.totalCount > 0) {
          return ((row.passCount / row.totalCount) * 100).toFixed(2) + '%'
        }
        return '0%'
      }
    },
    {
      label: '状态',
      prop: 'status',
      type: 'select',
      dicData: [
        { label: '通过', value: 'success' },
        { label: '未通过', value: 'failed' }
      ]
    },
    {
      label: '执行时间',
      prop: 'executeTime',
      type: 'datetime',
      width: 160
    }
  ]
}))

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
.report-list {
  padding: 20px;
}
</style>