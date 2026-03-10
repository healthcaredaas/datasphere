import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { sessionApi, modelApi } from '@/api'
import type { AgentSession, AgentMessage, ModelConfig } from '@/api/types'

/**
 * Agent状态管理
 */
export const useAgentStore = defineStore('agent', () => {
  // 状态
  const sessions = ref<AgentSession[]>([])
  const currentSession = ref<AgentSession | null>(null)
  const messages = ref<AgentMessage[]>([])
  const models = ref<ModelConfig[]>([])
  const selectedModelId = ref<string>('')
  const loading = ref(false)
  const streaming = ref(false)
  const streamingContent = ref('')

  // 计算属性
  const hasActiveSession = computed(() => !!currentSession.value)
  const availableModels = computed(() => models.value.filter(m => m.status === 1))
  const currentModel = computed(() =>
    models.value.find(m => m.id === selectedModelId.value)
  )

  // 加载会话列表
  async function loadSessions(userId: string = 'default') {
    try {
      const res = await sessionApi.listByUser(userId)
      sessions.value = res.data || []
    } catch (e) {
      console.error('加载会话列表失败', e)
      throw e
    }
  }

  // 创建新会话
  async function createSession(title: string = '新对话') {
    try {
      const res = await sessionApi.add({
        title,
        modelId: selectedModelId.value,
        userId: 'default',
        tenantId: 'default'
      })
      sessions.value.unshift(res.data)
      currentSession.value = res.data
      messages.value = []
      return res.data
    } catch (e) {
      console.error('创建会话失败', e)
      throw e
    }
  }

  // 选择会话
  async function selectSession(session: AgentSession) {
    currentSession.value = session
    if (session.modelId) {
      selectedModelId.value = session.modelId
    }
    await loadMessages(session.id)
  }

  // 加载消息
  async function loadMessages(sessionId: string) {
    try {
      const res = await sessionApi.getMessages(sessionId)
      messages.value = res.data || []
    } catch (e) {
      console.error('加载消息失败', e)
      throw e
    }
  }

  // 发送消息
  async function sendMessage(content: string, useStream: boolean = true) {
    if (!currentSession.value) {
      throw new Error('没有活动会话')
    }

    // 添加用户消息
    const userMsg: AgentMessage = {
      id: 'temp_' + Date.now(),
      sessionId: currentSession.value.id,
      role: 'USER',
      content,
      contentType: 'TEXT',
      createTime: new Date().toISOString()
    } as AgentMessage
    messages.value.push(userMsg)

    if (useStream) {
      return await sendStreamMessage(content)
    } else {
      return await sendSyncMessage(content)
    }
  }

  // 同步发送消息
  async function sendSyncMessage(content: string) {
    loading.value = true
    try {
      const res = await sessionApi.sendMessage(currentSession.value!.id, content)
      messages.value.push(res.data)
      return res.data
    } catch (e) {
      // 移除用户消息
      messages.value.pop()
      throw e
    } finally {
      loading.value = false
    }
  }

  // 流式发送消息
  async function sendStreamMessage(content: string) {
    streaming.value = true
    streamingContent.value = ''

    try {
      const response = await fetch(
        `/api/v1/agent/sessions/${currentSession.value!.id}/messages/stream`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content,
            userId: 'default',
            tenantId: 'default'
          })
        }
      )

      if (!response.ok) {
        throw new Error('请求失败')
      }

      const reader = response.body?.getReader()
      if (!reader) {
        throw new Error('无法读取响应')
      }

      const decoder = new TextDecoder()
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
          sessionId: currentSession.value!.id,
          role: 'ASSISTANT',
          content: streamingContent.value,
          contentType: 'TEXT',
          createTime: new Date().toISOString()
        } as AgentMessage)
      }

      return streamingContent.value
    } catch (e) {
      messages.value.pop()
      throw e
    } finally {
      streaming.value = false
      streamingContent.value = ''
    }
  }

  // 加载模型列表
  async function loadModels() {
    try {
      const res = await modelApi.listEnabled()
      models.value = res.data || []
      if (models.value.length > 0 && !selectedModelId.value) {
        selectedModelId.value = models.value[0].id
      }
    } catch (e) {
      console.error('加载模型列表失败', e)
      throw e
    }
  }

  // 删除会话
  async function deleteSession(sessionId: string) {
    try {
      await sessionApi.delete(sessionId)
      sessions.value = sessions.value.filter(s => s.id !== sessionId)
      if (currentSession.value?.id === sessionId) {
        currentSession.value = null
        messages.value = []
      }
    } catch (e) {
      console.error('删除会话失败', e)
      throw e
    }
  }

  // 归档会话
  async function archiveSession(sessionId: string) {
    try {
      await sessionApi.update({ id: sessionId, status: 'ARCHIVED' } as any)
      sessions.value = sessions.value.filter(s => s.id !== sessionId)
      if (currentSession.value?.id === sessionId) {
        currentSession.value = null
        messages.value = []
      }
    } catch (e) {
      console.error('归档会话失败', e)
      throw e
    }
  }

  // 清空状态
  function reset() {
    sessions.value = []
    currentSession.value = null
    messages.value = []
    loading.value = false
    streaming.value = false
    streamingContent.value = ''
  }

  return {
    // 状态
    sessions,
    currentSession,
    messages,
    models,
    selectedModelId,
    loading,
    streaming,
    streamingContent,

    // 计算属性
    hasActiveSession,
    availableModels,
    currentModel,

    // 方法
    loadSessions,
    createSession,
    selectSession,
    loadMessages,
    sendMessage,
    loadModels,
    deleteSession,
    archiveSession,
    reset
  }
})