<template>
  <div class="api-key-manage">
    <avue-crud
      v-model="form"
      :permission="permission"
      :option="option"
      v-model:page="page"
      :data="data"
      :table-loading="loading"
      @row-save="handleSave"
      @row-del="handleDelete"
      @refresh-change="loadData"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #apiKey="{ row }">
        <el-tooltip content="点击复制" placement="top">
          <span class="api-key-text" @click="copyApiKey(row.apiKey)">
            {{ maskApiKey(row.apiKey) }}
          </span>
        </el-tooltip>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { hasPermission, CrudService } from '@daas-fe/core'
import { apiKeyApi } from '@/api'

const resource = 'agent:api-key'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const data = ref<any[]>([])
const form = ref({})
const page = reactive({ current: 1, size: 10, total: 0 })
const loading = ref(false)

const service = new CrudService(apiKeyApi, data)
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
  dialogMenu: ['save', 'cancel'],
  column: [
    { label: '名称', prop: 'keyName', search: true, rules: [{ required: true, message: '请输入名称' }] },
    { label: 'API密钥', prop: 'apiKey', slot: true, disabled: true },
    { label: '速率限制', prop: 'rateLimit', type: 'number', value: 100 },
    { label: '状态', prop: 'status', type: 'select', dicData: [
      { label: '禁用', value: 0 },
      { label: '启用', value: 1 }
    ], value: 1 },
    { label: '创建时间', prop: 'createTime', disabled: true }
  ]
})

const loadData = () => service.getList()
const handleSave = (row: any, done: () => void, loadingFn: () => void) => {
  apiKeyApi.generate({
    keyName: row.keyName,
    rateLimit: row.rateLimit
  }).then((res: any) => {
    done()
    loadData()
    ElMessage.success('生成成功，请立即复制密钥：' + res.data?.apiKey)
  }).catch(() => {
    loadingFn()
  })
}
const handleDelete = (row: any, index: number) => service.del(loadData, row, index)
const handleSizeChange = (size: number) => { page.size = size; loadData() }
const handleCurrentChange = (current: number) => { page.current = current; loadData() }

const maskApiKey = (key: string) => {
  if (!key) return ''
  return key.substring(0, 10) + '****' + key.substring(key.length - 4)
}

const copyApiKey = (key: string) => {
  navigator.clipboard.writeText(key).then(() => {
    ElMessage.success('已复制到剪贴板')
  })
}

onMounted(() => {
  if (permission.value.viewBtn) loadData()
})
</script>

<style scoped>
.api-key-manage {
  padding: 20px;
  background: #fff;
  height: 100%;
  box-sizing: border-box;
}

.api-key-text {
  cursor: pointer;
  font-family: monospace;
}

.api-key-text:hover {
  color: #409eff;
}
</style>