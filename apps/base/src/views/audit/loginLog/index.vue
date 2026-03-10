<template>
  <div class="login-log-list">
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
      <template #loginStatus="{ row }">
        <el-tag :type="row.loginStatus === 'success' ? 'success' : 'danger'">
          {{ row.loginStatus === 'success' ? '成功' : '失败' }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="loginLog">
import { computed, ref, reactive, onMounted } from 'vue'
import { hasPermission, CrudApi } from '@daas-fe/core'
import useOption from './option'

const resource = 'loginLog'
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

const loginLogApi = new CrudApi({ resource: '/api/foundation/audit/login-log' })

const loadData = async () => {
  loading.value = true
  try {
    const result = await loginLogApi.page({
      current: page.current,
      size: page.size
    })
    data.value = result.records || []
    page.total = result.total || 0
  } catch (error) {
    console.error('加载登录日志失败:', error)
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
.login-log-list {
  padding: 20px;
}
</style>