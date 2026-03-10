<template>
  <div class="audit-log">
    <avue-crud
      :permission="permission"
      :option="option"
      v-model:page="page"
      :data="data"
      :table-loading="loading"
      @refresh-change="loadData"
      @search-change="handleSearch"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #status="{ row }">
        <el-tag :type="row.status === 'SUCCESS' ? 'success' : 'danger'">
          {{ row.status === 'SUCCESS' ? '成功' : '失败' }}
        </el-tag>
      </template>
      <template #menu="{ row }">
        <el-button type="primary" text size="small" @click="showDetailDialog(row)">
          详情
        </el-button>
      </template>
    </avue-crud>

    <!-- 详情对话框 -->
    <el-dialog v-model="detailDialogVisible" title="审计日志详情" width="800px">
      <el-descriptions :column="2" border>
        <el-descriptions-item label="会话ID">{{ currentLog.sessionId }}</el-descriptions-item>
        <el-descriptions-item label="消息ID">{{ currentLog.messageId }}</el-descriptions-item>
        <el-descriptions-item label="用户ID">{{ currentLog.userId }}</el-descriptions-item>
        <el-descriptions-item label="租户ID">{{ currentLog.tenantId }}</el-descriptions-item>
        <el-descriptions-item label="操作类型">{{ currentLog.operationType }}</el-descriptions-item>
        <el-descriptions-item label="执行状态">
          <el-tag :type="currentLog.status === 'SUCCESS' ? 'success' : 'danger'">
            {{ currentLog.status === 'SUCCESS' ? '成功' : '失败' }}
          </el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="执行时长">{{ currentLog.executionTime }}ms</el-descriptions-item>
        <el-descriptions-item label="访问IP">{{ currentLog.accessIp }}</el-descriptions-item>
        <el-descriptions-item label="访问时间" :span="2">{{ currentLog.accessTime }}</el-descriptions-item>
      </el-descriptions>

      <div class="detail-section" v-if="currentLog.requestContent">
        <div class="section-title">请求内容</div>
        <pre class="section-content">{{ formatJson(currentLog.requestContent) }}</pre>
      </div>

      <div class="detail-section" v-if="currentLog.responseContent">
        <div class="section-title">响应内容</div>
        <pre class="section-content">{{ formatJson(currentLog.responseContent) }}</pre>
      </div>

      <div class="detail-section" v-if="currentLog.toolsUsed">
        <div class="section-title">使用的工具</div>
        <pre class="section-content">{{ currentLog.toolsUsed }}</pre>
      </div>

      <div class="detail-section" v-if="currentLog.errorMsg">
        <div class="section-title">错误信息</div>
        <pre class="section-content error">{{ currentLog.errorMsg }}</pre>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, onMounted } from 'vue'
import { hasPermission } from '@daas-fe/core'
import { request } from '@daas-fe/core'
import { AGENT_API } from '@datasphere/api'

const resource = 'agent:audit-log'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`)
}))

const data = ref<any[]>([])
const page = reactive({ current: 1, size: 20, total: 0 })
const loading = ref(false)

const option = ref({
  border: true,
  index: true,
  indexLabel: '序号',
  stripe: true,
  menu: true,
  menuWidth: 100,
  align: 'center',
  searchMenuSpan: 6,
  column: [
    { label: '会话ID', prop: 'sessionId', search: true, overHidden: true },
    { label: '用户ID', prop: 'userId', search: true },
    { label: '操作类型', prop: 'operationType', search: true, type: 'select', dicData: [
      { label: '对话', value: 'CHAT' },
      { label: 'SQL生成', value: 'SQL_GENERATE' },
      { label: 'SQL执行', value: 'SQL_EXECUTE' },
      { label: '管道生成', value: 'PIPELINE_GENERATE' },
      { label: '质量规则生成', value: 'QUALITY_RULE_GENERATE' }
    ] },
    { label: '执行状态', prop: 'status', slot: true, search: true },
    { label: '执行时长', prop: 'executionTime' },
    { label: '访问IP', prop: 'accessIp' },
    { label: '访问时间', prop: 'accessTime', sortable: true }
  ]
})

const detailDialogVisible = ref(false)
const currentLog = ref<any>({})

const loadData = async () => {
  loading.value = true
  try {
    const res = await request.get(AGENT_API.AUDIT_LOG, {
      params: { current: page.current, size: page.size }
    })
    data.value = res.data?.records || []
    page.total = res.data?.total || 0
  } catch (e) {
    console.error('加载审计日志失败', e)
  } finally {
    loading.value = false
  }
}

const handleSearch = (done: () => void, params: any) => {
  loadData()
  done()
}

const handleSizeChange = (size: number) => {
  page.size = size
  loadData()
}

const handleCurrentChange = (current: number) => {
  page.current = current
  loadData()
}

const showDetailDialog = (row: any) => {
  currentLog.value = row
  detailDialogVisible.value = true
}

const formatJson = (json: string) => {
  try {
    return JSON.stringify(JSON.parse(json), null, 2)
  } catch (e) {
    return json
  }
}

onMounted(() => {
  if (permission.value.viewBtn) loadData()
})
</script>

<style scoped>
.audit-log {
  padding: 20px;
  background: #fff;
  height: 100%;
  box-sizing: border-box;
}

.detail-section {
  margin-top: 20px;
}

.section-title {
  font-weight: 600;
  margin-bottom: 8px;
  color: #303133;
}

.section-content {
  background: #f5f7fa;
  padding: 12px;
  border-radius: 8px;
  font-family: 'Fira Code', Monaco, monospace;
  font-size: 12px;
  line-height: 1.5;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-all;
  max-height: 300px;
  overflow-y: auto;
}

.section-content.error {
  color: #f56c6c;
  background: #fef0f0;
}
</style>