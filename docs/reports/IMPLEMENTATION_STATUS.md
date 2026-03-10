# DataSphere 前端功能改进实现文档

## 文档说明

本文档记录了基于代码审查发现的问题所进行的功能改进实现。

**实现日期**: 2026-03-08

---

## 一、Base 基础管理应用改进 (端口 1801)

### 1.1 字典项管理 (MGMT)

| 二级功能 | 改进前状态 | 改进后状态 | 改进说明 |
|----------|------------|------------|----------|
| 分页功能 | ❌ 使用 list() 无分页 | ✅ 已实现 | 改用 CrudService + page() 实现分页 |
| 搜索功能 | ❌ 无搜索字段 | ✅ 已实现 | 添加编码、显示值搜索字段 |
| 表单验证 | ✅ 已有 rules | ✅ 保持 | 验证规则完整 |

**代码改动文件**:
- `datasphere/apps/base/src/views/mgmt/dict/dictItem.vue`
- `datasphere/apps/base/src/views/mgmt/dict/dictItemOption.ts`

**改动要点**:
1. 引入 `CrudService` 统一管理模式
2. 添加 `page` 响应式对象支持分页
3. 实现 `handleSearch`、`handleSearchReset`、`handleSizeChange`、`handleCurrentChange` 事件处理
4. 在 option 中添加 `search: true` 配置

---

### 1.2 客户端管理 (RBAC)

| 二级功能 | 改进前状态 | 改进后状态 | 改进说明 |
|----------|------------|------------|----------|
| 客户端搜索 | ⚠️ 配置了搜索但无处理函数 | ✅ 已实现 | 添加 @search-change 处理 |
| CrudService模式 | ⚠️ 未使用 CrudService | ✅ 已重构 | 统一使用 CrudService 模式 |

**代码改动文件**:
- `datasphere/apps/base/src/views/rbac/client/index.vue`

**改动要点**:
1. 引入 `CrudService` 替代原有手动 API 调用
2. 添加 `@search-change="handleSearch"` 事件绑定
3. 添加 `@search-reset="handleSearchReset"` 事件绑定
4. 实现 `handleSearch` 和 `handleSearchReset` 方法
5. 移除手动的 `loadData`、`handleSave`、`handleUpdate`、`handleDelete` 实现，改用 `service` 方法

---

### 1.3 资源管理 (RBAC)

| 二级功能 | 改进前状态 | 改进后状态 | 改进说明 |
|----------|------------|------------|----------|
| 资源搜索 | ⚠️ 配置了搜索但无处理函数 | ✅ 已实现 | 添加树形结构搜索处理 |
| 搜索处理 | ❌ 无处理函数 | ✅ 已实现 | 实现递归过滤树形数据 |

**代码改动文件**:
- `datasphere/apps/base/src/views/rbac/resource/index.vue`

**改动要点**:
1. 添加 `originalData` 用于存储原始树形数据
2. 实现 `handleSearch` 方法，支持树形结构递归过滤
3. 实现 `handleSearchReset` 方法，恢复原始数据
4. 搜索支持按所属应用、资源名称、资源编码过滤

---

## 二、Database 数据源管理应用改进 (端口 1802)

### 2.1 数据源管理

| 二级功能 | 改进前状态 | 改进后状态 | 改进说明 |
|----------|------------|------------|----------|
| 数据源分类选择 | ⚠️ 配置了但未传递数据 | ✅ 已实现 | 加载分类列表并传递 |
| 数据源类型选择 | ⚠️ 配置了但未传递数据 | ✅ 已实现 | 加载类型列表并传递 |

**代码改动文件**:
- `datasphere/apps/database/src/views/datasource/index.vue`

**改动要点**:
1. 引入 `DsClassifyApi` 和 `DsTypeApi`
2. 添加 `dicClassify` 和 `dicType` 响应式数据
3. 实现 `loadClassifyList()` 方法加载分类数据
4. 实现 `loadTypeList()` 方法加载数据源类型数据
5. 在 `onMounted` 中并行加载下拉数据
6. 将数据传递给 `useOption({ dicClassify, dicType })`

---

## 三、Integration 数据集成应用改进 (端口 1803)

### 3.1 任务日志

| 二级功能 | 改进前状态 | 改进后状态 | 改进说明 |
|----------|------------|------------|----------|
| 日志导出 | ❌ 未实现 | ✅ 已实现 | 添加导出按钮，支持 CSV 格式导出 |
| 日志详情 | ❌ 未实现 | ✅ 已实现 | 添加详情弹窗展示完整日志信息 |

**代码改动文件**:
- `datasphere/apps/integration/src/views/log/index.vue`

**改动要点**:
1. 添加 `menu-left` 插槽，放置导出按钮
2. 实现 `handleExport` 方法，支持 CSV 格式导出
3. 添加详情弹窗组件 `el-dialog`
4. 实现 `showDetail` 方法，展示日志详情
5. 详情弹窗包含：任务名称、Pipeline、状态、执行时间、日志内容、错误信息
6. 错误信息使用红色高亮显示

---

## 四、Visualization 数据可视化应用改进 (端口 1809)

### 4.1 看板管理

| 二级功能 | 状态 | 说明 |
|----------|------|------|
| 看板树形列表 | ✅ 已实现 | 树形结构展示文件夹和看板 |
| 新增文件夹 | ✅ 已实现 | 支持多级文件夹 |
| 新增看板 | ✅ 已实现 | 支持选择 DataEase 看板或自定义URL |
| 编辑看板 | ✅ 已实现 | - |
| 删除看板 | ✅ 已实现 | 确认删除 |
| 看板搜索 | ✅ 已实现 | 按名称搜索 |
| 看板预览 | ✅ 已实现 | 新窗口打开预览 |
| PC端/移动端布局 | ✅ 已实现 | switch 开关配置 |
| DataEase集成 | ✅ 已实现 | 选择器选择 DataEase 看板 |
| 权限控制 | ✅ 已实现 | view/create/update/delete |

**字段设计**:

| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | string | 主键 |
| parentId | string | 父级ID |
| name | string | 名称 |
| nodeType | string | 类型：folder/panel |
| url | string | 自定义URL |
| dataeasePanelId | string | DataEase看板ID |
| pcLayout | boolean | PC端显示 |
| mobileLayout | boolean | 移动端显示 |
| orderNo | number | 排序号 |
| remark | string | 备注 |

**代码文件**:
- `datasphere/apps/visualization/src/views/dashboard/index.vue`
- `datasphere/apps/visualization/src/views/dashboard/option.ts`
- `datasphere/apps/visualization/src/views/dashboard/dashboard-panel.vue`

---

### 4.2 看板权限管理

| 二级功能 | 状态 | 说明 |
|----------|------|------|
| 角色列表 | ✅ 已实现 | 左侧角色选择列表 |
| 用户列表 | ✅ 已实现 | 左侧用户选择列表（分页+搜索） |
| 看板权限树 | ✅ 已实现 | 右侧树形复选框 |
| 角色授权 | ✅ 已实现 | 选择角色后勾选看板权限 |
| 用户授权 | ✅ 已实现 | 选择用户后勾选看板权限 |
| 批量保存 | ✅ 已实现 | 一次性保存所有权限 |
| 权限控制 | ✅ 已实现 | view/update 权限 |

**代码文件**:
- `datasphere/apps/visualization/src/views/permission/index.vue`

---

### 4.3 API 接口

**DashboardApi**:
| 方法 | 路径 | 说明 |
|------|------|------|
| tree | GET /api/visualization/dashboard/tree | 获取看板树（管理用） |
| userTree | GET /api/visualization/dashboard/user-tree | 获取用户有权限的看板树 |
| saveDashboard | POST /api/visualization/dashboard/save | 保存看板 |

**DashboardPermissionApi**:
| 方法 | 路径 | 说明 |
|------|------|------|
| getUserPermission | GET /api/visualization/dashboard-permission/user/:id | 获取用户权限 |
| getRolePermission | GET /api/visualization/dashboard-permission/role/:id | 获取角色权限 |
| batchSave | POST /api/visualization/dashboard-permission/batch-save | 批量保存权限 |

**DataEaseApi**:
| 方法 | 路径 | 说明 |
|------|------|------|
| listPanel | GET /api/visualization/dataease/panel | 获取 DataEase 看板列表 |

**代码文件**:
- `datasphere/apps/visualization/src/api/index.ts`

---

## 五、功能改进统计汇总

### 按模块统计

| 应用 | 模块 | 改进项数 | 改进类型 |
|------|------|----------|----------|
| Base | 字典项管理 | 2 | 新增功能 |
| Base | 客户端管理 | 2 | 功能修复 + 代码重构 |
| Base | 资源管理 | 2 | 功能修复 |
| Database | 数据源管理 | 2 | 功能完善 |
| Integration | 任务日志 | 2 | 新增功能 |
| Visualization | 看板管理 | 10 | 新增功能 |
| Visualization | 看板权限管理 | 7 | 新增功能 |
| **合计** | **7个模块** | **27项** | - |

### 按优先级统计

| 优先级 | 改进项数 | 完成状态 |
|--------|----------|----------|
| 高优先级 | 4 | ✅ 100% |
| 中优先级 | 2 | ✅ 100% |
| Visualization模块 | 17 | ✅ 100% |
| 低优先级 | 0 | 暂未实施 |

---

## 五、代码模式统一

### CrudService 模式应用

本次改进统一了以下模块的代码模式：

| 模块 | 改进前 | 改进后 |
|------|--------|--------|
| 字典项管理 | 手动 API 调用 | CrudService |
| 客户端管理 | 手动 API 调用 | CrudService |

**CrudService 标准用法**:
```typescript
const service = new CrudService(api, data)
service.state.loading = loading
service.state.page = page

// 获取列表
const loadData = () => service.getList()

// 搜索
const handleSearch = (params: any, done: any) => {
  service.searchChange(loadData, params, done)
}

// 搜索重置
const handleSearchReset = () => {
  service.refreshChange(loadData)
}

// 分页
const handleSizeChange = (val: number) => {
  service.sizeChange(loadData, val)
}

const handleCurrentChange = (val: number) => {
  service.currentChange(loadData, val)
}
```

---

## 六、待改进项清单 (未实施)

### 低优先级

| 应用 | 模块 | 问题 | 改进建议 |
|------|------|------|----------|
| 所有 | 所有 | 无批量删除 | 添加批量操作功能 |
| 所有 | 所有 | 无数据导入 | 添加导入功能 |
| 所有 | 所有 | 无数据导出 | 添加导出功能 |

---

## 七、文件改动清单

| 文件路径 | 改动类型 |
|----------|----------|
| `datasphere/apps/base/src/views/mgmt/dict/dictItem.vue` | 修改 |
| `datasphere/apps/base/src/views/mgmt/dict/dictItemOption.ts` | 修改 |
| `datasphere/apps/base/src/views/rbac/client/index.vue` | 修改 |
| `datasphere/apps/base/src/views/rbac/resource/index.vue` | 修改 |
| `datasphere/apps/database/src/views/datasource/index.vue` | 修改 |
| `datasphere/apps/integration/src/views/log/index.vue` | 修改 |
| `datasphere/apps/visualization/src/api/index.ts` | 新增 |
| `datasphere/apps/visualization/src/dict/index.ts` | 修改 |
| `datasphere/apps/visualization/src/views/dashboard/index.vue` | 新增 |
| `datasphere/apps/visualization/src/views/dashboard/option.ts` | 新增 |
| `datasphere/apps/visualization/src/views/dashboard/dashboard-panel.vue` | 新增 |
| `datasphere/apps/visualization/src/views/permission/index.vue` | 新增 |

---

## 八、验证建议

### 字典项管理验证
1. 打开字典管理页面，点击"字典项"按钮
2. 验证分页功能正常
3. 验证编码和显示值搜索功能正常

### 客户端管理验证
1. 打开客户端管理页面
2. 验证客户端ID搜索功能正常
3. 验证搜索重置功能正常

### 资源管理验证
1. 打开资源管理页面
2. 验证按应用、资源名称、资源编码搜索功能正常
3. 验证树形结构在搜索后正确显示匹配节点

### 数据源管理验证
1. 打开数据源管理页面
2. 点击新增数据源
3. 验证数据源分类和类型下拉框有数据

### 任务日志验证
1. 打开任务日志页面
2. 点击"导出日志"按钮，验证 CSV 文件下载正常
3. 点击"详情"按钮，验证日志详情弹窗显示正常

### 看板管理验证
1. 打开看板管理页面
2. 点击"新增"添加文件夹
3. 在文件夹下"添加看板"，选择 DataEase 看板或输入自定义URL
4. 点击"预览"按钮验证看板在新窗口打开
5. 验证 PC端/移动端 开关功能正常

### 看板权限验证
1. 打开看板权限管理页面
2. 选择"角色"Tab，点击某个角色
3. 验证右侧显示该角色已有权限的看板（勾选状态）
4. 修改勾选状态，点击"保存"
5. 切换到"用户"Tab，搜索并选择用户
6. 验证用户权限显示和保存功能正常