import { CrudApi, request } from '@daas-fe/core'

// 数据服务 API 前缀
const DATA_SERVICE_API_PREFIX = '/api/dataservice/api'

/**
 * API 服务 API
 */
export class ApiServiceApi extends CrudApi {
  constructor() {
    super({ resource: DATA_SERVICE_API_PREFIX })
  }

  /**
   * 发布 API
   */
  async publish(id: string) {
    return request.post(`${DATA_SERVICE_API_PREFIX}/${id}/publish`)
  }

  /**
   * 下架 API
   */
  async unpublish(id: string) {
    return request.post(`${DATA_SERVICE_API_PREFIX}/${id}/unpublish`)
  }
}

/**
 * SQL 测试 API
 */
export class SqlTestApi {
  /**
   * 执行 SQL 测试
   */
  async execute(data: {
    datasourceId: string
    sqlScript: string
    params?: any
  }) {
    return request.post('/api/dataservice/sql/test', data)
  }
}

/**
 * 数据源查询 API (用于获取数据源列表)
 */
export class DatasourceQueryApi {
  /**
   * 获取数据源列表
   */
  async getList() {
    return request.get('/api/data/dsInfo/list')
  }
}

/**
 * 角色查询 API (用于获取角色列表)
 */
export class RoleQueryApi {
  /**
   * 获取角色列表
   */
  async getList() {
    return request.get('/api/foundation/rbac/role/list')
  }
}

export default {
  ApiServiceApi,
  SqlTestApi,
  DatasourceQueryApi,
  RoleQueryApi
}