<template>
  <div class="operation-log-list">
    <avue-crud
      v-model="form"
      :permission="permission"
      :option="option"
      v-model:page="page"
      :data="data"
      :table-loading="loading"
      @refresh-change="loadData"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #status="{ row }">
        <el-tag :type="row.status === 'success' ? 'success' : 'danger'">
          {{ row.status === 'success' ? '成功' : '失败' }}
        </el-tag>
      </template>
      <template #businessType="{ row }">
        <el-tag>{{ getBusinessTypeLabel(row.businessType) }}</el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="operationLog">
import { computed, ref, reactive, onMounted } from 'vue'
import { hasPermission, CrudApi } from '@daas-fe/core'
import useOption, { businessTypeDic } from './option'

const resource = 'operationLog'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`)
}))

const loading = ref(false)
const data = ref<any[]>([])
const form = ref({})
const page = reactive({
  current: 1,
  size: 10,
  total: 0
})

const option = computed(() => useOption())

const operationLogApi = new CrudApi({ resource: '/api/foundation/audit/operation-log' })

const getBusinessTypeLabel = (value: string) => {
  const item = businessTypeDic.find(d => d.value === value)
  return item?.label || value
}

const loadData = async () => {
  loading.value = true
  try {
    const result = await operationLogApi.page({
      current: page.current,
      size: page.size
    })
    data.value = result.records || []
    page.total = result.total || 0
  } catch (error) {
    console.error('加载操作日志失败:', error)
  } finally {
    loading.value = false
  }
}

const handleSizeChange = (val: number) => {
  page.size = val
  page.current = 1
  loadData()
}

const handleCurrentChange = (val: number) => {
  page.current = val
  loadData()
}

onMounted(() => {
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.operation-log-list {
  padding: 20px;
}
</style>