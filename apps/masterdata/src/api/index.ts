import { CrudApi, request } from '@daas-fe/core'
import { MASTER_DATA_API } from '@datasphere/api'

/**
 * 机构 API
 */
export class OrganizationApi extends CrudApi {
  constructor() {
    super({ resource: MASTER_DATA_API.ORGANIZATION })
  }

  /**
   * 获取机构树
   */
  async getTree() {
    return this.getData('tree', {})
  }
}

/**
 * 部门 API
 */
export class DepartmentApi extends CrudApi {
  constructor() {
    super({ resource: MASTER_DATA_API.DEPARTMENT })
  }

  /**
   * 获取部门树
   */
  async getTree(organizationId?: string) {
    const params = organizationId ? { organizationId } : {}
    return this.getData('tree', params)
  }
}

/**
 * 人员 API
 */
export class PractitionerApi extends CrudApi {
  constructor() {
    super({ resource: MASTER_DATA_API.PRACTITIONER })
  }
}

/**
 * 代码系统 API
 */
export class CodeSystemApi extends CrudApi {
  constructor() {
    super({ resource: MASTER_DATA_API.CODE_SYSTEM })
  }
}

/**
 * 代码概念 API
 */
export class CodeSystemConceptApi extends CrudApi {
  constructor() {
    super({ resource: MASTER_DATA_API.CODE_SYSTEM_CONCEPT })
  }

  /**
   * 根据代码系统ID获取概念列表
   */
  async getByCodeSystem(codeSystemId: string) {
    return this.getData(`codeSystem/${codeSystemId}`, {})
  }
}

export default {
  OrganizationApi,
  DepartmentApi,
  PractitionerApi,
  CodeSystemApi,
  CodeSystemConceptApi
}