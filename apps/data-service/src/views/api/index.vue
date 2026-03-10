<template>
  <div class="api-list">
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
        <el-button type="primary" @click="handleTestDialog">
          <el-icon><CaretRight /></el-icon>
          API测试
        </el-button>
      </template>
      <template #menu="{ size, row }">
        <el-button type="primary" :size="size" link @click="handleSqlTest(row)">
          SQL测试
        </el-button>
        <el-button type="info" :size="size" link @click="handleShowDoc(row)">
          文档
        </el-button>
        <el-button
          v-if="row.status === 'draft'"
          type="success"
          :size="size"
          link
          @click="handlePublish(row)"
        >
          发布
        </el-button>
        <el-button
          v-if="row.status === 'published'"
          type="warning"
          :size="size"
          link
          @click="handleUnpublish(row)"
        >
          下架
        </el-button>
      </template>
      <template #status="{ row }">
        <el-tag :type="getStatusType(row.status)">
          {{ getStatusLabel(row.status) }}
        </el-tag>
      </template>
      <template #authRequired="{ row }">
        <el-tag :type="row.authRequired ? 'success' : 'info'" size="small">
          {{ row.authRequired ? '需鉴权' : '公开' }}
        </el-tag>
      </template>
    </avue-crud>

    <!-- SQL测试弹窗 -->
    <el-dialog
      v-model="sqlTestVisible"
      title="SQL测试"
      width="800px"
      destroy-on-close
    >
      <el-form :model="sqlTestForm" label-width="100px">
        <el-form-item label="数据源">
          <el-select v-model="sqlTestForm.datasourceId" placeholder="请选择数据源" style="width: 100%">
            <el-option
              v-for="item in dicDatasource"
              :key="item.id"
              :label="item.name"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item label="SQL语句">
          <el-input
            v-model="sqlTestForm.sqlScript"
            type="textarea"
            :rows="8"
            placeholder="请输入SQL语句"
          />
        </el-form-item>
        <el-form-item label="测试参数">
          <el-input
            v-model="sqlTestForm.params"
            type="textarea"
            :rows="3"
            placeholder="JSON格式参数，如：{&quot;name&quot;: &quot;test&quot;}"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="sqlTestVisible = false">取消</el-button>
        <el-button type="primary" :loading="sqlTestLoading" @click="executeSqlTest">
          执行测试
        </el-button>
      </template>
    </el-dialog>

    <!-- API文档弹窗 -->
    <el-dialog
      v-model="docVisible"
      title="API文档"
      width="800px"
      destroy-on-close
    >
      <el-descriptions :column="1" border>
        <el-descriptions-item label="API名称">{{ currentApi.name }}</el-descriptions-item>
        <el-descriptions-item label="请求路径">
          <el-tag type="primary">{{ currentApi.method }} {{ currentApi.path }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="数据源">{{ currentApi.datasourceName }}</el-descriptions-item>
        <el-descriptions-item label="鉴权要求">
          <el-tag :type="currentApi.authRequired ? 'warning' : 'success'">
            {{ currentApi.authRequired ? '需要鉴权' : '公开访问' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item v-if="currentApi.permissionCode" label="权限标识">
          <el-tag>{{ currentApi.permissionCode }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="SQL语句">
          <pre class="sql-preview">{{ currentApi.sqlScript }}</pre>
        </el-descriptions-item>
        <el-descriptions-item v-if="currentApi.requestParams" label="请求参数">
          <el-table :data="parseJson(currentApi.requestParams)" border size="small">
            <el-table-column prop="name" label="参数名" />
            <el-table-column prop="type" label="类型" width="100" />
            <el-table-column prop="required" label="必填" width="80">
              <template #default="{ row }">
                <el-tag :type="row.required ? 'danger' : 'info'" size="small">
                  {{ row.required ? '是' : '否' }}
                </el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="description" label="说明" />
          </el-table>
        </el-descriptions-item>
        <el-descriptions-item v-if="currentApi.responseFields" label="响应字段">
          <el-table :data="parseJson(currentApi.responseFields)" border size="small">
            <el-table-column prop="name" label="字段名" />
            <el-table-column prop="type" label="类型" width="100" />
            <el-table-column prop="description" label="说明" />
          </el-table>
        </el-descriptions-item>
      </el-descriptions>
      <div class="api-example">
        <h4>请求示例</h4>
        <pre class="code-block">curl -X {{ currentApi.method }} "{{ baseUrl }}{{ currentApi.path }}" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}"</pre>
      </div>
      <template #footer>
        <el-button @click="docVisible = false">关闭</el-button>
      </template>
    </el-dialog>

    <!-- SQL测试结果弹窗 -->
    <el-dialog
      v-model="resultVisible"
      title="执行结果"
      width="900px"
      destroy-on-close
    >
      <el-tabs v-model="resultTab">
        <el-tab-pane label="数据结果" name="data">
          <el-table
            :data="resultData"
            border
            max-height="400"
            style="width: 100%"
          >
            <el-table-column
              v-for="col in resultColumns"
              :key="col"
              :prop="col"
              :label="col"
              min-width="120"
            />
          </el-table>
          <div v-if="resultData.length === 0" class="empty-result">
            暂无数据
          </div>
        </el-tab-pane>
        <el-tab-pane label="执行信息" name="info">
          <el-descriptions :column="2" border>
            <el-descriptions-item label="执行时间">{{ executeTime }}ms</el-descriptions-item>
            <el-descriptions-item label="影响行数">{{ affectRows }}</el-descriptions-item>
            <el-descriptions-item label="返回行数">{{ resultData.length }}</el-descriptions-item>
          </el-descriptions>
        </el-tab-pane>
        <el-tab-pane label="SQL日志" name="log">
          <pre class="sql-log">{{ executeLog }}</pre>
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <el-button @click="resultVisible = false">关闭</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="api-list">
import { computed, ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { CaretRight } from '@element-plus/icons-vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { ApiServiceApi, SqlTestApi, DatasourceQueryApi, RoleQueryApi } from '@/api'
import { crudOption, commonDict } from '@/dict'
import useOption from './option'

const resource = 'apiService'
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
const dicDatasource = ref<any[]>([])
const dicRole = ref<any[]>([])

// API 实例
const apiServiceApi = new ApiServiceApi()
const sqlTestApi = new SqlTestApi()
const datasourceQueryApi = new DatasourceQueryApi()
const roleQueryApi = new RoleQueryApi()

const service = new CrudService(apiServiceApi, data)
service.state.loading = loading
service.state.page = page

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  ...useOption({ dicDatasource: dicDatasource.value, dicRole: dicRole.value })
}))

const baseUrl = ref(window.location.origin)

const getStatusType = (status: string) => {
  const map: Record<string, string> = {
    draft: 'info',
    published: 'success',
    unpublished: 'warning'
  }
  return map[status] || 'info'
}

const getStatusLabel = (status: string) => {
  const item = commonDict.apiStatus.find(d => d.value === status)
  return item?.label || status
}

// SQL测试相关
const sqlTestVisible = ref(false)
const sqlTestLoading = ref(false)
const sqlTestForm = ref({
  datasourceId: '',
  sqlScript: '',
  params: '{}'
})

// API文档相关
const docVisible = ref(false)
const currentApi = ref<any>({})

// 执行结果相关
const resultVisible = ref(false)
const resultTab = ref('data')
const resultData = ref<any[]>([])
const resultColumns = ref<string[]>([])
const executeTime = ref(0)
const affectRows = ref(0)
const executeLog = ref('')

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

const handlePublish = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要发布该API吗？发布后外部可访问。', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await apiServiceApi.publish(row.id)
    ElMessage.success('发布成功')
    loadData()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '发布失败')
    }
  }
}

const handleUnpublish = async (row: any) => {
  try {
    await ElMessageBox.confirm('确定要下架该API吗？下架后外部将无法访问。', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    await apiServiceApi.unpublish(row.id)
    ElMessage.success('下架成功')
    loadData()
  } catch (error: any) {
    if (error !== 'cancel') {
      ElMessage.error(error.message || '下架失败')
    }
  }
}

// 打开SQL测试弹窗
const handleTestDialog = () => {
  sqlTestForm.value = {
    datasourceId: dicDatasource.value[0]?.id || '',
    sqlScript: '',
    params: '{}'
  }
  sqlTestVisible.value = true
}

// SQL测试（从列表点击）
const handleSqlTest = (row: any) => {
  sqlTestForm.value = {
    datasourceId: row.datasourceId,
    sqlScript: row.sqlScript || '',
    params: '{}'
  }
  sqlTestVisible.value = true
}

// 执行SQL测试
const executeSqlTest = async () => {
  if (!sqlTestForm.value.datasourceId) {
    ElMessage.warning('请选择数据源')
    return
  }
  if (!sqlTestForm.value.sqlScript) {
    ElMessage.warning('请输入SQL语句')
    return
  }

  sqlTestLoading.value = true
  try {
    const params = JSON.parse(sqlTestForm.value.params || '{}')
    const result = await sqlTestApi.execute({
      datasourceId: sqlTestForm.value.datasourceId,
      sqlScript: sqlTestForm.value.sqlScript,
      params
    })

    resultData.value = result.data || []
    resultColumns.value = result.columns || Object.keys(resultData.value[0] || {})
    executeTime.value = result.executeTime || 0
    affectRows.value = result.affectRows || 0
    executeLog.value = result.log || '执行成功'

    resultVisible.value = true
    sqlTestVisible.value = false
    resultTab.value = 'data'
  } catch (error: any) {
    ElMessage.error(error.message || 'SQL执行失败')
    executeLog.value = error.message || '执行失败'
    resultVisible.value = true
    sqlTestVisible.value = false
    resultTab.value = 'log'
  } finally {
    sqlTestLoading.value = false
  }
}

// 显示API文档
const handleShowDoc = (row: any) => {
  currentApi.value = {
    ...row,
    datasourceName: dicDatasource.value.find(d => d.id === row.datasourceId)?.name || ''
  }
  docVisible.value = true
}

// 解析JSON
const parseJson = (jsonStr: string) => {
  try {
    return JSON.parse(jsonStr || '[]')
  } catch {
    return []
  }
}

onMounted(async () => {
  // 加载数据源列表
  try {
    dicDatasource.value = await datasourceQueryApi.getList() || []
  } catch (error) {
    console.error('加载数据源列表失败:', error)
  }

  // 加载角色列表
  try {
    dicRole.value = await roleQueryApi.getList() || []
  } catch (error) {
    console.error('加载角色列表失败:', error)
  }

  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.api-list {
  padding: 20px;
}

.sql-preview {
  background: #f5f7fa;
  padding: 12px;
  border-radius: 4px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 13px;
  white-space: pre-wrap;
  word-break: break-all;
  margin: 0;
}

.code-block {
  background: #1e1e1e;
  color: #d4d4d4;
  padding: 12px;
  border-radius: 4px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 13px;
  white-space: pre-wrap;
  word-break: break-all;
  margin: 0;
}

.api-example {
  margin-top: 20px;
}

.api-example h4 {
  margin-bottom: 10px;
  color: #303133;
}

.sql-log {
  background: #f5f7fa;
  padding: 12px;
  border-radius: 4px;
  font-family: 'Monaco', 'Menlo', monospace;
  font-size: 13px;
  max-height: 300px;
  overflow: auto;
  white-space: pre-wrap;
}

.empty-result {
  text-align: center;
  color: #909399;
  padding: 40px 0;
}
</style>