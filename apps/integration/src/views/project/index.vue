<template>
  <div class="project-list">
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
      <template #status="{ row }">
        <el-tag :type="row.status === '1' ? 'success' : 'danger'">
          {{ row.status === '1' ? '启用' : '禁用' }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="project-list">
import { computed, ref, reactive, onMounted, watch } from 'vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { ProjectApi } from '@/api'
import { crudOption } from '@/dict'

const resource = 'project'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const data = ref<any[]>([])
const form = ref({})
const page = reactive({
  current: 1,
  size: 10,
  total: 0
})

const tableHeight = useCrudTableHeight(200)

const projectApi = new ProjectApi()
const service = new CrudService(projectApi, data)

// 使用 service 内部状态
const loading = computed(() => service.state.loading)

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  column: [
    {
      label: '项目名称',
      prop: 'name',
      search: true,
      rules: [{
        required: true,
        message: '请输入项目名称',
        trigger: 'blur'
      }]
    },
    {
      label: '项目编码',
      prop: 'code',
      search: true,
      rules: [{
        required: true,
        message: '请输入项目编码',
        trigger: 'blur'
      }]
    },
    {
      label: '描述',
      prop: 'description',
      type: 'textarea',
      span: 24,
      hide: true
    },
    {
      label: '状态',
      prop: 'status',
      type: 'switch',
      activeValue: '1',
      inactiveValue: '0',
      value: '1'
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

const loadData = () => service.getList()

// 同步分页状态
watch(() => service.state.page, (newPage) => {
  page.current = newPage.current
  page.size = newPage.size
  page.total = newPage.total
}, { deep: true })

const handleSave = (row: any, done: any, loadingFn: any) => {
  service.add(loadData, row, done, loadingFn)
}

const handleUpdate = (row: any, _index: any, done: any, loadingFn: any) => {
  service.update(loadData, row, _index, done, loadingFn)
}

const handleDelete = (row: any, _index: any) => {
  service.del(loadData, row, _index)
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

onMounted(() => {
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.project-list {
  padding: 20px;
}
</style>