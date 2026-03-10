<template>
  <div :class="['chat-message', message.role.toLowerCase()]">
    <div class="message-avatar">
      <el-avatar :size="36" :icon="message.role === 'USER' ? User : Monitor" />
    </div>
    <div class="message-body">
      <div class="message-header">
        <span class="role-name">{{ roleLabel }}</span>
        <span class="message-time">{{ formattedTime }}</span>
        <div v-if="message.role === 'ASSISTANT'" class="message-actions">
          <el-tooltip content="复制">
            <el-button text size="small" @click="copyContent">
              <el-icon><CopyDocument /></el-icon>
            </el-button>
          </el-tooltip>
          <el-tooltip content="重新生成">
            <el-button text size="small" @click="$emit('regenerate')">
              <el-icon><Refresh /></el-icon>
            </el-button>
          </el-tooltip>
        </div>
      </div>
      <div class="message-content" v-html="renderedContent"></div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { User, Monitor, CopyDocument, Refresh } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { marked } from 'marked'
import hljs from 'highlight.js'
import type { AgentMessage } from '@/api/types'

const props = defineProps<{
  message: AgentMessage
}>()

const emit = defineEmits<{
  (e: 'regenerate'): void
}>()

const roleLabel = computed(() => {
  return props.message.role === 'USER' ? '我' : 'AI助手'
})

const formattedTime = computed(() => {
  if (!props.message.createTime) return ''
  return new Date(props.message.createTime).toLocaleString('zh-CN')
})

const renderedContent = computed(() => {
  const content = props.message.content
  if (!content) return ''

  if (props.message.contentType === 'SQL') {
    return `<pre class="code-block sql"><code>${escapeHtml(content)}</code></pre>`
  }

  if (props.message.contentType === 'ERROR') {
    return `<div class="error-message">${escapeHtml(content)}</div>`
  }

  return marked(content) as string
})

const escapeHtml = (text: string) => {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

const copyContent = async () => {
  try {
    await navigator.clipboard.writeText(props.message.content)
    ElMessage.success('已复制到剪贴板')
  } catch (e) {
    ElMessage.error('复制失败')
  }
}
</script>

<style scoped>
.chat-message {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
}

.chat-message.user {
  flex-direction: row-reverse;
}

.message-body {
  max-width: 70%;
}

.chat-message.user .message-body {
  align-items: flex-end;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.chat-message.user .message-header {
  flex-direction: row-reverse;
}

.role-name {
  font-weight: 600;
  color: #303133;
}

.message-time {
  font-size: 12px;
  color: #909399;
}

.message-actions {
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.2s;
}

.chat-message:hover .message-actions {
  opacity: 1;
}

.message-content {
  background: #fff;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.chat-message.user .message-content {
  background: #409eff;
  color: #fff;
}

.message-content :deep(pre) {
  background: #f5f7fa;
  padding: 12px;
  border-radius: 4px;
  overflow-x: auto;
}

.message-content :deep(code) {
  font-family: 'Fira Code', Monaco, monospace;
  font-size: 13px;
}

.chat-message.user .message-content :deep(pre),
.chat-message.user .message-content :deep(code) {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.code-block {
  background: #282c34 !important;
  color: #abb2bf !important;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
}

.error-message {
  color: #f56c6c;
  background: #fef0f0;
  padding: 12px;
  border-radius: 8px;
}
</style>