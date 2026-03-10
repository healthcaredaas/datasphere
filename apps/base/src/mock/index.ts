// Mock 数据 - 仅开发环境使用
import Mock from 'mockjs'
import { mockResult, mockPageResult } from '@datasphere/utils'

// 用户 Mock
const userList = Array.from({ length: 20 }, (_, i) => ({
  id: Mock.Random.guid(),
  username: Mock.Random.name(),
  nickName: Mock.Random.cname(),
  gender: Mock.Random.pick(['1', '2']),
  phone: Mock.Random.string('number', 11),
  email: Mock.Random.email(),
  status: Mock.Random.pick(['0', '1'])
}))

Mock.mock(/\/api\/foundation\/rbac\/user\/page/, 'get', (options: any) => {
  const url = new URL(options.url, 'http://localhost')
  const current = parseInt(url.searchParams.get('current') || '1')
  const size = parseInt(url.searchParams.get('size') || '10')
  const start = (current - 1) * size
  const records = userList.slice(start, start + size)
  return mockResult(mockPageResult(records, current, size, userList.length))
})

// 角色 Mock
const roleList = [
  { id: '1', roleCode: 'admin', roleName: '管理员', description: '系统管理员' },
  { id: '2', roleCode: 'user', roleName: '普通用户', description: '普通用户' },
  { id: '3', roleCode: 'guest', roleName: '访客', description: '访客用户' }
]

Mock.mock(/\/api\/foundation\/rbac\/role\/page/, 'get', () => {
  return mockResult(mockPageResult(roleList, 1, 10, roleList.length))
})

Mock.mock(/\/api\/foundation\/rbac\/role\/list/, 'get', () => {
  return mockResult(roleList)
})

Mock.mock(/\/api\/foundation\/rbac\/role/, 'post', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/rbac\/role/, 'put', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/rbac\/role\/.+/, 'delete', () => {
  return mockResult('success')
})

// 应用 Mock
const appList = [
  { id: '1', appCode: 'base', appName: '基础管理', appNameEn: 'Base', appAbbr: '基础', appIcon: 'Setting', appPath: '/base', isMicroApp: true, appEntry: ':1801', apiPrefix: '/api/base', appVersion: '1.0.0', orderNo: 1, status: true, memo: '基础管理应用' },
  { id: '2', appCode: 'database', appName: '数据源管理', appNameEn: 'Database', appAbbr: '数据源', appIcon: 'Database', appPath: '/database', isMicroApp: true, appEntry: ':1802', apiPrefix: '/api/database', appVersion: '1.0.0', orderNo: 2, status: true, memo: '数据源管理应用' },
  { id: '3', appCode: 'integration', appName: '数据集成', appNameEn: 'Integration', appAbbr: '集成', appIcon: 'Connection', appPath: '/integration', isMicroApp: true, appEntry: ':1803', apiPrefix: '/api/integration', appVersion: '1.0.0', orderNo: 3, status: true, memo: '数据集成应用' }
]

Mock.mock(/\/api\/foundation\/mgmt\/application\/list/, 'get', () => {
  return mockResult(appList)
})

Mock.mock(/\/api\/foundation\/mgmt\/application\/tree/, 'get', () => {
  return mockResult(appList)
})

Mock.mock(/\/api\/foundation\/mgmt\/application\/page/, 'get', () => {
  return mockResult(mockPageResult(appList, 1, 10, appList.length))
})

Mock.mock(/\/api\/foundation\/mgmt\/application/, 'post', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/mgmt\/application/, 'put', () => {
  return mockResult('success')
})

// 资源 Mock
const resourceTree = [
  {
    id: '1',
    applicationId: '1',
    resourceName: '用户管理',
    resourceCode: 'user',
    resourceType: 1,
    url: '/base/user',
    icon: 'User',
    orderNo: 1,
    hiddenMenu: false,
    viewComponent: 'views/rbac/user/index.vue',
    viewUrl: '/base/user',
    children: [
      { id: '1-1', resourceName: '查看', resourceCode: 'user:view', resourceType: 3, orderNo: 1 },
      { id: '1-2', resourceName: '新增', resourceCode: 'user:create', resourceType: 3, orderNo: 2 },
      { id: '1-3', resourceName: '编辑', resourceCode: 'user:update', resourceType: 3, orderNo: 3 },
      { id: '1-4', resourceName: '删除', resourceCode: 'user:delete', resourceType: 3, orderNo: 4 }
    ]
  },
  {
    id: '2',
    applicationId: '1',
    resourceName: '角色管理',
    resourceCode: 'role',
    resourceType: 1,
    url: '/base/role',
    icon: 'UserFilled',
    orderNo: 2,
    hiddenMenu: false,
    viewComponent: 'views/rbac/role/index.vue',
    viewUrl: '/base/role',
    children: [
      { id: '2-1', resourceName: '查看', resourceCode: 'role:view', resourceType: 3, orderNo: 1 },
      { id: '2-2', resourceName: '新增', resourceCode: 'role:create', resourceType: 3, orderNo: 2 },
      { id: '2-3', resourceName: '编辑', resourceCode: 'role:update', resourceType: 3, orderNo: 3 },
      { id: '2-4', resourceName: '删除', resourceCode: 'role:delete', resourceType: 3, orderNo: 4 }
    ]
  }
]

Mock.mock(/\/api\/foundation\/rbac\/resource\/tree/, 'get', () => {
  return mockResult(resourceTree)
})

Mock.mock(/\/api\/foundation\/rbac\/resource\/app\/.+/, 'get', () => {
  return mockResult(resourceTree)
})

Mock.mock(/\/api\/foundation\/rbac\/resource/, 'post', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/rbac\/resource/, 'put', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/rbac\/role\/.+\/resource/, 'get', () => {
  return mockResult([])
})

// 字典 Mock
const dictList = [
  { id: '1', code: 'gender', name: '性别' },
  { id: '2', code: 'status', name: '状态' },
  { id: '3', code: 'yes_no', name: '是否' }
]

Mock.mock(/\/api\/foundation\/mgmt\/dict\/page/, 'get', () => {
  return mockResult(mockPageResult(dictList, 1, 10, dictList.length))
})

Mock.mock(/\/api\/foundation\/mgmt\/dict/, 'post', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/mgmt\/dict/, 'put', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/mgmt\/dict\/.+/, 'delete', () => {
  return mockResult('success')
})

// 字典项 Mock
const dictItemList: any = {
  'gender': [
    { id: '1', value: '1', label: '男', orderSeq: 1 },
    { id: '2', value: '2', label: '女', orderSeq: 2 }
  ],
  'status': [
    { id: '3', value: '0', label: '禁用', orderSeq: 1 },
    { id: '4', value: '1', label: '启用', orderSeq: 2 }
  ],
  'yes_no': [
    { id: '5', value: '0', label: '否', orderSeq: 1 },
    { id: '6', value: '1', label: '是', orderSeq: 2 }
  ]
}

Mock.mock(/\/api\/foundation\/mgmt\/dict-item\/list/, 'get', (options: any) => {
  const url = new URL(options.url, 'http://localhost')
  const dictId = url.searchParams.get('dictId')
  const dict = dictList.find(d => d.id === dictId)
  const items = dict ? dictItemList[dict.code] || [] : []
  return mockResult(items)
})

Mock.mock(/\/api\/foundation\/mgmt\/dict-item/, 'post', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/mgmt\/dict-item/, 'put', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/mgmt\/dict-item\/.+/, 'delete', () => {
  return mockResult('success')
})

// 客户端 Mock
const clientList = [
  { id: '1', clientId: 'web-app', clientSecret: 'secret123', authorizedGrantTypes: ['password', 'refresh_token'], scope: 'all', accessTokenValidity: 3600, refreshTokenValidity: 86400, autoApprove: true },
  { id: '2', clientId: 'mobile-app', clientSecret: 'secret456', authorizedGrantTypes: ['password', 'refresh_token'], scope: 'all', accessTokenValidity: 7200, refreshTokenValidity: 86400, autoApprove: true }
]

Mock.mock(/\/api\/foundation\/rbac\/client\/page/, 'get', () => {
  return mockResult(mockPageResult(clientList, 1, 10, clientList.length))
})

Mock.mock(/\/api\/foundation\/rbac\/client/, 'post', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/rbac\/client/, 'put', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/rbac\/client\/.+/, 'delete', () => {
  return mockResult('success')
})

// 配置 Mock
const propertyList = [
  { id: '1', propertyKey: 'site.name', propertyValue: 'DataSphere', description: '站点名称' },
  { id: '2', propertyKey: 'site.logo', propertyValue: '/logo.png', description: '站点Logo' }
]

Mock.mock(/\/api\/foundation\/mgmt\/property\/page/, 'get', () => {
  return mockResult(mockPageResult(propertyList, 1, 10, propertyList.length))
})

Mock.mock(/\/api\/foundation\/mgmt\/property/, 'post', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/mgmt\/property/, 'put', () => {
  return mockResult('success')
})

Mock.mock(/\/api\/foundation\/mgmt\/property\/.+/, 'delete', () => {
  return mockResult('success')
})

// 登录日志 Mock
const loginLogList = Array.from({ length: 50 }, (_, i) => ({
  id: Mock.Random.guid(),
  username: Mock.Random.name(),
  loginIp: Mock.Random.ip(),
  loginLocation: Mock.Random.city(),
  browser: Mock.Random.pick(['Chrome', 'Firefox', 'Safari', 'Edge']),
  os: Mock.Random.pick(['Windows 10', 'macOS', 'Linux', 'Android']),
  loginStatus: Mock.Random.pick(['success', 'fail']),
  msg: Mock.Random.pick(['登录成功', '密码错误', '用户不存在']),
  loginTime: Mock.Random.datetime()
}))

Mock.mock(/\/api\/foundation\/audit\/login-log\/page/, 'get', (options: any) => {
  const url = new URL(options.url, 'http://localhost')
  const current = parseInt(url.searchParams.get('current') || '1')
  const size = parseInt(url.searchParams.get('size') || '10')
  const start = (current - 1) * size
  const records = loginLogList.slice(start, start + size)
  return mockResult(mockPageResult(records, current, size, loginLogList.length))
})

// 操作日志 Mock
const operationLogList = Array.from({ length: 50 }, (_, i) => ({
  id: Mock.Random.guid(),
  module: Mock.Random.pick(['用户管理', '角色管理', '资源管理', '字典管理']),
  businessType: Mock.Random.pick(['insert', 'update', 'delete', 'select']),
  operatorName: Mock.Random.cname(),
  operatorIp: Mock.Random.ip(),
  operatorLocation: Mock.Random.city(),
  status: Mock.Random.pick(['success', 'fail']),
  requestMethod: Mock.Random.pick(['GET', 'POST', 'PUT', 'DELETE']),
  requestUrl: Mock.Random.url(),
  description: Mock.Random.csentence(5, 15),
  operationTime: Mock.Random.datetime()
}))

Mock.mock(/\/api\/foundation\/audit\/operation-log\/page/, 'get', (options: any) => {
  const url = new URL(options.url, 'http://localhost')
  const current = parseInt(url.searchParams.get('current') || '1')
  const size = parseInt(url.searchParams.get('size') || '10')
  const start = (current - 1) * size
  const records = operationLogList.slice(start, start + size)
  return mockResult(mockPageResult(records, current, size, operationLogList.length))
})

export default Mock