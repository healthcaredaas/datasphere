<template>
  <avue-crud
    v-model="form"
    :permission="permission"
    :option="option"
    v-model:page="state.page"
    :data="data"
    :table-loading="state.loading"
    @row-save="handleAdd"
    @row-update="handleUpdate"
    @row-del="handleDelete"
    @refresh-change="handleRefresh"
    @search-reset="handleSearch"
    @search-change="handleSearch"
    @size-change="handleSizeChange"
    @current-change="handleCurrentChange"
  >
    <template #loadBtn-label>
      <span></span>
    </template>
    <template #loadBtn-form>
      <el-button type="primary" link>从人员信息中创建</el-button>
    </template>
    <template #status="{ row }">
      <el-tag :type="row.status === '1' ? 'success' : 'danger'">
        {{ row.status === '1' ? '有效' : '锁定' }}
      </el-tag>
    </template>
    <template #menu-form="{ type, size }">
      <el-button v-if="type === 'edit'" type="danger" :size="size">
        重置密码
      </el-button>
    </template>
  </avue-crud>
</template>

<script setup lang="ts" name="user">
import { computed, onMounted, ref } from 'vue'
import { hasPermission, useCrudTableHeight } from '@daas-fe/core'
import { UserApi, RoleApi } from '@/api'
import { CrudService, crudOption } from '@/dict'
import useOption from './option'

const resource = 'user'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const tableHeight = useCrudTableHeight(200)
const dicRole = ref<any[]>([])

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  ...useOption({ dicRole: dicRole.value })
}))

const userApi = new UserApi()
const data = ref<any[]>([])
const form = ref({})
const service = new CrudService(userApi, data)
const state = service.state

const getList = () => service.getList()

const handleAdd = (row: any, done: any, loading: any) => {
  service.add(getList, row, done, loading)
}

const handleUpdate = (row: any, index: any, done: any, loading: any) => {
  service.update(getList, row, index, done, loading)
}

const handleDelete = (row: any, index: any) => {
  service.del(getList, row, index)
}

const handleSearch = (params: any, done: any) => {
  service.searchChange(getList, params, done)
}

const handleRefresh = () => {
  service.refreshChange(getList)
}

const handleSizeChange = (val: number) => {
  service.sizeChange(getList, val)
}

const handleCurrentChange = (val: number) => {
  service.currentChange(getList, val)
}

onMounted(async () => {
  // 加载角色列表
  const roleApi = new RoleApi()
  const roles = await roleApi.list()
  dicRole.value = roles || []

  // 加载数据
  if (permission.value.viewBtn) {
    getList()
  }
})
</script>

<style scoped>
</style>