/**
 * 微应用配置
 * 定义所有子应用的入口和配置信息
 */

export interface MicroAppConfig {
  name: string
  entry: string
  port: number
  activeRule: string
  prefetch?: boolean
  sync?: boolean
}

// 开发环境配置
const DEV_APPS: MicroAppConfig[] = [
  {
    name: 'base',
    entry: 'http://localhost:1801',
    port: 1801,
    activeRule: '/base',
    prefetch: true,
    sync: true
  },
  {
    name: 'database',
    entry: 'http://localhost:1802',
    port: 1802,
    activeRule: '/database',
    prefetch: true
  },
  {
    name: 'integration',
    entry: 'http://localhost:1803',
    port: 1803,
    activeRule: '/integration',
    prefetch: true
  },
  {
    name: 'masterdata',
    entry: 'http://localhost:1804',
    port: 1804,
    activeRule: '/masterdata',
    prefetch: true
  },
  {
    name: 'normalize',
    entry: 'http://localhost:1805',
    port: 1805,
    activeRule: '/normalize',
    prefetch: true
  },
  {
    name: 'quality',
    entry: 'http://localhost:1806',
    port: 1806,
    activeRule: '/quality',
    prefetch: true
  },
  {
    name: 'hie',
    entry: 'http://localhost:1807',
    port: 1807,
    activeRule: '/hie',
    prefetch: true
  },
  {
    name: 'data-service',
    entry: 'http://localhost:1808',
    port: 1808,
    activeRule: '/data-service',
    prefetch: true
  },
  {
    name: 'visualization',
    entry: 'http://localhost:1809',
    port: 1809,
    activeRule: '/visualization',
    prefetch: true
  }
]

// 生产环境配置（需要替换为实际部署地址）
const PROD_APPS: MicroAppConfig[] = DEV_APPS.map(app => ({
  ...app,
  entry: `/apps/${app.name}` // 生产环境使用相对路径
}))

/**
 * 获取微应用配置
 * @param isDev 是否开发环境
 */
export function getMicroApps(isDev = true): MicroAppConfig[] {
  return isDev ? DEV_APPS : PROD_APPS
}

/**
 * 根据名称获取微应用配置
 * @param name 应用名称
 * @param isDev 是否开发环境
 */
export function getMicroAppByName(name: string, isDev = true): MicroAppConfig | undefined {
  const apps = getMicroApps(isDev)
  return apps.find(app => app.name === name)
}

/**
 * 根据路由获取匹配的微应用
 * @param path 当前路由路径
 * @param isDev 是否开发环境
 */
export function getMicroAppByPath(path: string, isDev = true): MicroAppConfig | undefined {
  const apps = getMicroApps(isDev)
  return apps.find(app => path.startsWith(app.activeRule))
}

export default {
  DEV_APPS,
  PROD_APPS,
  getMicroApps,
  getMicroAppByName,
  getMicroAppByPath
}