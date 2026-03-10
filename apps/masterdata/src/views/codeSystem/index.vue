<template>
  <div class="codesystem-list">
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
      <template #menu="{ size, row }">
        <el-button type="primary" :size="size" link @click="handleConceptManage(row)">
          概念管理
        </el-button>
      </template>
    </avue-crud>

    <!-- 概念管理弹窗 -->
    <el-dialog
      v-model="conceptDialogVisible"
      :title="`${currentCodeSystem.name} - 概念管理`"
      width="800px"
      destroy-on-close
    >
      <avue-crud
        v-model="conceptForm"
        :option="conceptOption"
        :data="conceptData"
        :table-loading="conceptLoading"
        @row-save="handleConceptSave"
        @row-update="handleConceptUpdate"
        @row-del="handleConceptDelete"
      />
    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="codesystem-list">
import { computed, ref, reactive, onMounted } from 'vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { CodeSystemApi, CodeSystemConceptApi } from '@/api'
import { crudOption } from '@/dict'

const resource = 'codeSystem'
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

const codeSystemApi = new CodeSystemApi()
const service = new CrudService(codeSystemApi, data)
service.state.loading = loading
service.state.page = page

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  column: [
    {
      label: '代码系统名称',
      prop: 'name',
      search: true,
      rules: [{
        required: true,
        message: '请输入代码系统名称',
        trigger: 'blur'
      }]
    },
    {
      label: '代码系统编码',
      prop: 'code',
      search: true,
      rules: [{
        required: true,
        message: '请输入代码系统编码',
        trigger: 'blur'
      }]
    },
    {
      label: '版本',
      prop: 'version'
    },
    {
      label: 'URI',
      prop: 'uri',
      width: 200
    },
    {
      label: '描述',
      prop: 'description',
      type: 'textarea',
      span: 24,
      hide: true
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

// 概念管理相关
const conceptDialogVisible = ref(false)
const conceptLoading = ref(false)
const conceptData = ref<any[]>([])
const conceptForm = ref({})
const currentCodeSystem = ref<any>({})

const conceptOption = computed(() => ({
  border: true,
  stripe: true,
  menuWidth: 150,
  addBtn: true,
  editBtn: true,
  delBtn: true,
  column: [
    {
      label: '编码',
      prop: 'code',
      rules: [{
        required: true,
        message: '请输入编码',
        trigger: 'blur'
      }]
    },
    {
      label: '显示值',
      prop: 'display',
      rules: [{
        required: true,
        message: '请输入显示值',
        trigger: 'blur'
      }]
    },
    {
      label: '定义',
      prop: 'definition',
      type: 'textarea',
      span: 24
    },
    {
      label: '排序',
      prop: 'orderSeq',
      type: 'number',
      value: 0
    }
  ]
}))

const conceptApi = new CodeSystemConceptApi()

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

// 概念管理
const handleConceptManage = async (row: any) => {
  currentCodeSystem.value = row
  conceptDialogVisible.value = true
  conceptLoading.value = true
  try {
    conceptData.value = await conceptApi.getByCodeSystem(row.id) || []
  } catch (error) {
    console.error('加载概念失败:', error)
    conceptData.value = []
  } finally {
    conceptLoading.value = false
  }
}

const handleConceptSave = async (row: any, done: any, loadingFn: any) => {
  try {
    await conceptApi.add({
      ...row,
      codeSystemId: currentCodeSystem.value.id
    })
    done()
    handleConceptManage(currentCodeSystem.value)
  } catch (error) {
    loadingFn()
    console.error('保存概念失败:', error)
  }
}

const handleConceptUpdate = async (row: any, index: any, done: any, loadingFn: any) => {
  try {
    await conceptApi.update(row)
    done()
    handleConceptManage(currentCodeSystem.value)
  } catch (error) {
    loadingFn()
    console.error('更新概念失败:', error)
  }
}

const handleConceptDelete = async (row: any) => {
  try {
    await conceptApi.delete(row.id)
    handleConceptManage(currentCodeSystem.value)
  } catch (error) {
    console.error('删除概念失败:', error)
  }
}

onMounted(() => {
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.codesystem-list {
  padding: 20px;
}
</style>