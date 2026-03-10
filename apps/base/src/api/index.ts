import { CrudApi } from '@daas-fe/core'
import { RBAC_API, MGMT_API, AUDIT_API } from '@datasphere/api'

/**
 * 用户 API
 */
export class UserApi extends CrudApi {
  constructor() {
    super({ resource: RBAC_API.USER })
  }
}

/**
 * 角色 API
 */
export class RoleApi extends CrudApi {
  constructor() {
    super({ resource: RBAC_API.ROLE })
  }

  /**
   * 获取角色资源
   */
  async getRoleResources(roleId: string) {
    return this.getData(`${roleId}/resource`, {})
  }

  /**
   * 更新角色资源
   */
  async updateRoleResources(roleId: string, resourceIds: string[]) {
    return this.putData(`${roleId}/resource`, resourceIds)
  }
}

/**
 * 资源 API
 */
export class ResourceApi extends CrudApi {
  constructor() {
    super({ resource: RBAC_API.RESOURCE })
  }

  /**
   * 获取应用资源树
   */
  async getAppResources(appId: string) {
    return this.getData(`app/${appId}`, {})
  }
}

/**
 * 客户端 API
 */
export class ClientApi extends CrudApi {
  constructor() {
    super({ resource: RBAC_API.CLIENT })
  }
}

/**
 * 字典 API
 */
export class DictApi extends CrudApi {
  constructor() {
    super({ resource: MGMT_API.DICT })
  }
}

/**
 * 字典项 API
 */
export class DictItemApi extends CrudApi {
  constructor() {
    super({ resource: MGMT_API.DICT_ITEM })
  }
}

/**
 * 应用管理 API
 */
export class ApplicationApi extends CrudApi {
  constructor() {
    super({ resource: MGMT_API.APPLICATION })
  }
}

/**
 * 配置管理 API
 */
export class PropertyApi extends CrudApi {
  constructor() {
    super({ resource: MGMT_API.PROPERTY })
  }
}

/**
 * 登录日志 API
 */
export class LoginLogApi extends CrudApi {
  constructor() {
    super({ resource: AUDIT_API.LOGIN_LOG })
  }
}

/**
 * 操作日志 API
 */
export class OperationLogApi extends CrudApi {
  constructor() {
    super({ resource: AUDIT_API.OPERATION_LOG })
  }
}

// 默认导出
export default {
  UserApi,
  RoleApi,
  ResourceApi,
  ClientApi,
  DictApi,
  DictItemApi,
  ApplicationApi,
  PropertyApi,
  LoginLogApi,
  OperationLogApi
}