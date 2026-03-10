<template>
  <div class="knowledge-manage">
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
    />
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { hasPermission, CrudService } from '@daas-fe/core'
import { knowledgeApi } from '@/api'

const resource = 'agent:knowledge'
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

const service = new CrudService(knowledgeApi, data)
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
    { label: '标题', prop: 'title', search: true, overHidden: true, rules: [{ required: true, message: '请输入标题' }] },
    { label: '类型', prop: 'knowledgeType', type: 'select', dicData: [
      { label: '标准文档', value: 'STANDARD' },
      { label: '规则模板', value: 'TEMPLATE' },
      { label: 'FAQ', value: 'FAQ' },
      { label: '元数据', value: 'METADATA' }
    ], rules: [{ required: true, message: '请选择类型' }] },
    { label: '内容', prop: 'content', type: 'textarea', span: 24, minRows: 5, hide: true },
    { label: '来源', prop: 'source' },
    { label: '标签', prop: 'tags', hide: true }
  ]
})

const loadData = () => service.getList()
const handleSave = (row: any, done: () => void, loadingFn: () => void) => service.add(loadData, row, done, loadingFn)
const handleUpdate = (row: any, index: number, done: () => void, loadingFn: () => void) => service.update(loadData, row, index, done, loadingFn)
const handleDelete = (row: any, index: number) => service.del(loadData, row, index)
const handleSizeChange = (size: number) => { page.size = size; loadData() }
const handleCurrentChange = (current: number) => { page.current = current; loadData() }

onMounted(() => {
  if (permission.value.viewBtn) loadData()
})
</script>

<style scoped>
.knowledge-manage {
  padding: 20px;
  background: #fff;
  height: 100%;
  box-sizing: border-box;
}
</style>