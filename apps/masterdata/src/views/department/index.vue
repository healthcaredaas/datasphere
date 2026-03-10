<template>
  <div class="department-list">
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
          {{ row.status === '1' ? '启用' : '停用' }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="department-list">
import { computed, ref, reactive, onMounted } from 'vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { DepartmentApi, OrganizationApi } from '@/api'
import { crudOption } from '@/dict'

const resource = 'department'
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
const dicOrganization = ref<any[]>([])

const deptApi = new DepartmentApi()
const service = new CrudService(deptApi, data)
service.state.loading = loading
service.state.page = page

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  column: [
    {
      label: '部门名称',
      prop: 'name',
      search: true,
      rules: [{
        required: true,
        message: '请输入部门名称',
        trigger: 'blur'
      }]
    },
    {
      label: '部门编码',
      prop: 'code',
      search: true,
      rules: [{
        required: true,
        message: '请输入部门编码',
        trigger: 'blur'
      }]
    },
    {
      label: '所属机构',
      prop: 'organizationId',
      type: 'select',
      dicData: dicOrganization.value,
      props: {
        label: 'name',
        value: 'id'
      },
      hide: true
    },
    {
      label: '上级部门',
      prop: 'parentId',
      type: 'tree',
      dicData: data.value,
      props: {
        label: 'name',
        value: 'id',
        children: 'children'
      },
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

onMounted(async () => {
  // 加载机构列表
  const orgApi = new OrganizationApi()
  dicOrganization.value = await orgApi.list() || []

  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.department-list {
  padding: 20px;
}
</style>