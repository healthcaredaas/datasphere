import { request } from '@daas-fe/core'
import { AUTH_API } from '@datasphere/api'

/**
 * 认证 API
 */
export class AuthApi {
  /**
   * OAuth2 登录
   */
  async login(data: {
    username: string
    password: string
    grant_type?: string
    client_id?: string
    client_secret?: string
    scope?: string
  }) {
    const formData = new FormData()
    formData.append('username', data.username)
    formData.append('password', data.password)
    formData.append('grant_type', data.grant_type || 'password')
    formData.append('client_id', data.client_id || 'hscp-web')
    formData.append('client_secret', data.client_secret || 'hscp-secret')
    formData.append('scope', data.scope || 'read write')

    return request.post(AUTH_API.TOKEN, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  }

  /**
   * 获取当前用户信息
   */
  async getProfile() {
    return request.get(AUTH_API.PROFILE)
  }

  /**
   * 获取用户菜单
   */
  async getMenu() {
    return request.get(AUTH_API.MENU)
  }

  /**
   * 退出登录
   */
  async logout() {
    return request.post(AUTH_API.LOGOUT)
  }

  /**
   * 刷新 Token
   */
  async refreshToken(refreshToken: string) {
    const formData = new FormData()
    formData.append('refresh_token', refreshToken)
    formData.append('grant_type', 'refresh_token')
    formData.append('client_id', 'hscp-web')
    formData.append('client_secret', 'hscp-secret')

    return request.post(AUTH_API.TOKEN, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
  }
}

export default {
  AuthApi
}