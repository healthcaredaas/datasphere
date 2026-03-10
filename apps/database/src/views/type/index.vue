<template>
  <div class="type-list">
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
    />
  </div>
</template>

<script setup lang="ts" name="type-list">
import { computed, ref, reactive, onMounted, watch } from 'vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { DsTypeApi } from '@/api'
import { crudOption } from '@/dict'

const resource = 'dsType'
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

const typeApi = new DsTypeApi()
const service = new CrudService(typeApi, data)

// 使用 service 内部状态
const loading = computed(() => service.state.loading)

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  column: [
    {
      label: '类型名称',
      prop: 'name',
      search: true,
      rules: [{
        required: true,
        message: '请输入类型名称',
        trigger: 'blur'
      }]
    },
    {
      label: '类型编码',
      prop: 'code',
      search: true,
      rules: [{
        required: true,
        message: '请输入类型编码',
        trigger: 'blur'
      }]
    },
    {
      label: '图标',
      prop: 'icon'
    },
    {
      label: '驱动类',
      prop: 'driverClass',
      hide: true
    },
    {
      label: '连接模板',
      prop: 'urlTemplate',
      type: 'textarea',
      span: 24,
      hide: true
    },
    {
      label: '排序',
      prop: 'orderSeq',
      type: 'number',
      value: 0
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

// 同步分页状态
watch(() => service.state.page, (newPage) => {
  page.current = newPage.current
  page.size = newPage.size
  page.total = newPage.total
}, { deep: true })

const loadData = () => service.getList()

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
.type-list {
  padding: 20px;
}
</style>