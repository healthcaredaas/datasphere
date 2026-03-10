<template>
  <div class="log-list">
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
      <template #menu-left>
        <el-button type="primary" @click="handleExport">
          <el-icon><Download /></el-icon>
          导出日志
        </el-button>
      </template>
      <template #menu="{ size, row }">
        <el-button type="primary" :size="size" link @click="showDetail(row)">
          详情
        </el-button>
      </template>
      <template #status="{ row }">
        <el-tag :type="row.status === 'success' ? 'success' : 'danger'">
          {{ row.status === 'success' ? '成功' : '失败' }}
        </el-tag>
      </template>
    </avue-crud>

    <!-- 详情弹窗 -->
    <el-dialog
      v-model="detailVisible"
      title="日志详情"
      width="700px"
      destroy-on-close
    >
      <el-descriptions :column="2" border>
        <el-descriptions-item label="任务名称">
          {{ currentLog?.jobName }}
        </el-descriptions-item>
        <el-descriptions-item label="Pipeline">
          {{ currentLog?.pipelineName }}
        </el-descriptions-item>
        <el-descriptions-item label="状态">
          <el-tag :type="currentLog?.status === 'success' ? 'success' : 'danger'">
            {{ currentLog?.status === 'success' ? '成功' : '失败' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="执行时间">
          {{ currentLog?.executeTime }}
        </el-descriptions-item>
      </el-descriptions>
      <el-divider content-position="left">日志内容</el-divider>
      <el-input
        v-model="currentLog?.content"
        type="textarea"
        :rows="6"
        readonly
        placeholder="暂无日志内容"
      />
      <el-divider v-if="currentLog?.errorMsg" content-position="left">错误信息</el-divider>
      <el-input
        v-if="currentLog?.errorMsg"
        v-model="currentLog?.errorMsg"
        type="textarea"
        :rows="4"
        readonly
        class="error-text"
      />
      <template #footer>
        <el-button @click="detailVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="log-list">
import { computed, ref, reactive, onMounted, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Download } from '@element-plus/icons-vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { JobLogApi } from '@/api'
import { crudOption } from '@/dict'

const resource = 'jobLog'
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

// 搜索参数
const searchParams = ref<any>({})

const tableHeight = useCrudTableHeight(200)

const logApi = new JobLogApi()
const service = new CrudService(logApi, data)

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
      prop: 'jobName',
      search: true
    },
    {
      label: 'Pipeline',
      prop: 'pipelineName',
      search: true
    },
    {
      label: '状态',
      prop: 'status',
      search: true,
      type: 'select',
      dicData: [
        { label: '成功', value: 'success' },
        { label: '失败', value: 'failed' }
      ]
    },
    {
      label: '日志内容',
      prop: 'content',
      type: 'textarea',
      span: 24,
      hide: true
    },
    {
      label: '错误信息',
      prop: 'errorMsg',
      type: 'textarea',
      span: 24,
      hide: true
    },
    {
      label: '执行时间',
      prop: 'executeTime',
      type: 'datetime',
      width: 160
    },
    {
      label: '创建时间',
      prop: 'createTime',
      type: 'datetime',
      width: 160
    }
  ]
}))

// 同步分页状态
watch(() => service.state.page, (newPage) => {
  page.current = newPage.current
  page.size = newPage.size
  page.total = newPage.total
}, { deep: true })

// 详情弹窗
const detailVisible = ref(false)
const currentLog = ref<any>(null)

const showDetail = (row: any) => {
  currentLog.value = row
  detailVisible.value = true
}

// 导出日志
const handleExport = async () => {
  try {
    // 获取当前搜索条件下的所有数据
    const result = await logApi.page({
      current: 1,
      size: 10000, // 导出全部数据
      ...searchParams.value
    })
    const exportData = result.records || []

    if (exportData.length === 0) {
      ElMessage.warning('暂无数据可导出')
      return
    }

    // 构建 CSV 内容
    const headers = ['任务名称', 'Pipeline', '状态', '执行时间', '日志内容', '错误信息']
    const csvContent = [
      headers.join(','),
      ...exportData.map((row: any) => [
        row.jobName || '',
        row.pipelineName || '',
        row.status === 'success' ? '成功' : '失败',
        row.executeTime || '',
        (row.content || '').replace(/[\n\r]/g, ' '),
        (row.errorMsg || '').replace(/[\n\r]/g, ' ')
      ].join(','))
    ].join('\n')

    // 创建 Blob 并下载
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' })
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = `任务日志_${new Date().toISOString().slice(0, 10)}.csv`
    link.click()
    URL.revokeObjectURL(link.href)

    ElMessage.success('导出成功')
  } catch (error) {
    console.error('导出失败:', error)
    ElMessage.error('导出失败')
  }
}

const loadData = () => service.getList()

const handleSearch = (params: any, done: any) => {
  searchParams.value = params
  service.searchChange(loadData, params, done)
}

const handleSearchReset = () => {
  searchParams.value = {}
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
.log-list {
  padding: 20px;
}

.error-text :deep(.el-textarea__inner) {
  color: #f56c6c;
}
</style>