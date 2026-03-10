# DataSphere Frontend

DataSphere 数据管理平台前端项目，基于 Vue 3 + TypeScript + Vite 构建，采用微前端架构。

## 项目结构

```
new/                              # 根目录 (pnpm monorepo)
├── daas-fe/                      # 前端库
│   └── packages/core/           # @daas-fe/core - 核心 API、Store、Router、UI 组件
│
├── datasphere/                   # 主项目
│   ├── packages/                # 共享包
│   │   ├── shared/api/          # @datasphere/api - API 路径常量
│   │   ├── shared/utils/        # @datasphere/utils - 工具函数
│   │   └── micro-app/           # @datasphere/micro-app - 微应用工具
│   │
│   └── apps/                    # 子应用
│       ├── portal/              # 主应用 (端口: 1800)
│       ├── base/                # 基础管理 (端口: 1801)
│       ├── database/            # 数据源管理 (端口: 1802)
│       ├── integration/         # 数据集成 (端口: 1803)
│       ├── masterdata/          # 主数据管理 (端口: 1804)
│       ├── normalize/           # 数据标准 (端口: 1805)
│       ├── quality/             # 数据质量 (端口: 1806)
│       ├── hie/                 # 医疗信息交换 (端口: 1807)
│       ├── data-service/        # 数据服务 (端口: 1808)
│       ├── visualization/       # 数据可视化 (端口: 1809)
│       ├── template/            # 微应用模板 (端口: 1810)
│       └── agent/               # AI Agent助手 (端口: 1811)
│
├── pnpm-workspace.yaml          # Workspace 配置
└── package.json                 # 根 package.json
```

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Vue 3.4+ |
| 构建工具 | Vite 5+ |
| 包管理 | pnpm 8+ (monorepo) |
| 状态管理 | Pinia |
| 路由 | Vue Router 4 |
| UI 组件库 | Element Plus |
| 表格组件 | Avue |
| 微前端 | wujie-vue3 |
| HTTP 客户端 | Axios |

## 快速开始

### 环境要求

- Node.js >= 18.0.0
- pnpm >= 8.0.0

### 安装依赖

```bash
cd ~/dev/source_code/chirspan/daas/new
pnpm install
```

### 构建 @daas-fe/core

```bash
cd daas-fe
pnpm build
```

### 启动开发服务器

```bash
# 启动主应用
pnpm dev:portal

# 启动子应用 (另一个终端)
pnpm dev:base
```

## 端口分配

| 应用 | 端口 | 说明 |
|------|------|------|
| portal | 1800 | 主应用，微前端容器 |
| base | 1801 | 用户、角色、资源管理 |
| database | 1802 | 数据源管理 |
| integration | 1803 | 数据集成 |
| masterdata | 1804 | 主数据管理 |
| normalize | 1805 | 数据标准 |
| quality | 1806 | 数据质量 |
| hie | 1807 | 医疗信息交换 |
| data-service | 1808 | 数据服务 |
| visualization | 1809 | 数据可视化 |
| template | 1810 | 开发模板 |
| agent | 1811 | AI Agent智能助手 |

## @daas-fe/core 模块

合并后的 `@daas-fe/core` 包含：

| 模块 | 说明 |
|------|------|
| api | CrudApi, BaseApi, request 等 |
| stores | Pinia stores (user, menu, main) |
| router | Vue Router 配置和助手 |
| crud | CrudService, useCrud, useCrudTableHeight |
| utils | 工具函数 (hasPermission, formatDate 等) |
| config | 应用配置 |
| components | UI 组件 (AdminLayout, NavMenu 等) |

### CrudService 使用示例

```typescript
import { CrudApi, CrudService, hasPermission, useCrudTableHeight } from '@daas-fe/core'

const userApi = new CrudApi({ resource: '/api/foundation/rbac/user' })
const data = ref([])
const service = new CrudService(userApi, data)
const state = service.state // { loading, page: { current, size, total } }

// 加载数据
service.getList()

// CRUD 操作
service.add(callback, row, done, loading)
service.update(callback, row, index, done, loading)
service.del(callback, row, index)
```

## 迁移说明

本项目从 `@healthcaredaas/*` 私有包迁移至 `@daas-fe/core`：

```typescript
// 旧
import { CrudApi, hasPermission } from '@healthcaredaas/app'
import { AdminLayout } from '@healthcaredaas/ui'

// 新 - 全部从 @daas-fe/core 导入
import { CrudApi, hasPermission, AdminLayout, CrudService } from '@daas-fe/core'
import '@daas-fe/core/style.css'
```

## 子应用入口文件示例

```typescript
// apps/base/src/main.ts
import { createApp } from 'vue'
import { setupMicroApp, getPagesLoader } from '@datasphere/micro-app'
import { install } from '@daas-fe/core'
import Avue from '@smallwei/avue'
import '@daas-fe/core/style.css'
import 'element-plus/dist/index.css'
import '@smallwei/avue/lib/index.css'
import App from './App.vue'

const app = createApp(App)
setupMicroApp({ app, appCode: 'datasphere-base', pages: getPagesLoader() })
  .then(() => {
    app.use(Avue).use(install).mount('#app')
  })
```

## License

GNU General Public License v3.0 (GPL-3.0)