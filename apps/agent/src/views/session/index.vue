<template>
  <div class="session-manage">
    <avue-crud
      v-model="form"
      :permission="permission"
      :option="option"
      v-model:page="page"
      :data="data"
      :table-loading="loading"
      @row-del="handleDelete"
      @refresh-change="loadData"
      @search-change="handleSearch"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #status="{ row }">
        <el-tag :type="row.status === 'ACTIVE' ? 'success' : 'info'">
          {{ row.status === 'ACTIVE' ? '活跃' : '已归档' }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { hasPermission, CrudService } from '@daas-fe/core'
import { sessionApi } from '@/api'

const resource = 'agent:session'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const data = ref<any[]>([])
const form = ref({})
const page = reactive({ current: 1, size: 10, total: 0 })
const loading = ref(false)

const service = new CrudService(sessionApi, data)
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
  menu: ['view', 'delete'],
  column: [
    { label: '标题', prop: 'title', search: true },
    { label: '用户ID', prop: 'userId', search: true },
    { label: '状态', prop: 'status', slot: true, search: true, type: 'select', dicData: [
      { label: '活跃', value: 'ACTIVE' },
      { label: '已归档', value: 'ARCHIVED' }
    ] },
    { label: '消息数', prop: 'messageCount' },
    { label: '最后活跃', prop: 'lastActiveTime' },
    { label: '创建时间', prop: 'createTime' }
  ]
})

const loadData = () => service.getList()
const handleDelete = (row: any, index: number) => service.del(loadData, row, index)
const handleSearch = (done: () => void, params: any) => { service.searchChange(loadData, params, done) }
const handleSizeChange = (size: number) => { page.size = size; loadData() }
const handleCurrentChange = (current: number) => { page.current = current; loadData() }

onMounted(() => {
  if (permission.value.viewBtn) loadData()
})
</script>

<style scoped>
.session-manage {
  padding: 20px;
  background: #fff;
  height: 100%;
  box-sizing: border-box;
}
</style>