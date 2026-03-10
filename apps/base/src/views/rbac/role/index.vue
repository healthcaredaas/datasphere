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
    <template #menu="{ size, row }">
      <el-button
        v-if="permission.editBtn"
        icon="Unlock"
        type="primary"
        link
        :size="size"
        @click="grantResource(row)"
      >
        分配权限
      </el-button>
    </template>
  </avue-crud>

  <el-dialog
    title="角色权限分配"
    v-model="showRoleResource"
    width="80%"
    destroy-on-close
  >
    <app-container v-slot="{ app }">
      <role-resource
        v-if="showRoleResource"
        class="role-resource"
        :app="app"
        :resource-ids="currentResourceIds"
        @resource-change="resourceSelectChange"
      />
    </app-container>
    <template #footer>
      <span class="dialog-footer">
        <el-button type="primary" @click="saveResource">确 定</el-button>
        <el-button @click="closeDialog">关 闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup lang="ts" name="role">
import { computed, onMounted, ref } from 'vue'
import { hasPermission, useCrudTableHeight } from '@daas-fe/core'
import { RoleApi } from '@/api'
import { CrudService } from '@/dict'
import useOption from './option'
import { ElMessage } from 'element-plus'
import AppContainer from '@/components/app/appContainer.vue'
import RoleResource from './roleResource.vue'

const resource = 'role'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const tableHeight = useCrudTableHeight(200)
const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...useOption()
}))

onMounted(() => {
  if (permission.value.viewBtn) {
    getList()
  }
})

const roleApi = new RoleApi()
const data = ref<any[]>([])
const form = ref({})
const service = new CrudService(roleApi, data)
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

// 角色资源相关
const showRoleResource = ref(false)
const currentRole = ref<any>({})
const currentResourceIds = ref<string[]>([])

const grantResource = async (row: any) => {
  currentRole.value = row
  const resources = await roleApi.getRoleResources(row.id)
  currentResourceIds.value = resources?.map((item: any) => item.resourceId) || []
  showRoleResource.value = true
}

const resourceSelectChange = (ids: string[]) => {
  currentResourceIds.value = ids
}

const saveResource = async () => {
  try {
    await roleApi.updateRoleResources(currentRole.value.id, currentResourceIds.value)
    ElMessage.success('权限分配成功')
    closeDialog()
  } catch (error) {
    ElMessage.error('权限分配失败')
  }
}

const closeDialog = () => {
  showRoleResource.value = false
  currentRole.value = {}
  currentResourceIds.value = []
}
</script>

<style scoped lang="scss">
.role-resource {
  padding-top: 5px;
  width: 100%;
}
</style>