// Portal Mock 数据 - 仅开发环境使用
import Mock from 'mockjs'
import { mockResult } from '@datasphere/utils'

// 模拟登录
Mock.mock('/oauth2/token', 'post', () => {
  return {
    access_token: 'mock_access_token_' + Date.now(),
    refresh_token: 'mock_refresh_token_' + Date.now(),
    expires_in: 7200,
    token_type: 'Bearer'
  }
})

// 模拟用户信息
const userProfile = {
  id: '1',
  username: 'admin',
  nickName: '管理员',
  avatar: '',
  email: 'admin@example.com',
  phone: '13800138000',
  roles: ['admin'],
  permissions: ['*:*:*']
}

Mock.mock('/account/profile', 'get', () => {
  return mockResult(userProfile)
})

// 模拟菜单
const menuList = [
  {
    id: '1',
    menuName: '系统管理',
    menuCode: 'system',
    icon: 'Setting',
    path: '/system',
    children: [
      {
        id: '1-1',
        menuName: '用户管理',
        menuCode: 'user',
        icon: 'User',
        path: '/base/user',
        appId: 'base'
      },
      {
        id: '1-2',
        menuName: '角色管理',
        menuCode: 'role',
        icon: 'UserFilled',
        path: '/base/role',
        appId: 'base'
      }
    ]
  },
  {
    id: '2',
    menuName: '数据管理',
    menuCode: 'data',
    icon: 'Coin',
    path: '/data',
    children: [
      {
        id: '2-1',
        menuName: '数据源管理',
        menuCode: 'datasource',
        icon: 'Database',
        path: '/database',
        appId: 'database'
      },
      {
        id: '2-2',
        menuName: '数据集成',
        menuCode: 'integration',
        icon: 'Connection',
        path: '/integration',
        appId: 'integration'
      },
      {
        id: '2-3',
        menuName: '主数据管理',
        menuCode: 'masterdata',
        icon: 'Grid',
        path: '/masterdata',
        appId: 'masterdata'
      }
    ]
  }
]

Mock.mock('/account/menu', 'get', () => {
  return mockResult(menuList)
})

// 模拟应用列表
const appList = [
  { id: '1', appCode: 'base', appName: '基础管理', appIcon: 'Setting', appEntry: ':1801' },
  { id: '2', appCode: 'database', appName: '数据源管理', appIcon: 'Database', appEntry: ':1802' },
  { id: '3', appCode: 'integration', appName: '数据集成', appIcon: 'Connection', appEntry: ':1803' },
  { id: '4', appCode: 'masterdata', appName: '主数据管理', appIcon: 'Grid', appEntry: ':1804' },
  { id: '5', appCode: 'normalize', appName: '数据标准', appIcon: 'Document', appEntry: ':1805' },
  { id: '6', appCode: 'quality', appName: '数据质量', appIcon: 'CircleCheck', appEntry: ':1806' },
  { id: '7', appCode: 'hie', appName: '医疗信息交换', appIcon: 'FirstAidKit', appEntry: ':1807' },
  { id: '8', appCode: 'data-service', appName: '数据服务', appIcon: 'Service', appEntry: ':1808' },
  { id: '9', appCode: 'visualization', appName: '数据可视化', appIcon: 'TrendCharts', appEntry: ':1809' }
]

Mock.mock(/account\/user\/app/, 'get', () => {
  return mockResult(appList)
})

export default Mock