import { CrudApi, request } from '@daas-fe/core'

const DASHBOARD_RESOURCE = '/api/visualization/dashboard'
const PERMISSION_RESOURCE = '/api/visualization/dashboard-permission'
const DATAEASE_RESOURCE = '/api/visualization/dataease'

/**
 * 看板管理 API
 */
export class DashboardApi extends CrudApi {
  constructor() {
    super({ resource: DASHBOARD_RESOURCE })
  }

  /**
   * 获取看板树形结构（管理用）
   */
  async tree(params?: any) {
    return request.get(`${DASHBOARD_RESOURCE}/tree`, { params: { ...params, sortBy: 'orderNo' } })
  }

  /**
   * 获取用户有权限的看板树
   */
  async userTree(params?: any) {
    return request.get(`${DASHBOARD_RESOURCE}/user-tree`, { params: { ...params, sortBy: 'orderNo' } })
  }

  /**
   * 保存看板（新增/编辑）
   */
  async saveDashboard(data: any) {
    return request.post(`${DASHBOARD_RESOURCE}/save`, data)
  }
}

/**
 * 看板权限 API
 */
export class DashboardPermissionApi extends CrudApi {
  constructor() {
    super({ resource: PERMISSION_RESOURCE })
  }

  /**
   * 获取用户看板权限
   */
  async getUserPermission(userId: string) {
    return request.get(`${PERMISSION_RESOURCE}/user/${userId}`)
  }

  /**
   * 获取角色看板权限
   */
  async getRolePermission(roleId: string) {
    return request.get(`${PERMISSION_RESOURCE}/role/${roleId}`)
  }

  /**
   * 批量保存权限
   */
  async batchSave(data: {
    permissionType: '1' | '2' // 1-角色 2-用户
    userId?: string
    roleId?: string
    dashboardIds: string[]
  }) {
    return request.post(`${PERMISSION_RESOURCE}/batch-save`, data)
  }
}

/**
 * DataEase 集成 API
 */
export class DataEaseApi {
  /**
   * 获取 DataEase 看板列表
   */
  async listPanel(params?: any) {
    return request.get(`${DATAEASE_RESOURCE}/panel`, { params })
  }
}

export default {
  DashboardApi,
  DashboardPermissionApi,
  DataEaseApi
}