<template>
  <div class="tool-call-panel">
    <div class="tool-header" @click="expanded = !expanded">
      <div class="tool-info">
        <el-icon :class="['tool-status', statusClass]">
          <component :is="statusIcon" />
        </el-icon>
        <span class="tool-name">{{ toolName }}</span>
        <span class="tool-time">{{ executionTime }}ms</span>
      </div>
      <el-icon class="expand-icon" :class="{ expanded }">
        <ArrowDown />
      </el-icon>
    </div>
    <el-collapse-transition>
      <div v-show="expanded" class="tool-body">
        <div class="tool-section">
          <div class="section-title">输入参数</div>
          <pre class="section-content">{{ formatJson(params) }}</pre>
        </div>
        <div class="tool-section">
          <div class="section-title">执行结果</div>
          <pre class="section-content" :class="{ error: !success }">{{ formatJson(result) }}</pre>
        </div>
      </div>
    </el-collapse-transition>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { ArrowDown, Loading, CircleCheckFilled, CircleCloseFilled } from '@element-plus/icons-vue'
import type { ToolResult } from '@/api/types'

const props = defineProps<{
  toolName: string
  params: Record<string, any>
  result: ToolResult | null
  executionTime?: number
}>()

const expanded = ref(false)

const success = computed(() => props.result?.success ?? false)

const statusClass = computed(() => {
  if (!props.result) return 'pending'
  return props.result.success ? 'success' : 'error'
})

const statusIcon = computed(() => {
  if (!props.result) return Loading
  return props.result.success ? CircleCheckFilled : CircleCloseFilled
})

const formatJson = (data: any) => {
  if (!data) return 'null'
  try {
    return JSON.stringify(data, null, 2)
  } catch (e) {
    return String(data)
  }
}
</script>

<style scoped>
.tool-call-panel {
  background: #f5f7fa;
  border-radius: 8px;
  margin: 8px 0;
  overflow: hidden;
}

.tool-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  cursor: pointer;
  background: #fff;
  border-bottom: 1px solid #ebeef5;
}

.tool-header:hover {
  background: #fafafa;
}

.tool-info {
  display: flex;
  align-items: center;
  gap: 8px;
}

.tool-status {
  font-size: 16px;
}

.tool-status.pending {
  color: #e6a23c;
  animation: spin 1s linear infinite;
}

.tool-status.success {
  color: #67c23a;
}

.tool-status.error {
  color: #f56c6c;
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.tool-name {
  font-weight: 500;
  color: #303133;
}

.tool-time {
  font-size: 12px;
  color: #909399;
}

.expand-icon {
  transition: transform 0.2s;
  color: #909399;
}

.expand-icon.expanded {
  transform: rotate(180deg);
}

.tool-body {
  padding: 16px;
}

.tool-section {
  margin-bottom: 12px;
}

.tool-section:last-child {
  margin-bottom: 0;
}

.section-title {
  font-size: 12px;
  color: #909399;
  margin-bottom: 8px;
}

.section-content {
  background: #fff;
  padding: 12px;
  border-radius: 4px;
  margin: 0;
  font-family: 'Fira Code', Monaco, monospace;
  font-size: 12px;
  line-height: 1.5;
  overflow-x: auto;
  white-space: pre-wrap;
  word-break: break-all;
}

.section-content.error {
  color: #f56c6c;
  background: #fef0f0;
}
</style>