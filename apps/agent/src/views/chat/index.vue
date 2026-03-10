<template>
  <div class="chat-container">
    <!-- 侧边栏 - 会话列表 -->
    <div class="sidebar">
      <div class="sidebar-header">
        <el-button type="primary" @click="createNewSession">
          <el-icon><Plus /></el-icon>
          新建对话
        </el-button>
      </div>
      <div class="session-list">
        <div
          v-for="session in sessions"
          :key="session.id"
          :class="['session-item', { active: currentSession?.id === session.id }]"
          @click="selectSession(session)"
        >
          <el-icon><ChatDotRound /></el-icon>
          <span class="session-title">{{ session.title || '新对话' }}</span>
          <el-dropdown trigger="click" @command="handleSessionCommand($event, session)">
            <el-icon class="more-icon"><MoreFilled /></el-icon>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item command="rename">重命名</el-dropdown-item>
                <el-dropdown-item command="archive">归档</el-dropdown-item>
                <el-dropdown-item command="delete" divided>删除</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
    </div>

    <!-- 主聊天区域 -->
    <div class="main-chat">
      <template v-if="currentSession">
        <!-- 消息列表 -->
        <div class="message-list" ref="messageListRef">
          <div
            v-for="msg in messages"
            :key="msg.id"
            :class="['message', msg.role.toLowerCase()]"
          >
            <div class="message-avatar">
              <el-avatar :size="36" :icon="msg.role === 'USER' ? User : Monitor" />
            </div>
            <div class="message-content">
              <div class="message-header">
                <span class="role-name">{{ msg.role === 'USER' ? '我' : 'AI助手' }}</span>
                <span class="message-time">{{ formatTime(msg.createTime) }}</span>
              </div>
              <div class="message-text" v-html="renderContent(msg)"></div>
            </div>
          </div>
          <div v-if="loading || streaming" class="message assistant">
            <div class="message-avatar">
              <el-avatar :size="36" :icon="Monitor" />
            </div>
            <div class="message-content">
              <div class="typing-indicator">
                <span></span><span></span><span></span>
              </div>
              <div v-if="streamingContent" class="message-text streaming" v-html="renderMarkdown(streamingContent)"></div>
            </div>
          </div>
        </div>

        <!-- 输入区域 -->
        <div class="input-area">
          <el-input
            v-model="inputMessage"
            type="textarea"
            :rows="3"
            placeholder="输入消息... (Ctrl+Enter 发送)"
            :disabled="loading || streaming"
            @keydown.ctrl.enter="sendMessage"
          />
          <div class="input-actions">
            <el-select v-model="selectedModelId" placeholder="选择模型" size="small" style="width: 180px;">
              <el-option
                v-for="model in models"
                :key="model.id"
                :label="model.modelName"
                :value="model.id"
              />
            </el-select>
            <el-checkbox v-model="useStream" label="流式输出" />
            <el-button type="primary" :loading="loading || streaming" @click="sendMessage">
              发送
              <el-icon class="el-icon--right"><Promotion /></el-icon>
            </el-button>
          </div>
        </div>
      </template>

      <!-- 空状态 -->
      <div v-else class="empty-state">
        <el-icon :size="64"><ChatDotRound /></el-icon>
        <h2>DataSphere AI Agent</h2>
        <p>您的智能数据助手，帮助您完成数据治理任务</p>
        <div class="quick-actions">
          <el-button v-for="action in quickActions" :key="action.text"
                     type="default" size="default" @click="quickStart(action)">
            {{ action.text }}
          </el-button>
        </div>
        <el-button type="primary" size="large" @click="createNewSession">
          开始对话
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus, ChatDotRound, MoreFilled, User, Monitor, Promotion } from '@element-plus/icons-vue'
import { marked } from 'marked'
import hljs from 'highlight.js'
import 'highlight.js/styles/github.css'
import { sessionApi, modelApi } from '@/api'
import { useUserStore } from '@daas-fe/core'

// 配置 marked
marked.setOptions({
  highlight: (code: string, lang: string) => {
    if (lang && hljs.getLanguage(lang)) {
      return hljs.highlight(code, { language: lang }).value
    }
    return hljs.highlightAuto(code).value
  },
  breaks: true,
  gfm: true
})

// 用户上下文
const userStore = useUserStore()
const userId = computed(() => String(userStore.user?.id || 'default'))
const tenantId = computed(() => String((userStore.user as any)?.tenantId || 'default'))

const sessions = ref<any[]>([])
const currentSession = ref<any>(null)
const messages = ref<any[]>([])
const inputMessage = ref('')
const loading = ref(false)
const streaming = ref(false)
const streamingContent = ref('')
const models = ref<any[]>([])
const selectedModelId = ref('')
const useStream = ref(true)
const messageListRef = ref<HTMLElement | null>(null)

const quickActions = [
  { text: '查询门诊数据', prompt: '帮我查询最近一周的门诊数据统计' },
  { text: '生成质量规则', prompt: '为患者信息表生成数据质量检测规则' },
  { text: '配置数据同步', prompt: '帮我配置HIS到数据中心的数据同步管道' }
]

// 加载会话列表
const loadSessions = async () => {
  try {
    const res = await sessionApi.listByUser(userId.value)
    sessions.value = res.data || []
  } catch (e) {
    console.error('加载会话列表失败', e)
  }
}

// 加载模型列表
const loadModels = async () => {
  try {
    const res = await modelApi.listEnabled()
    models.value = res.data || []
    if (models.value.length > 0) {
      selectedModelId.value = models.value[0].id
    }
  } catch (e) {
    console.error('加载模型列表失败', e)
  }
}

// 创建新会话
const createNewSession = async () => {
  try {
    const res = await sessionApi.add({
      title: '新对话',
      modelId: selectedModelId.value,
      userId: userId.value,
      tenantId: tenantId.value
    })
    sessions.value.unshift(res.data)
    selectSession(res.data)
    ElMessage.success('创建成功')
  } catch (e) {
    ElMessage.error('创建会话失败')
  }
}

// 选择会话
const selectSession = async (session: any) => {
  currentSession.value = session
  if (session.modelId) {
    selectedModelId.value = session.modelId
  }
  await loadMessages(session.id)
}

// 加载消息
const loadMessages = async (sessionId: string) => {
  try {
    const res = await sessionApi.getMessages(sessionId)
    messages.value = res.data || []
    scrollToBottom()
  } catch (e) {
    console.error('加载消息失败', e)
  }
}

// 发送消息
const sendMessage = async () => {
  if (!inputMessage.value.trim() || !currentSession.value) return
  if (loading.value || streaming.value) return

  const content = inputMessage.value.trim()
  inputMessage.value = ''

  // 添加用户消息
  const userMsg = {
    id: 'temp_' + Date.now(),
    sessionId: currentSession.value.id,
    role: 'USER',
    content: content,
    createTime: new Date().toISOString()
  }
  messages.value.push(userMsg)
  scrollToBottom()

  if (useStream.value) {
    await sendStreamMessage(content)
  } else {
    await sendSyncMessage(content)
  }
}

// 同步发送消息
const sendSyncMessage = async (content: string) => {
  loading.value = true
  try {
    const res = await sessionApi.sendMessage(currentSession.value.id, content)
    messages.value.push(res.data)
    scrollToBottom()
  } catch (e) {
    ElMessage.error('发送消息失败')
    // 移除用户消息
    messages.value.pop()
  } finally {
    loading.value = false
  }
}

// 流式发送消息
const sendStreamMessage = async (content: string) => {
  streaming.value = true
  streamingContent.value = ''

  try {
    const response = await fetch(`/api/v1/agent/sessions/${currentSession.value.id}/messages/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        content,
        userId: userId.value,
        tenantId: tenantId.value
      })
    })

    if (!response.ok) {
      throw new Error('请求失败')
    }

    const reader = response.body?.getReader()
    const decoder = new TextDecoder()

    if (!reader) {
      throw new Error('无法读取响应')
    }

    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        if (line.startsWith('data:')) {
          const data = line.slice(5).trim()
          if (data) {
            try {
              const parsed = JSON.parse(data)
              if (parsed.token) {
                streamingContent.value += parsed.token
                scrollToBottom()
              }
            } catch (e) {
              // 忽略解析错误
            }
          }
        }
      }
    }

    // 添加最终消息
    if (streamingContent.value) {
      messages.value.push({
        id: Date.now().toString(),
        sessionId: currentSession.value.id,
        role: 'ASSISTANT',
        content: streamingContent.value,
        createTime: new Date().toISOString()
      })
    }

  } catch (e) {
    ElMessage.error('流式发送失败')
    messages.value.pop()
  } finally {
    streaming.value = false
    streamingContent.value = ''
  }
}

// 快捷操作
const quickStart = async (action: any) => {
  if (!currentSession.value) {
    await createNewSession()
  }
  inputMessage.value = action.prompt
  await sendMessage()
}

// 会话操作
const handleSessionCommand = (command: string, session: any) => {
  switch (command) {
    case 'rename':
      ElMessageBox.prompt('请输入新标题', '重命名', {
        inputValue: session.title,
        confirmButtonText: '确定',
        cancelButtonText: '取消'
      }).then(async ({ value }) => {
        await sessionApi.update({ id: session.id, title: value })
        session.title = value
        ElMessage.success('重命名成功')
      }).catch(() => {})
      break
    case 'archive':
      sessionApi.update({ id: session.id, status: 'ARCHIVED' }).then(() => {
        sessions.value = sessions.value.filter(s => s.id !== session.id)
        if (currentSession.value?.id === session.id) {
          currentSession.value = null
        }
        ElMessage.success('已归档')
      })
      break
    case 'delete':
      ElMessageBox.confirm('确定删除该会话吗？', '提示', {
        type: 'warning'
      }).then(async () => {
        await sessionApi.delete(session.id)
        sessions.value = sessions.value.filter(s => s.id !== session.id)
        if (currentSession.value?.id === session.id) {
          currentSession.value = null
        }
        ElMessage.success('删除成功')
      }).catch(() => {})
      break
  }
}

// 渲染内容
const renderContent = (msg: any) => {
  if (msg.contentType === 'SQL') {
    return `<pre class="sql-code"><code class="language-sql">${escapeHtml(msg.content)}</code></pre>`
  }
  return renderMarkdown(msg.content)
}

// 渲染Markdown
const renderMarkdown = (content: string) => {
  if (!content) return ''
  return marked(content) as string
}

// 转义HTML
const escapeHtml = (text: string) => {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

// 格式化时间
const formatTime = (time: string) => {
  if (!time) return ''
  const date = new Date(time)
  return date.toLocaleString('zh-CN')
}

// 滚动到底部
const scrollToBottom = () => {
  nextTick(() => {
    if (messageListRef.value) {
      messageListRef.value.scrollTop = messageListRef.value.scrollHeight
    }
  })
}

onMounted(() => {
  loadSessions()
  loadModels()
})
</script>

<style scoped>
.chat-container {
  display: flex;
  height: 100%;
  background: #f5f7fa;
}

.sidebar {
  width: 280px;
  background: #fff;
  border-right: 1px solid #e4e7ed;
  display: flex;
  flex-direction: column;
}

.sidebar-header {
  padding: 16px;
  border-bottom: 1px solid #e4e7ed;
}

.session-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px;
}

.session-item {
  display: flex;
  align-items: center;
  padding: 12px;
  border-radius: 8px;
  cursor: pointer;
  margin-bottom: 4px;
  gap: 8px;
}

.session-item:hover {
  background: #f5f7fa;
}

.session-item.active {
  background: #ecf5ff;
  color: #409eff;
}

.session-title {
  flex: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.more-icon {
  opacity: 0;
  transition: opacity 0.2s;
}

.session-item:hover .more-icon {
  opacity: 1;
}

.main-chat {
  flex: 1;
  display: flex;
  flex-direction: column;
  max-height: 100%;
}

.message-list {
  flex: 1;
  overflow-y: auto;
  padding: 20px;
}

.message {
  display: flex;
  margin-bottom: 20px;
  gap: 12px;
}

.message.user {
  flex-direction: row-reverse;
}

.message-content {
  max-width: 70%;
}

.message.user .message-content {
  align-items: flex-end;
}

.message-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 4px;
}

.message.user .message-header {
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

.message-text {
  background: #fff;
  padding: 12px 16px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.message.user .message-text {
  background: #409eff;
  color: #fff;
}

.message-text.streaming {
  background: #fff;
  color: #303133;
  border: 1px dashed #409eff;
}

.message-text :deep(pre) {
  background: #f5f7fa;
  padding: 12px;
  border-radius: 4px;
  overflow-x: auto;
}

.message-text :deep(code) {
  font-family: 'Fira Code', 'Monaco', monospace;
  font-size: 13px;
}

.message.user .message-text :deep(pre),
.message.user .message-text :deep(code) {
  background: rgba(255,255,255,0.1);
  color: #fff;
}

.sql-code {
  background: #282c34;
  color: #abb2bf;
  padding: 16px;
  border-radius: 8px;
  overflow-x: auto;
}

.typing-indicator {
  display: flex;
  gap: 4px;
  padding: 8px 0;
}

.typing-indicator span {
  width: 8px;
  height: 8px;
  background: #409eff;
  border-radius: 50%;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-indicator span:nth-child(2) {
  animation-delay: 0.2s;
}

.typing-indicator span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes typing {
  0%, 80%, 100% {
    transform: scale(0.6);
    opacity: 0.6;
  }
  40% {
    transform: scale(1);
    opacity: 1;
  }
}

.input-area {
  padding: 16px 20px;
  background: #fff;
  border-top: 1px solid #e4e7ed;
}

.input-actions {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
}

.empty-state {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #909399;
  gap: 16px;
}

.empty-state h2 {
  color: #303133;
  margin: 0;
}

.empty-state p {
  margin: 0;
}

.quick-actions {
  display: flex;
  gap: 12px;
  margin: 16px 0;
}
</style>