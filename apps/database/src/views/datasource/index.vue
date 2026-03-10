<template>
  <div class="datasource-list">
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
      <template #menu-left>
        <el-button type="primary" @click="testDialogVisible = true">
          <el-icon><Connection /></el-icon>
          连接测试
        </el-button>
      </template>
      <template #menu="{ size, row }">
        <el-button type="primary" :size="size" link @click="handleTestConnection(row)">
          测试连接
        </el-button>
      </template>
      <template #status="{ row }">
        <el-tag :type="row.status === '1' ? 'success' : 'danger'">
          {{ row.status === '1' ? '正常' : '停用' }}
        </el-tag>
      </template>
    </avue-crud>

    <!-- 连接测试弹窗 -->
    <el-dialog
      v-model="testDialogVisible"
      title="数据源连接测试"
      width="500px"
      destroy-on-close
    >
      <el-form :model="testForm" label-width="100px">
        <el-form-item label="数据源类型" required>
          <el-select v-model="testForm.type" placeholder="请选择数据源类型">
            <el-option label="MySQL" value="mysql" />
            <el-option label="PostgreSQL" value="postgresql" />
            <el-option label="Oracle" value="oracle" />
            <el-option label="SQL Server" value="sqlserver" />
            <el-option label="MongoDB" value="mongodb" />
          </el-select>
        </el-form-item>
        <el-form-item label="主机地址" required>
          <el-input v-model="testForm.host" placeholder="请输入主机地址" />
        </el-form-item>
        <el-form-item label="端口" required>
          <el-input-number v-model="testForm.port" :min="1" :max="65535" />
        </el-form-item>
        <el-form-item label="数据库名" required>
          <el-input v-model="testForm.database" placeholder="请输入数据库名" />
        </el-form-item>
        <el-form-item label="用户名" required>
          <el-input v-model="testForm.username" placeholder="请输入用户名" />
        </el-form-item>
        <el-form-item label="密码" required>
          <el-input v-model="testForm.password" type="password" placeholder="请输入密码" show-password />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="testDialogVisible = false">取消</el-button>
        <el-button type="primary" :loading="testLoading" @click="submitTest">测试连接</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="datasource-list">
import { computed, ref, reactive, onMounted, watch } from 'vue'
import { ElMessage } from 'element-plus'
import { Connection } from '@element-plus/icons-vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { DatasourceApi, DsClassifyApi, DsTypeApi } from '@/api'
import { crudOption } from '@/dict'
import useOption from './option'

const resource = 'datasource'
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

// 数据源分类和类型下拉数据
const dicClassify = ref<any[]>([])
const dicType = ref<any[]>([])

const datasourceApi = new DatasourceApi()
const service = new CrudService(datasourceApi, data)

// 使用 service 内部状态
const loading = computed(() => service.state.loading)

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  ...useOption({ dicClassify: dicClassify.value, dicType: dicType.value })
}))

// 连接测试相关
const testDialogVisible = ref(false)
const testLoading = ref(false)
const testForm = ref({
  type: 'mysql',
  host: '',
  port: 3306,
  database: '',
  username: '',
  password: ''
})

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

// 同步分页状态
watch(() => service.state.page, (newPage) => {
  page.current = newPage.current
  page.size = newPage.size
  page.total = newPage.total
}, { deep: true })

// 加载数据源分类列表
const loadClassifyList = async () => {
  try {
    const classifyApi = new DsClassifyApi()
    const result = await classifyApi.list()
    dicClassify.value = result || []
  } catch (error) {
    console.error('加载数据源分类失败:', error)
  }
}

// 加载数据源类型列表
const loadTypeList = async () => {
  try {
    const typeApi = new DsTypeApi()
    const result = await typeApi.list()
    dicType.value = result || []
  } catch (error) {
    console.error('加载数据源类型失败:', error)
  }
}

// 测试已有数据源连接
const handleTestConnection = async (row: any) => {
  try {
    const result = await datasourceApi.testConnection({
      type: row.type,
      host: row.host,
      port: row.port,
      database: row.database,
      username: row.username,
      password: row.password
    })
    if (result) {
      ElMessage.success('连接成功')
    } else {
      ElMessage.error('连接失败')
    }
  } catch (error: any) {
    ElMessage.error(error.message || '连接失败')
  }
}

// 提交测试表单
const submitTest = async () => {
  testLoading.value = true
  try {
    const result = await datasourceApi.testConnection(testForm.value)
    if (result) {
      ElMessage.success('连接成功')
      testDialogVisible.value = false
    } else {
      ElMessage.error('连接失败')
    }
  } catch (error: any) {
    ElMessage.error(error.message || '连接失败')
  } finally {
    testLoading.value = false
  }
}

onMounted(async () => {
  // 加载下拉数据
  await Promise.all([loadClassifyList(), loadTypeList()])

  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.datasource-list {
  padding: 20px;
}
</style>