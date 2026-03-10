<template>
  <el-dialog
    v-model="visible"
    :title="title"
    :width="width"
    :close-on-click-modal="false"
    @close="handleClose"
  >
    <div class="sql-result-dialog">
      <!-- SQL语句 -->
      <div class="result-section">
        <div class="section-header">
          <span>SQL语句</span>
          <el-button text size="small" @click="copySql">
            <el-icon><CopyDocument /></el-icon>
            复制
          </el-button>
        </div>
        <CodeBlock :code="sql" language="sql" :show-execute="false" />
      </div>

      <!-- 执行结果 -->
      <div v-if="data && data.length > 0" class="result-section">
        <div class="section-header">
          <span>查询结果 ({{ data.length }} 行)</span>
          <el-button text size="small" @click="exportData">
            <el-icon><Download /></el-icon>
            导出
          </el-button>
        </div>
        <el-table
          :data="data"
          :max-height="400"
          border
          stripe
          size="small"
        >
          <el-table-column
            v-for="col in columns"
            :key="col"
            :prop="col"
            :label="col"
            min-width="120"
            show-overflow-tooltip
          />
        </el-table>
      </div>

      <!-- 空结果 -->
      <el-empty v-else-if="data" description="查询结果为空" />

      <!-- 执行信息 -->
      <div v-if="executionInfo" class="execution-info">
        <el-descriptions :column="4" border size="small">
          <el-descriptions-item label="执行时间">
            {{ executionInfo.executionTime }}ms
          </el-descriptions-item>
          <el-descriptions-item label="返回行数">
            {{ data?.length || 0 }}
          </el-descriptions-item>
          <el-descriptions-item label="数据源">
            {{ executionInfo.datasourceId }}
          </el-descriptions-item>
          <el-descriptions-item label="状态">
            <el-tag type="success">成功</el-tag>
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </div>

    <template #footer>
      <el-button @click="handleClose">关闭</el-button>
      <el-button type="primary" @click="saveAsDataset">保存为数据集</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CopyDocument, Download } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import CodeBlock from './CodeBlock.vue'

const props = defineProps<{
  modelValue: boolean
  title?: string
  width?: string
  sql: string
  data?: any[]
  executionInfo?: {
    executionTime: number
    datasourceId: string
  }
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: boolean): void
  (e: 'save'): void
}>()

const visible = computed({
  get: () => props.modelValue,
  set: (val) => emit('update:modelValue', val)
})

const columns = computed(() => {
  if (!props.data || props.data.length === 0) return []
  return Object.keys(props.data[0])
})

const copySql = async () => {
  try {
    await navigator.clipboard.writeText(props.sql)
    ElMessage.success('SQL已复制')
  } catch (e) {
    ElMessage.error('复制失败')
  }
}

const exportData = () => {
  if (!props.data) return

  const headers = columns.value
  const csv = [
    headers.join(','),
    ...props.data.map(row =>
      headers.map(h => {
        const val = row[h]
        if (val === null || val === undefined) return ''
        if (typeof val === 'string' && val.includes(',')) {
          return `"${val.replace(/"/g, '""')}"`
        }
        return val
      }).join(',')
    )
  ].join('\n')

  const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `query_result_${Date.now()}.csv`
  a.click()
  URL.revokeObjectURL(url)

  ElMessage.success('导出成功')
}

const saveAsDataset = () => {
  emit('save')
}

const handleClose = () => {
  visible.value = false
}
</script>

<style scoped>
.sql-result-dialog {
  max-height: 70vh;
  overflow-y: auto;
}

.result-section {
  margin-bottom: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-weight: 500;
  color: #303133;
}

.execution-info {
  margin-top: 20px;
}
</style>