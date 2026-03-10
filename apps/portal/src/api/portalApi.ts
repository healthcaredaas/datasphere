import { request, getConfig } from '@daas-fe/core'
import type { AppInfo } from '@/stores/app'

const PORTAL_APP_CODE = 'portal'

const getAuthURL = () => {
  const config = getConfig(PORTAL_APP_CODE)
  return config?.authURL || ''
}

export default {
  /**
   * 获取用户可访问的应用列表
   */
  getApp: (appId: string): Promise<AppInfo[]> => {
    const params = { appId }
    return request.get('account/user/app', {
      params,
      baseURL: getAuthURL()
    })
  },

  /**
   * 获取应用详情
   */
  getAppDetail: (appCode: string): Promise<AppInfo> => {
    return request.get(`/api/foundation/mgmt/application/${appCode}`)
  }
}