import { CrudApi, request } from '@daas-fe/core'
import { INTEGRATION_API } from '@datasphere/api'

/**
 * Pipeline API
 */
export class PipelineApi extends CrudApi {
  constructor() {
    super({ resource: INTEGRATION_API.PIPELINE })
  }

  /**
   * 启动 Pipeline
   */
  async start(id: string) {
    return request.post(`${INTEGRATION_API.PIPELINE}/${id}/start`)
  }

  /**
   * 停止 Pipeline
   */
  async stop(id: string) {
    return request.post(`${INTEGRATION_API.PIPELINE}/${id}/stop`)
  }
}

/**
 * 项目 API
 */
export class ProjectApi extends CrudApi {
  constructor() {
    super({ resource: INTEGRATION_API.PROJECT })
  }
}

/**
 * 连接器类型 API
 */
export class ConnectorTypeApi extends CrudApi {
  constructor() {
    super({ resource: INTEGRATION_API.CONNECTOR_TYPE })
  }
}

/**
 * 数据任务 API
 */
export class DataJobApi extends CrudApi {
  constructor() {
    super({ resource: INTEGRATION_API.DATA_JOB })
  }
}

/**
 * 任务日志 API
 */
export class JobLogApi extends CrudApi {
  constructor() {
    super({ resource: INTEGRATION_API.JOB_LOG })
  }
}

export default {
  PipelineApi,
  ProjectApi,
  ConnectorTypeApi,
  DataJobApi,
  JobLogApi
}