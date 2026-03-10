// 状态常量
export const SESSION_STATUS = {
  ACTIVE: 'ACTIVE',
  ARCHIVED: 'ARCHIVED',
  DELETED: 'DELETED'
}

export const MESSAGE_ROLE = {
  USER: 'USER',
  ASSISTANT: 'ASSISTANT',
  SYSTEM: 'SYSTEM',
  TOOL: 'TOOL'
}

export const CONTENT_TYPE = {
  TEXT: 'TEXT',
  SQL: 'SQL',
  TABLE: 'TABLE',
  CHART: 'CHART',
  ERROR: 'ERROR'
}

export const MODEL_TYPE = {
  CLAUDE: { label: 'Claude', value: 'CLAUDE' },
  GPT: { label: 'GPT', value: 'GPT' },
  QWEN: { label: '通义千问', value: 'QWEN' },
  LLAMA: { label: 'Llama', value: 'LLAMA' },
  LOCAL: { label: '本地模型', value: 'LOCAL' }
}

export const KNOWLEDGE_TYPE = {
  STANDARD: { label: '标准文档', value: 'STANDARD' },
  TEMPLATE: { label: '规则模板', value: 'TEMPLATE' },
  FAQ: { label: 'FAQ', value: 'FAQ' },
  METADATA: { label: '元数据', value: 'METADATA' }
}

export const TOOL_TYPE = {
  EXECUTION: 'EXECUTION',
  GENERATION: 'GENERATION',
  QUERY: 'QUERY'
}