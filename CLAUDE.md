# datasphere - 前端应用

## 项目概述

datasphere 是 DataSphere 项目的前端应用，采用微前端架构，基于 wujie-vue3 实现。

## 技术栈

- Vue 3.4+
- TypeScript 5.4+
- Vite 5+
- pnpm 8+ (monorepo)
- Element Plus
- Avue
- wujie-vue3
- Pinia
- Vue Router 4

## 项目结构

```
datasphere/
├── packages/               # 共享包
│   ├── shared/api/         # @datasphere/api
│   ├── shared/utils/       # @datasphere/utils
│   └── micro-app/          # @datasphere/micro-app
│
└── apps/                   # 子应用
    ├── portal/             # 端口 1800 (主应用)
    ├── base/               # 端口 1801
    ├── database/           # 端口 1802
    ├── integration/        # 端口 1803
    ├── masterdata/         # 端口 1804
    ├── normalize/          # 端口 1805
    ├── quality/            # 端口 1806
    ├── hie/                # 端口 1807
    ├── data-service/       # 端口 1808
    ├── visualization/      # 端口 1809
    └── template/           # 端口 1810
```

## 应用列表

| 应用 | 端口 | 说明 |
|------|------|------|
| portal | 1800 | 主应用，路由菜单管理 |
| base | 1801 | 基础管理（用户、角色、权限） |
| database | 1802 | 数据库管理 |
| integration | 1803 | 数据集成 |
| masterdata | 1804 | 主数据管理 |
| normalize | 1805 | 数据标准 |
| quality | 1806 | 数据质量 |
| hie | 1807 | HIE 服务 |
| data-service | 1808 | 数据服务 |
| visualization | 1809 | 数据可视化 |
| template | 1810 | 模板应用 |

## 开发指南

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
pnpm install
```

### 启动开发服务器

```bash
# 启动所有应用
pnpm dev

# 启动主应用
pnpm dev:portal

# 启动 base 子应用
pnpm dev:base

# 启动 quality 子应用
pnpm dev:quality
```

### 构建应用

```bash
# 构建所有应用
pnpm build

# 只构建共享包
pnpm build:packages
```

## 子应用开发

### 创建新子应用

1. 复制 template 目录
2. 修改 package.json 中的 name 和端口
3. 修改 vite.config.ts 中的端口和 base
4. 在主应用中注册路由

### 子应用入口配置

```typescript
// src/main.ts
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { setupMicroApp } from '@datasphere/micro-app'
import '@daas-fe/core/style.css'

const app = createApp(App)
app.use(router)
setupMicroApp(app, { name: 'quality' })
app.mount('#app')
```

### 路由配置

```typescript
// src/router/index.ts
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory('/quality/'),
  routes: [
    {
      path: '/',
      component: () => import('@/layouts/MainLayout.vue'),
      children: [
        {
          path: 'rules',
          name: 'QualityRules',
          component: () => import('@/views/rules/index.vue')
        }
      ]
    }
  ]
})

export default router
```

## 组件使用

### 使用 @daas-fe/core

```typescript
import { CrudApi, CrudService, hasPermission } from '@daas-fe/core'

// API 调用
const userApi = new CrudApi({ resource: '/api/v1/users' })

// 权限检查
const canCreate = hasPermission('user:create')
```

### CRUD 页面开发

```vue
<template>
  <avue-crud
    v-model="form"
    :permission="permission"
    :option="option"
    :data="data"
    @row-save="handleAdd"
    @row-update="handleUpdate"
    @row-del="handleDelete"
  />
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { CrudApi, CrudService, hasPermission } from '@daas-fe/core'

const resource = 'user'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const userApi = new CrudApi({ resource: '/api/v1/users' })
const data = ref([])
const service = new CrudService(userApi, data)

onMounted(() => {
  service.getList()
})
</script>
```

## 微前端配置

### 主应用配置

```typescript
// portal/src/main.ts
import { setupPortal } from '@datasphere/micro-app'

setupPortal(app, {
  apps: [
    {
      name: 'base',
      entry: 'http://localhost:1801',
      url: '/base'
    },
    {
      name: 'quality',
      entry: 'http://localhost:1806',
      url: '/quality'
    }
  ]
})
```

### 子应用通信

```typescript
import { bus } from '@datasphere/micro-app'

// 发送事件
bus.$emit('user-change', user)

// 监听事件
bus.$on('user-change', (user) => {
  console.log('用户变更:', user)
})
```

## 构建部署

### 构建

```bash
# 构建所有
pnpm build

# 构建单个应用
cd apps/quality && pnpm build
```

### Nginx 配置

```nginx
server {
    listen 80;

    location / {
        root /var/www/portal;
        try_files $uri $uri/ /index.html;
    }

    location /quality/ {
        alias /var/www/quality/;
        try_files $uri $uri/ /quality/index.html;
    }
}
```

## 代码规范

- 使用 Vue 3 组合式 API
- 组件命名使用 PascalCase
- 使用 TypeScript 类型定义
- 样式使用 scoped

## 注意事项

1. 修改共享包后需要先 build
2. 子应用路由前缀要和应用路径一致
3. 开发时需要启动主应用和对应子应用