import { router as createRouter, getRoute } from '@daas-fe/core'

/**
 * 静态路由 - 登录页
 */
export function loginRoute() {
  return {
    path: '/login',
    name: 'login',
    component: () => import('@/views/login/index.vue'),
    meta: {
      title: '登录',
      hidden: true
    }
  }
}

/**
 * 静态路由 - 404
 */
export function notFoundRoute() {
  return {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/error/404.vue'),
    meta: {
      title: '页面不存在',
      hidden: true
    }
  }
}

/**
 * Portal 布局路由
 */
export function portalLayoutRoute() {
  return {
    path: '/',
    name: 'portal',
    component: () => import('@/components/layout/PortalLayout.vue'),
    meta: {
      title: '门户'
    }
  }
}

/**
 * 生成应用路由
 */
export const routes = (appCode: string) => {
  return [
    loginRoute(),
    portalLayoutRoute(),
    notFoundRoute()
  ]
}

export { getRoute }