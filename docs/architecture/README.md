# DataSphere 前端架构文档

## 概述

DataSphere 前端采用微前端架构，基于 wujie-vue3 实现多应用集成。主应用 (portal) 作为容器，动态加载子应用。

## 架构图

```
┌─────────────────────────────────────────────────────────────┐
│                        Portal (主应用)                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │                    AdminLayout                        │  │
│  │  ┌──────────┬─────────────────────────────────────┐  │  │
│  │  │          │                                     │  │  │
│  │  │  AsideMenu│         Main Content               │  │  │
│  │  │          │    ┌─────────────────────────┐     │  │  │
│  │  │          │    │   Micro App Container   │     │  │  │
│  │  │          │    │  ┌───────────────────┐  │     │  │  │
│  │  │          │    │  │  Sub Application  │  │     │  │  │
│  │  │          │    │  │  (wujie iframe)   │  │     │  │  │
│  │  │          │    │  └───────────────────┘  │     │  │  │
│  │  │          │    └─────────────────────────┘     │  │  │
│  │  └──────────┴─────────────────────────────────────┘  │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 子应用列表

| 应用 | 端口 | 说明 |
|------|------|------|
| portal | 1800 | 主应用，路由分发、布局、微前端容器 |
| base | 1801 | 基础管理：用户、角色、资源、字典 |
| database | 1802 | 数据源管理 |
| integration | 1803 | 数据集成 |
| masterdata | 1804 | 主数据管理 |
| normalize | 1805 | 数据标准 |
| quality | 1806 | 数据质量 |
| hie | 1807 | 医疗信息交换 |
| data-service | 1808 | 数据服务 |
| visualization | 1809 | 数据可视化 |
| template | 1810 | 微应用开发模板 |

## 技术选型

### 核心框架
- **Vue 3.3+**: 采用 Composition API
- **TypeScript 5+**: 类型安全
- **Vite 5+**: 快速构建

### 状态管理
- **Pinia**: 官方推荐的状态管理库
- Store 按功能模块划分：
  - `useMainStore`: 应用配置
  - `useUserStore`: 用户信息
  - `useMenuStore`: 菜单数据

### 路由
- **Vue Router 4**
- 动态路由加载
- 路由守卫：权限验证

### 微前端
- **wujie-vue3**
- 预加载支持
- 子应用隔离

### UI 组件
- **Element Plus**: 基础 UI 组件
- **@daas-fe/components**: 业务组件封装
  - AdminLayout: 管理后台布局
  - NavMenu: 导航菜单
  - PageTable: 表格封装
  - PageDialog: 对话框封装

## 数据流

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Component │────▶│    Store    │────▶│     API     │
└─────────────┘     └─────────────┘     └─────────────┘
       │                   │                   │
       │                   │                   │
       ▼                   ▼                   ▼
  Vue Reactivity      Pinia State        HTTP Request
```

## 目录规范

### 子应用目录结构

```
apps/{app-name}/
├── src/
│   ├── main.ts           # 入口文件
│   ├── App.vue           # 根组件
│   ├── api/              # API 定义
│   ├── views/            # 页面组件
│   ├── components/       # 公共组件
│   ├── stores/           # Pinia stores
│   ├── router/           # 路由配置
│   ├── mock/             # Mock 数据
│   └── utils/            # 工具函数
├── public/
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## 权限控制

### 路由权限

```typescript
// 路由元信息
{
  path: '/user',
  meta: {
    permission: 'sys:user:view'  // 所需权限标识
  }
}
```

### 按钮权限

```vue
<template>
  <el-button v-if="hasPermission('sys:user:add')">新增</el-button>
</template>

<script setup lang="ts">
import { hasPermission } from '@daas-fe/core'
</script>
```

## API 规范

### 请求封装

```typescript
import { request } from '@daas-fe/core'

// GET 请求
const data = await request.get('/api/user', { params: { id: 1 } })

// POST 请求
const result = await request.post('/api/user', { name: 'test' })
```

### CRUD API

```typescript
import { CrudApi } from '@daas-fe/core'

const userApi = new CrudApi({ resource: '/api/foundation/rbac/user' })

// 分页查询
const page = await userApi.page({ current: 1, size: 10 })

// 新增
await userApi.add({ name: 'test' })

// 更新
await userApi.update({ id: 1, name: 'test2' })

// 删除
await userApi.delete(1)
```

## 构建部署

### 开发环境

```bash
pnpm dev:portal  # 启动主应用
pnpm dev:base    # 启动子应用
```

### 生产构建

```bash
pnpm build       # 构建所有应用
```

### Docker 部署

```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY . .
RUN npm install -g pnpm
RUN pnpm install
RUN pnpm build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
```