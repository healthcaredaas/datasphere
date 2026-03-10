import { CrudApi } from '@daas-fe/core'
import { QUALITY_API } from '@datasphere/api'

/**
 * 质量规则 API
 */
export class RuleApi extends CrudApi {
  constructor() {
    super({ resource: QUALITY_API.RULE })
  }
}

/**
 * 质量任务 API
 */
export class TaskApi extends CrudApi {
  constructor() {
    super({ resource: QUALITY_API.TASK })
  }

  /**
   * 执行任务
   */
  async execute(id: string) {
    return this.getData(`${id}/execute`, {})
  }
}

/**
 * 质量报告 API
 */
export class ReportApi extends CrudApi {
  constructor() {
    super({ resource: QUALITY_API.REPORT })
  }
}

export default {
  RuleApi,
  TaskApi,
  ReportApi
}