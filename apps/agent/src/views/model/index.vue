<template>
  <div class="model-config">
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
        <el-button type="primary" text size="small" @click="testConnection(row)">
          测试连接
        </el-button>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { hasPermission, CrudService } from '@daas-fe/core'
import { modelApi } from '@/api'

const resource = 'agent:model'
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

const service = new CrudService(modelApi, data)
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
    { label: '模型名称', prop: 'modelName', search: true, rules: [{ required: true, message: '请输入模型名称' }] },
    { label: '模型类型', prop: 'modelType', type: 'select', dicData: [
      { label: 'Claude', value: 'CLAUDE' },
      { label: 'GPT', value: 'GPT' },
      { label: '通义千问', value: 'QWEN' },
      { label: 'Llama', value: 'LLAMA' },
      { label: '本地模型', value: 'LOCAL' }
    ], rules: [{ required: true, message: '请选择模型类型' }] },
    { label: 'API端点', prop: 'apiEndpoint', overHidden: true },
    { label: '支持能力', prop: 'capabilities' },
    { label: '优先级', prop: 'priority', type: 'number', value: 0 },
    { label: '状态', prop: 'status', type: 'select', dicData: [
      { label: '禁用', value: 0 },
      { label: '启用', value: 1 }
    ], value: 1 }
  ]
})

const loadData = () => service.getList()
const handleSave = (row: any, done: () => void, loadingFn: () => void) => service.add(loadData, row, done, loadingFn)
const handleUpdate = (row: any, index: number, done: () => void, loadingFn: () => void) => service.update(loadData, row, index, done, loadingFn)
const handleDelete = (row: any, index: number) => service.del(loadData, row, index)
const handleSizeChange = (size: number) => { page.size = size; loadData() }
const handleCurrentChange = (current: number) => { page.current = current; loadData() }

const testConnection = async (row: any) => {
  try {
    const res = await modelApi.testConnection(row.id)
    if (res.data?.success) {
      ElMessage.success('连接成功')
    } else {
      ElMessage.error('连接失败')
    }
  } catch (e) {
    ElMessage.error('连接测试失败')
  }
}

onMounted(() => {
  if (permission.value.viewBtn) loadData()
})
</script>

<style scoped>
.model-config {
  padding: 20px;
  background: #fff;
  height: 100%;
  box-sizing: border-box;
}
</style>