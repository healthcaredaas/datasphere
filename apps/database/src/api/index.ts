import { CrudApi, request } from '@daas-fe/core'
import { DATA_SOURCE_API } from '@datasphere/api'

/**
 * 数据源信息 API
 */
export class DatasourceApi extends CrudApi {
  constructor() {
    super({ resource: DATA_SOURCE_API.INFO })
  }

  /**
   * 测试数据源连接
   */
  async testConnection(data: any) {
    return request.post(`${DATA_SOURCE_API.INFO}/test`, data)
  }
}

/**
 * 数据源分类 API
 */
export class DsClassifyApi extends CrudApi {
  constructor() {
    super({ resource: DATA_SOURCE_API.CLASSIFY })
  }
}

/**
 * 数据源类型 API
 */
export class DsTypeApi extends CrudApi {
  constructor() {
    super({ resource: DATA_SOURCE_API.TYPE })
  }
}

export default {
  DatasourceApi,
  DsClassifyApi,
  DsTypeApi
}