# 迁移指南

本文档记录从旧版 datasphere 迁移到新版的详细步骤和注意事项。

## 依赖变更

### 包名映射

| 旧包名 | 新包名 |
|--------|--------|
| `@healthcaredaas/ui` | `@daas-fe/core` + `@daas-fe/components` |
| `@healthcaredaas/app` | `@daas-fe/core` |

### API 映射

| 旧 API | 新 API | 说明 |
|--------|--------|------|
| `CrudApi` | `CrudApi` | 位置变更，用法相同 |
| `CrudService` | `useCrud` | 改为 Composition API |
| `crudTable.useCrudTableHeight` | `useCrudTableHeight` | 函数名变更 |
| `hasPermission` | `hasPermission` | 相同 |
| `request` | `request` | 相同 |
| `getBaseURL` | `getConfig().baseURL` | 配置获取方式变更 |
| `dateUtil` | `formatDate`, `parseDate` | 拆分为独立函数 |
| `objectUtil` | `deepClone`, `deepMerge` | 拆分为独立函数 |
| `validator` | `required`, `email` 等 | 拆分为独立函数 |
| `AdminLayout` | `AdminLayout` | 从 components 包导入 |
| `NavMenu` | `NavMenu` | 从 components 包导入 |
| `useMainStore` | `useMainStore` | 相同 |
| `useAppConfig` | `useAppConfig` | 相同 |

## 代码迁移示例

### 1. 入口文件迁移

**旧代码** (main.ts):
```typescript
import { createApp } from 'vue'
import DassUI, { useAppConfig, store, bootstrap } from '@healthcaredaas/ui'
import '@healthcaredaas/ui/dist/style.css'
import { appCode } from '../package.json'
import { getPages } from './pages'
import PortalLayout from '@/components/layout/portalLayout.vue'
import Portal from '@/Portal.vue'

const app = createApp(Portal)
useAppConfig(appCode, { layout: PortalLayout })
app.use(store)
const props = {
  appCode: appCode,
  pages: getPages()
}
bootstrap(props).then(() => {
  app.use(DassUI, props)
  app.mount('#app')
})
```

**新代码** (main.ts):
```typescript
import { createApp } from 'vue'
import { bootstrap, useAppConfig } from '@daas-fe/core'
import { install, AdminLayout } from '@daas-fe/components'
import '@daas-fe/core/style.css'
import '@daas-fe/components/style.css'
import { appCode } from '../package.json'
import { getPages } from './pages'
import Portal from '@/Portal.vue'

const app = createApp(Portal)
useAppConfig(appCode, { layout: AdminLayout })

bootstrap({
  app,
  appCode,
  pages: getPages()
}).then(() => {
  app.use(install)
  app.mount('#app')
})
```

### 2. CRUD 页面迁移

**旧代码**:
```vue
<script setup lang="ts">
import { CrudApi, CrudService, crudTable, hasPermission } from '@healthcaredaas/app'
import { apiPath } from '@/api/apiPath'

const Api = new CrudApi(apiPath.user)
const data = reactive({
  option: { /* Avue 配置 */ }
})
const service = new CrudService(Api, data)
const { tableHeight } = crudTable.useCrudTableHeight()
</script>
```

**新代码**:
```vue
<script setup lang="ts">
import { CrudApi, useCrud, useCrudTableHeight, hasPermission } from '@daas-fe/core'

const userApi = new CrudApi({ resource: '/api/foundation/rbac/user' })
const { loading, tableData, page, loadData, handleAdd, handleUpdate, handleDelete } = useCrud({
  api: userApi,
  option: { /* Avue 配置 */ }
})
const tableHeight = useCrudTableHeight()
</script>
```

### 3. 布局组件迁移

**旧代码**:
```vue
<script setup lang="ts">
import { AdminLayout } from '@healthcaredaas/ui'
</script>

<template>
  <AdminLayout>
    <router-view />
  </AdminLayout>
</template>
```

**新代码**:
```vue
<script setup lang="ts">
import { AdminLayout } from '@daas-fe/components'
</script>

<template>
  <AdminLayout>
    <router-view />
  </AdminLayout>
</template>
```

### 4. 工具函数迁移

**旧代码**:
```typescript
import { dateUtil, objectUtil, validator } from '@healthcaredaas/ui'

const formatted = dateUtil.format(new Date(), 'YYYY-MM-DD')
const cloned = objectUtil.deepClone(obj)
const rule = validator.required('请输入名称')
```

**新代码**:
```typescript
import { formatDate, deepClone, required } from '@daas-fe/core'

const formatted = formatDate(new Date(), 'YYYY-MM-DD')
const cloned = deepClone(obj)
const rule = required('请输入名称')
```

## 多租户信息移除

### 需要删除的代码

1. **Mock 文件中的租户信息**:
```typescript
// 删除
const tenant = {
  'id': '1645635509992165376',
  'tenantCode': 'default',
  'tenantName': '平台',
  ...
}

Mock.mock(/mgmt\/tenantConfig\/default/, () => {
  return mockUtil.result(tenant)
})
```

2. **请求头中的租户标识**:
```typescript
// 删除
headers['X-Tenant-Id'] = tenantId
```

3. **API 路径中的租户参数**:
```typescript
// 删除
/\/mgmt\/tenantConfig\//.test(url)
```

## 注意事项

1. **样式导入**: 需要分别导入 core 和 components 的样式
2. **类型定义**: TypeScript 类型定义位置可能有变化
3. **Mock 数据**: 移除多租户相关 Mock
4. **环境变量**: 检查 .env 文件中的租户相关配置