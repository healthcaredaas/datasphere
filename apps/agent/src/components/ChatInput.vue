<template>
  <div class="chat-input">
    <el-input
      ref="inputRef"
      v-model="content"
      type="textarea"
      :rows="3"
      :placeholder="placeholder"
      :disabled="disabled"
      resize="none"
      @keydown="handleKeydown"
    />
    <div class="input-footer">
      <div class="input-tips">
        <span>Ctrl + Enter 发送</span>
        <span v-if="charCount > 0">{{ charCount }} / {{ maxLength }}</span>
      </div>
      <div class="input-actions">
        <el-button
          v-if="showClear"
          text
          size="small"
          @click="clear"
        >
          清空
        </el-button>
        <el-button
          type="primary"
          :loading="loading"
          :disabled="!canSend"
          @click="handleSend"
        >
          发送
          <el-icon class="el-icon--right"><Promotion /></el-icon>
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { Promotion } from '@element-plus/icons-vue'

const props = defineProps<{
  modelValue?: string
  placeholder?: string
  disabled?: boolean
  loading?: boolean
  maxLength?: number
  showClear?: boolean
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void
  (e: 'send', value: string): void
  (e: 'clear'): void
}>()

const inputRef = ref()
const content = ref(props.modelValue || '')
const maxLength = props.maxLength || 4000

const charCount = computed(() => content.value.length)
const canSend = computed(() => {
  return content.value.trim().length > 0 &&
         !props.disabled &&
         !props.loading &&
         charCount.value <= maxLength
})

watch(() => props.modelValue, (val) => {
  content.value = val || ''
})

watch(content, (val) => {
  emit('update:modelValue', val)
})

const handleKeydown = (e: KeyboardEvent) => {
  if (e.ctrlKey && e.key === 'Enter') {
    e.preventDefault()
    handleSend()
  }
}

const handleSend = () => {
  if (!canSend.value) return
  emit('send', content.value.trim())
  content.value = ''
}

const clear = () => {
  content.value = ''
  emit('clear')
}

const focus = () => {
  inputRef.value?.focus()
}

defineExpose({ focus })
</script>

<style scoped>
.chat-input {
  background: #fff;
  border-radius: 8px;
  border: 1px solid #dcdfe6;
  overflow: hidden;
}

.chat-input:focus-within {
  border-color: #409eff;
}

.chat-input :deep(.el-textarea__inner) {
  border: none;
  box-shadow: none;
  resize: none;
  font-size: 14px;
  line-height: 1.6;
}

.chat-input :deep(.el-textarea__inner:focus) {
  box-shadow: none;
}

.input-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  background: #fafafa;
  border-top: 1px solid #ebeef5;
}

.input-tips {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #909399;
}

.input-actions {
  display: flex;
  gap: 8px;
}
</style>