<template>
  <div class="tool-manage">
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
      <template #menu="{ row }">
        <el-button type="primary" text size="small" @click="showSchemaDialog(row)">
          Schema
        </el-button>
      </template>
    </avue-crud>

    <!-- Schema查看对话框 -->
    <el-dialog v-model="schemaDialogVisible" title="工具Schema" width="700px">
      <el-tabs v-model="schemaTab">
        <el-tab-pane label="输入Schema" name="input">
          <pre class="schema-content">{{ currentSchema.input }}</pre>
        </el-tab-pane>
        <el-tab-pane label="输出Schema" name="output">
          <pre class="schema-content">{{ currentSchema.output }}</pre>
        </el-tab-pane>
      </el-tabs>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { hasPermission, CrudService } from '@daas-fe/core'
import { toolApi } from '@/api'

const resource = 'agent:tool'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const data = ref<any[]>([])
const form = ref({})
const page = reactive({ current: 1, size: 10, total: 0 })
const loading = ref(false)

const service = new CrudService(toolApi, data)
service.state.loading = loading
service.state.page = page

const option = ref({
  border: true,
  index: true,
  indexLabel: '序号',
  stripe: true,
  menuAlign: 'center',
  align: 'center',
  searchMenuSpan: 6,
  column: [
    { label: '工具名称', prop: 'toolName', search: true, rules: [{ required: true, message: '请输入工具名称' }] },
    { label: '工具类型', prop: 'toolType', type: 'select', dicData: [
      { label: '执行类', value: 'EXECUTION' },
      { label: '生成类', value: 'GENERATION' },
      { label: '查询类', value: 'QUERY' },
      { label: '分析类', value: 'ANALYSIS' }
    ], rules: [{ required: true, message: '请选择工具类型' }] },
    { label: '描述', prop: 'description', overHidden: true },
    { label: '权限码', prop: 'permissionCode' },
    { label: '状态', prop: 'status', type: 'select', dicData: [
      { label: '禁用', value: 0 },
      { label: '启用', value: 1 }
    ], value: 1 }
  ]
})

const schemaDialogVisible = ref(false)
const schemaTab = ref('input')
const currentSchema = reactive({
  input: '',
  output: ''
})

const loadData = () => service.getList()
const handleSave = (row: any, done: () => void, loadingFn: () => void) => service.add(loadData, row, done, loadingFn)
const handleUpdate = (row: any, index: number, done: () => void, loadingFn: () => void) => service.update(loadData, row, index, done, loadingFn)
const handleDelete = (row: any, index: number) => service.del(loadData, row, index)
const handleSizeChange = (size: number) => { page.size = size; loadData() }
const handleCurrentChange = (current: number) => { page.current = current; loadData() }

const showSchemaDialog = (row: any) => {
  currentSchema.input = formatJson(row.inputSchema)
  currentSchema.output = formatJson(row.outputSchema)
  schemaDialogVisible.value = true
}

const formatJson = (json: string) => {
  try {
    return JSON.stringify(JSON.parse(json), null, 2)
  } catch (e) {
    return json
  }
}

onMounted(() => {
  if (permission.value.viewBtn) loadData()
})
</script>

<style scoped>
.tool-manage {
  padding: 20px;
  background: #fff;
  height: 100%;
  box-sizing: border-box;
}

.schema-content {
  background: #f5f7fa;
  padding: 16px;
  border-radius: 8px;
  font-family: 'Fira Code', Monaco, monospace;
  font-size: 13px;
  line-height: 1.5;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-all;
  max-height: 500px;
  overflow-y: auto;
}
</style>