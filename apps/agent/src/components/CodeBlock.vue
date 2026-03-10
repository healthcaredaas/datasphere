<template>
  <div class="code-block-wrapper">
    <div class="code-header">
      <span class="code-language">{{ language || 'code' }}</span>
      <div class="code-actions">
        <el-tooltip content="复制代码">
          <el-button text size="small" @click="copyCode">
            <el-icon><CopyDocument /></el-icon>
          </el-button>
        </el-tooltip>
        <el-tooltip v-if="showExecute && language === 'sql'" content="执行SQL">
          <el-button text size="small" @click="$emit('execute', code)">
            <el-icon><VideoPlay /></el-icon>
          </el-button>
        </el-tooltip>
      </div>
    </div>
    <pre class="code-content" :class="`language-${language}`"><code>{{ code }}</code></pre>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CopyDocument, VideoPlay } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import hljs from 'highlight.js'

const props = defineProps<{
  code: string
  language?: string
  showExecute?: boolean
}>()

const emit = defineEmits<{
  (e: 'execute', code: string): void
}>()

const copyCode = async () => {
  try {
    await navigator.clipboard.writeText(props.code)
    ElMessage.success('代码已复制')
  } catch (e) {
    ElMessage.error('复制失败')
  }
}
</script>

<style scoped>
.code-block-wrapper {
  background: #282c34;
  border-radius: 8px;
  overflow: hidden;
  margin: 8px 0;
}

.code-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 16px;
  background: #21252b;
  border-bottom: 1px solid #3e4451;
}

.code-language {
  font-size: 12px;
  color: #abb2bf;
  text-transform: uppercase;
}

.code-actions {
  display: flex;
  gap: 4px;
}

.code-content {
  margin: 0;
  padding: 16px;
  overflow-x: auto;
  font-family: 'Fira Code', 'Monaco', 'Menlo', monospace;
  font-size: 13px;
  line-height: 1.5;
  color: #abb2bf;
}

.code-content code {
  background: transparent;
  padding: 0;
}
</style>