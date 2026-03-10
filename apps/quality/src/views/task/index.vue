<template>
  <div class="task-list">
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
          type="success"
          :size="size"
          link
          :disabled="row.status === 'running'"
          @click="handleExecute(row)"
        >
          执行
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

<script setup lang="ts" name="task-list">
import { computed, ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { TaskApi, RuleApi } from '@/api'
import { crudOption, commonDict } from '@/dict'

const resource = 'qualityTask'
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
const dicRule = ref<any[]>([])

const taskApi = new TaskApi()
const service = new CrudService(taskApi, data)
service.state.loading = loading
service.state.page = page

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  column: [
    {
      label: '任务名称',
      prop: 'name',
      search: true,
      rules: [{
        required: true,
        message: '请输入任务名称',
        trigger: 'blur'
      }]
    },
    {
      label: '关联规则',
      prop: 'ruleIds',
      type: 'select',
      multiple: true,
      dicData: dicRule.value,
      props: {
        label: 'name',
        value: 'id'
      },
      hide: true
    },
    {
      label: '调度配置',
      prop: 'schedule',
      hide: true
    },
    {
      label: '状态',
      prop: 'status',
      type: 'select',
      dicData: commonDict.taskStatus,
      editDisplay: false,
      addDisplay: false
    },
    {
      label: '最后执行时间',
      prop: 'lastExecuteTime',
      type: 'datetime',
      width: 160,
      editDisplay: false,
      addDisplay: false
    },
    {
      label: '创建时间',
      prop: 'createTime',
      type: 'datetime',
      width: 160,
      editDisplay: false,
      addDisplay: false
    }
  ]
}))

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    pending: 'info',
    running: 'warning',
    completed: 'success',
    failed: 'danger'
  }
  return map[status] || 'info'
}

const getStatusLabel = (status: string) => {
  const item = commonDict.taskStatus.find(d => d.value === status)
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

const handleExecute = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要执行该任务吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await taskApi.execute(row.id)
    ElMessage.success('任务已开始执行')
    loadData()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '执行失败')
    }
  }
}

onMounted(async () => {
  // 加载规则列表
  const ruleApi = new RuleApi()
  dicRule.value = await ruleApi.list() || []

  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.task-list {
  padding: 20px;
}
</style>