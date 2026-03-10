import { CrudApi, request } from '@daas-fe/core'

// 数据标准 API 前缀
const STANDARD_API_PREFIX = '/api/normalize/standard'

/**
 * 数据标准 API
 */
export class StandardApi extends CrudApi {
  constructor() {
    super({ resource: STANDARD_API_PREFIX })
  }

  /**
   * 发布标准
   */
  async publish(id: string) {
    return request.post(`${STANDARD_API_PREFIX}/${id}/publish`)
  }

  /**
   * 下架标准
   */
  async unpublish(id: string) {
    return request.post(`${STANDARD_API_PREFIX}/${id}/unpublish`)
  }
}

export default {
  StandardApi
}