import { CrudApi, request, useUserStore } from '@daas-fe/core'
import { AGENT_API } from '@datasphere/api'

/**
 * Agent会话API
 */
export class SessionApi extends CrudApi {
  constructor() {
    super({ resource: AGENT_API.SESSION })
  }

  /**
   * 获取用户的会话列表
   */
  async listByUser(userId: string) {
    return this.getData(`user/${userId}`, {})
  }

  /**
   * 获取会话消息
   */
  async getMessages(sessionId: string) {
    return this.getData(`${sessionId}/messages`, {})
  }

  /**
   * 发送消息
   */
  async sendMessage(sessionId: string, content: string, userId?: string, tenantId?: string) {
    const userStore = useUserStore()
    const uid = userId || String(userStore.user?.id || 'default')
    const tid = tenantId || String((userStore.user as any)?.tenantId || 'default')
    return this.postData(`${sessionId}/messages`, { content, userId: uid, tenantId: tid })
  }
}

/**
 * 模型配置API
 */
export class ModelApi extends CrudApi {
  constructor() {
    super({ resource: AGENT_API.MODEL })
  }

  /**
   * 获取启用的模型列表
   */
  async listEnabled() {
    return this.getData('enabled', {})
  }

  /**
   * 测试连接
   */
  async testConnection(id: string) {
    return this.postData(`${id}/test`, {})
  }
}

/**
 * 知识库API
 */
export class KnowledgeApi extends CrudApi {
  constructor() {
    super({ resource: AGENT_API.KNOWLEDGE })
  }

  /**
   * 按类型查询
   */
  async listByType(type: string) {
    return this.getData(`type/${type}`, {})
  }

  /**
   * 语义检索
   */
  async search(query: string, limit: number = 10) {
    return this.getData('search', { query, limit })
  }
}

/**
 * API密钥管理API
 */
export class ApiKeyApi extends CrudApi {
  constructor() {
    super({ resource: AGENT_API.API_KEY })
  }

  /**
   * 生成密钥
   */
  async generate(data: { keyName: string; userId?: string; tenantId?: string; permissions?: string[]; rateLimit?: number }) {
    return this.postData('', data)
  }
}

/**
 * Token用量API
 */
export class UsageApi extends CrudApi {
  constructor() {
    super({ resource: AGENT_API.USAGE })
  }

  /**
   * 获取用户日用量
   */
  async getUserDailyUsage(userId: string, date?: string) {
    return this.getData(`user/${userId}/daily`, { date })
  }

  /**
   * 获取租户月用量
   */
  async getTenantMonthlyUsage(tenantId: string, year?: number, month?: number) {
    return this.getData(`tenant/${tenantId}/monthly`, { year, month })
  }
}

/**
 * 工具定义API
 */
export class ToolApi extends CrudApi {
  constructor() {
    super({ resource: AGENT_API.TOOL })
  }

  /**
   * 获取启用的工具列表
   */
  async listEnabled() {
    return this.getData('enabled', {})
  }

  /**
   * 获取工具Schema
   */
  async getSchema(name: string) {
    return this.getData(`${name}/schema`, {})
  }

  /**
   * 获取所有工具Schema
   */
  async getAllSchemas() {
    return this.getData('schemas', {})
  }
}

// 导出API实例
export const sessionApi = new SessionApi()
export const modelApi = new ModelApi()
export const knowledgeApi = new KnowledgeApi()
export const apiKeyApi = new ApiKeyApi()
export const usageApi = new UsageApi()
export const toolApi = new ToolApi()