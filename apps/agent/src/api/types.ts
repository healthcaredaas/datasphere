// Type declarations for Agent module

export interface AgentSession {
  id: string
  title: string
  userId: string
  tenantId: string
  status: string
  modelId: string
  context: string
  messageCount: number
  lastActiveTime: string
  createTime: string
}

export interface AgentMessage {
  id: string
  sessionId: string
  role: string
  content: string
  contentType: string
  toolCalls: string
  tokenUsage: string
  knowledgeRefs: string
  parentMessageId: string
  createTime: string
}

export interface ModelConfig {
  id: string
  modelName: string
  modelType: string
  apiEndpoint: string
  apiKey: string
  modelParams: string
  capabilities: string
  priority: number
  status: number
  tenantId: string
}

export interface Knowledge {
  id: string
  knowledgeType: string
  title: string
  content: string
  vectorId: string
  tags: string
  source: string
  validFrom: string
  validTo: string
  tenantId: string
}

export interface ApiKey {
  id: string
  keyName: string
  apiKey: string
  userId: string
  tenantId: string
  permissions: string
  rateLimit: number
  expiredAt: string
  lastUsedAt: string
  status: number
}

export interface TokenUsage {
  id: string
  sessionId: string
  userId: string
  tenantId: string
  modelId: string
  inputTokens: number
  outputTokens: number
  totalTokens: number
  costAmount: number
  usageDate: string
}

export interface ToolDefinition {
  id: string
  toolName: string
  toolType: string
  description: string
  inputSchema: string
  outputSchema: string
  executorClass: string
  permissionCode: string
  status: number
}