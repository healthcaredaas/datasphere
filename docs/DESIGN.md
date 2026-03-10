# DataSphere 前端功能开发设计文档

## 项目概述

### 技术栈
- **框架**: Vue 3.4+ / TypeScript 5.4+
- **构建工具**: Vite 5+ / pnpm 8+ (monorepo)
- **UI 组件**: Element Plus / Avue
- **微前端**: wujie-vue3
- **状态管理**: Pinia / Vue Router 4

### 项目结构
```
datasphere/
├── packages/shared/api/      # @datasphere/api - API 路径常量
├── packages/shared/utils/    # @datasphere/utils - 工具函数
├── packages/micro-app/       # @datasphere/micro-app - 微应用封装
├── apps/portal/              # 门户应用 (端口 1800)
├── apps/base/                # 基础管理 (端口 1801)
├── apps/database/            # 数据源管理 (端口 1802)
├── apps/integration/         # 数据集成 (端口 1803)
├── apps/masterdata/          # 主数据管理 (端口 1804)
├── apps/normalize/           # 数据标准化 (端口 1805)
├── apps/quality/             # 数据质量 (端口 1806)
├── apps/hie/                 # 医疗信息集成 (端口 1807)
├── apps/data-service/        # 数据服务 (端口 1808)
├── apps/visualization/       # 数据可视化 (端口 1809)
└── apps/template/            # 子应用模板 (端口 1810)
```

---

## 一、Base 基础管理应用 (端口 1801)

### 1.1 用户管理 (views/rbac/user/)

**状态: ✅ 已完成**

**文件结构:**
```
views/rbac/user/
├── index.vue      # 主视图
└── option.ts      # 表单配置
```

**已实现功能:**
- 用户列表分页展示
- 用户搜索 (用户名、姓名)
- 新增用户
- 编辑用户
- 删除用户
- 角色分配
- 权限控制

**API 端点:** `/api/foundation/rbac/user`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| username | String | 用户名 | 必填, 编辑禁用 |
| nickName | String | 姓名 | 必填, 可搜索 |
| gender | String | 性别 | 下拉选择 |
| identificationNo | String | 身份证号 | - |
| phone | String | 电话 | 必填 |
| email | String | 邮箱 | - |
| im | String | IM | - |
| status | String | 状态 | 开关 (0锁定/1有效) |
| roles | Array | 角色 | 多选下拉 |

---

### 1.2 角色管理 (views/rbac/role/)

**状态: ✅ 已完成**

**文件结构:**
```
views/rbac/role/
├── index.vue          # 主视图
├── option.ts          # 表单配置
└── roleResource.vue   # 权限分配组件
```

**已实现功能:**
- 角色列表分页展示
- 角色搜索 (角色编码、角色名称)
- 新增角色
- 编辑角色
- 删除角色
- 角色权限分配 (树形选择)

**API 端点:** `/api/foundation/rbac/role`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| roleCode | String | 角色编码 | 必填, 可搜索 |
| roleName | String | 角色名称 | 必填, 可搜索 |
| description | String | 描述 | 文本域 |

---

### 1.3 资源管理 (views/rbac/resource/)

**状态: ✅ 已完成**

**文件结构:**
```
views/rbac/resource/
├── index.vue      # 主视图
└── option.ts      # 表单配置
```

**已实现功能:**
- 资源树形列表展示
- 资源搜索 (资源名称、资源编码)
- 新增资源
- 编辑资源
- 删除资源
- 所属应用选择
- 父级资源选择

**API 端点:** `/api/foundation/rbac/resource`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| applicationId | String | 所属应用 | 下拉选择 |
| parentId | String | 父级资源 | 树形选择 |
| resourceName | String | 资源名称 | 必填, 可搜索 |
| resourceCode | String | 资源编码 | 必填, 可搜索 |
| resourceType | Number | 资源类型 | 下拉 (0API/1菜单/2页面/3页签/9其他) |
| requestMethod | String | 请求方法 | 下拉 (GET/POST/PUT/DELETE/PATCH) |
| url | String | URL | - |
| icon | String | 图标 | - |
| orderNo | Number | 显示顺序 | 数字输入 |
| hiddenMenu | Boolean | 隐藏菜单 | 开关 |
| viewComponent | String | 前端组件 | 隐藏 |
| viewUrl | String | 前端地址 | 隐藏 |

---

### 1.4 客户端管理 (views/rbac/client/)

**状态: ✅ 已完成**

**文件结构:**
```
views/rbac/client/
├── index.vue      # 主视图
└── option.ts      # 表单配置
```

**已实现功能:**
- 客户端列表分页展示
- 客户端搜索 (客户端ID)
- 新增客户端
- 编辑客户端
- 删除客户端

**API 端点:** `/api/foundation/rbac/client`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| clientId | String | 客户端ID | 必填, 可搜索 |
| clientSecret | String | 客户端密钥 | 必填, 密码类型 |
| resourceIds | String | 资源ID | - |
| authorizedGrantTypes | Array | 授权类型 | 多选框 |
| webServerRedirectUri | String | 回调地址 | - |
| scope | String | 权限范围 | - |
| accessTokenValidity | Number | 访问令牌有效期 | 数字 |
| refreshTokenValidity | Number | 刷新令牌有效期 | 数字 |
| autoApprove | Boolean | 自动授权 | 开关 |
| additionalInformation | String | 附加信息 | 文本域 |

---

### 1.5 字典管理 (views/mgmt/dict/)

**状态: ✅ 已完成**

**文件结构:**
```
views/mgmt/dict/
├── index.vue        # 主视图
├── option.ts        # 表单配置
└── dictItem.vue     # 字典项管理组件
```

**已实现功能:**
- 字典列表分页展示
- 字典搜索 (字典名称、字典编码)
- 新增字典
- 编辑字典
- 删除字典
- 字典项管理 (弹窗子表格)

**API 端点:** `/api/foundation/mgmt/dict`

**字典字段:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 字典名称 | 必填, 可搜索 |
| code | String | 字典编码 | 必填, 可搜索 |

**字典项字段 (dictItem.vue):**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| dictId | String | 字典ID | 隐藏 |
| value | String | 编码 | 必填 |
| label | String | 显示值 | 必填 |
| orderSeq | Number | 显示顺序 | 数字 |

---

### 1.6 应用管理 (views/mgmt/application/)

**状态: ✅ 已完成**

**文件结构:**
```
views/mgmt/application/
├── index.vue      # 主视图
└── option.ts      # 表单配置
```

**已实现功能:**
- 应用列表分页展示
- 应用搜索 (应用名称、应用编码)
- 新增应用
- 编辑应用
- 删除应用
- 父应用选择

**API 端点:** `/api/foundation/mgmt/application`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| parentId | String | 父应用 | 树形选择 |
| appName | String | 应用名称 | 必填, 可搜索 |
| appCode | String | 应用编码 | 必填, 可搜索 |
| appNameEn | String | 应用英文名 | - |
| appAbbr | String | 应用缩写 | - |
| appIcon | String | 应用图标 | - |
| appPath | String | 应用路径 | - |
| isMicroApp | Boolean | 是否微应用 | 开关 |
| appEntry | String | 应用入口 | - |
| apiPrefix | String | 接口前缀 | - |
| appVersion | String | 版本 | - |
| orderNo | Number | 序号 | 数字 |
| status | Boolean | 状态 | 开关 |
| memo | String | 描述 | 文本域 |

---

### 1.7 配置管理 (views/mgmt/property/)

**状态: ✅ 已完成**

**文件结构:**
```
views/mgmt/property/
├── index.vue      # 主视图
└── option.ts      # 表单配置
```

**已实现功能:**
- 配置列表分页展示
- 配置搜索 (配置键)
- 新增配置
- 编辑配置
- 删除配置

**API 端点:** `/api/foundation/mgmt/property`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| propertyKey | String | 配置键 | 必填, 可搜索 |
| propertyValue | String | 配置值 | 必填, 文本域 |
| description | String | 描述 | 文本域 |

---

### 1.8 登录日志 (views/audit/loginLog/)

**状态: ✅ 已完成**

**文件结构:**
```
views/audit/loginLog/
├── index.vue      # 主视图
└── option.ts      # 表单配置
```

**已实现功能:**
- 登录日志列表分页展示
- 登录日志搜索 (用户名)

**API 端点:** `/api/foundation/audit/loginLog`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| username | String | 用户名 | 可搜索 |
| loginIp | String | 登录IP | - |
| loginLocation | String | 登录地点 | - |
| browser | String | 浏览器 | - |
| os | String | 操作系统 | - |
| loginStatus | String | 登录状态 | 下拉 (success/fail) |
| msg | String | 提示信息 | - |
| loginTime | String | 登录时间 | 日期时间 |

---

### 1.9 操作日志 (views/audit/operationLog/)

**状态: ✅ 已完成**

**文件结构:**
```
views/audit/operationLog/
├── index.vue      # 主视图
└── option.ts      # 表单配置
```

**已实现功能:**
- 操作日志列表分页展示
- 操作日志搜索 (操作模块、操作人员)

**API 端点:** `/api/foundation/audit/operationLog`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| module | String | 操作模块 | 可搜索 |
| businessType | String | 业务类型 | 下拉 |
| operatorName | String | 操作人员 | 可搜索 |
| operatorIp | String | 操作IP | - |
| operatorLocation | String | 操作地点 | - |
| status | String | 操作状态 | 下拉 |
| requestMethod | String | 请求方法 | - |
| requestUrl | String | 请求URL | - |
| description | String | 操作描述 | - |
| operationTime | String | 操作时间 | 日期时间 |

---

## 二、Database 数据源管理应用 (端口 1802)

### 2.1 数据源管理 (views/datasource/)

**状态: ✅ 已完成**

**文件结构:**
```
views/datasource/
├── index.vue      # 主视图 - 支持连接测试
└── option.ts      # 表单配置
```

**已实现功能:**
- 数据源列表分页展示
- 数据源搜索 (数据源名称)
- 新增数据源
- 编辑数据源
- 删除数据源
- **数据源连接测试** (支持弹窗测试和行内测试)
- 权限控制

**API 端点:**
- `/api/data/dsInfo` - 数据源信息
- `/api/data/dsInfo/test` - 连接测试

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 数据源名称 | 必填, 可搜索 |
| type | String | 数据源类型 | 下拉选择 (MySQL/PostgreSQL/Oracle/SQL Server/MongoDB/Redis) |
| host | String | 主机地址 | 必填 |
| port | Number | 端口 | 必填 |
| database | String | 数据库名 | 必填 |
| username | String | 用户名 | 必填 |
| password | String | 密码 | 必填, 密码类型 |
| status | String | 状态 | 开关 |

---

### 2.2 数据源分类管理 (views/classify/)

**状态: ✅ 已完成**

**文件结构:**
```
views/classify/
├── index.vue      # 主视图
```

**已实现功能:**
- 分类列表分页展示
- 新增分类
- 编辑分类
- 删除分类

**API 端点:** `/api/data/dsClassify`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 分类名称 | 必填, 可搜索 |
| code | String | 分类编码 | 必填, 可搜索 |
| orderSeq | Number | 排序 | 数字 |

---

### 2.3 数据源类型管理 (views/type/)

**状态: ✅ 已完成**

**文件结构:**
```
views/type/
├── index.vue      # 主视图
```

**已实现功能:**
- 类型列表分页展示
- 新增类型
- 编辑类型
- 删除类型

**API 端点:** `/api/data/dsType`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 类型名称 | 必填, 可搜索 |
| code | String | 类型编码 | 必填, 可搜索 |
| icon | String | 图标 | - |
| driverClass | String | 驱动类 | 隐藏 |
| urlTemplate | String | 连接模板 | 隐藏, 文本域 |
| orderSeq | Number | 排序 | 数字 |

---

## 三、Integration 数据集成应用 (端口 1803)

### 3.1 Pipeline 管理 (views/pipeline/)

**状态: ✅ 已完成**

**文件结构:**
```
views/pipeline/
├── index.vue      # 主视图 - 支持启动/停止
└── option.ts      # 表单配置
```

**已实现功能:**
- Pipeline 列表分页展示
- Pipeline 搜索 (Pipeline名称)
- 新增 Pipeline
- 编辑 Pipeline
- 删除 Pipeline
- **启动/停止 Pipeline**
- 权限控制

**API 端点:**
- `/api/integration/pipeline` - Pipeline
- `/api/integration/pipeline/{id}/start` - 启动
- `/api/integration/pipeline/{id}/stop` - 停止

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | Pipeline名称 | 必填, 可搜索 |
| projectId | String | 所属项目 | 下拉选择 |
| description | String | 描述 | 文本域 |
| status | String | 状态 | 显示 (running/stopped/error) |

---

### 3.2 项目管理 (views/project/)

**状态: ✅ 已完成**

**文件结构:**
```
views/project/
├── index.vue      # 主视图
```

**已实现功能:**
- 项目列表分页展示
- 项目搜索 (项目名称、项目编码)
- 新增项目
- 编辑项目
- 删除项目

**API 端点:** `/api/integration/project`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 项目名称 | 必填, 可搜索 |
| code | String | 项目编码 | 必填, 可搜索 |
| description | String | 描述 | 文本域 |
| status | String | 状态 | 开关 |

---

### 3.3 数据任务管理 (views/job/)

**状态: ✅ 已完成**

**文件结构:**
```
views/job/
├── index.vue      # 主视图 (只读)
```

**已实现功能:**
- 任务列表分页展示
- 任务搜索 (任务名称)
- 状态筛选

**API 端点:** `/api/integration/dataJob`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 任务名称 | 可搜索 |
| pipelineName | String | 所属Pipeline | - |
| status | String | 状态 | 下拉 (success/running/failed) |
| startTime | String | 开始时间 | - |
| endTime | String | 结束时间 | - |
| duration | String | 耗时 | - |

---

### 3.4 任务日志 (views/log/)

**状态: ✅ 已完成**

**文件结构:**
```
views/log/
├── index.vue      # 主视图 (只读)
```

**已实现功能:**
- 日志列表分页展示
- 日志搜索 (任务名称、Pipeline)

**API 端点:** `/api/integration/jobLog`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| jobName | String | 任务名称 | 可搜索 |
| pipelineName | String | Pipeline | 可搜索 |
| status | String | 状态 | 下拉 |
| content | String | 日志内容 | 隐藏, 文本域 |
| errorMsg | String | 错误信息 | 隐藏, 文本域 |
| executeTime | String | 执行时间 | 日期时间 |

---

## 四、Masterdata 主数据管理应用 (端口 1804)

### 4.1 机构管理 (views/organization/)

**状态: ✅ 已完成**

**文件结构:**
```
views/organization/
├── index.vue      # 主视图 - 支持树形结构
└── option.ts      # 表单配置
```

**已实现功能:**
- 机构列表分页展示
- 机构搜索 (机构名称、机构编码)
- 新增机构
- 编辑机构
- 删除机构
- **树形结构展示**
- 权限控制

**API 端点:** `/api/md/organization`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 机构名称 | 必填, 可搜索 |
| code | String | 机构编码 | 必填, 可搜索 |
| parentId | String | 上级机构 | 树形选择 |
| type | String | 机构类型 | 下拉 (hospital/clinic/healthCenter/communityHealth) |
| status | String | 状态 | 开关 |

---

### 4.2 部门管理 (views/department/)

**状态: ✅ 已完成**

**文件结构:**
```
views/department/
├── index.vue      # 主视图 - 支持树形结构
```

**已实现功能:**
- 部门列表分页展示
- 部门搜索 (部门名称、部门编码)
- 新增部门
- 编辑部门
- 删除部门
- 树形结构展示

**API 端点:** `/api/md/department`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 部门名称 | 必填, 可搜索 |
| code | String | 部门编码 | 必填, 可搜索 |
| organizationId | String | 所属机构 | 下拉选择 |
| parentId | String | 上级部门 | 树形选择 |
| status | String | 状态 | 开关 |

---

### 4.3 人员管理 (views/practitioner/)

**状态: ✅ 已完成**

**文件结构:**
```
views/practitioner/
├── index.vue      # 主视图
```

**已实现功能:**
- 人员列表分页展示
- 人员搜索 (姓名、工号)
- 新增人员
- 编辑人员
- 删除人员

**API 端点:** `/api/md/practitioner`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 姓名 | 必填, 可搜索 |
| code | String | 工号 | 必填, 可搜索 |
| departmentId | String | 所属部门 | 下拉选择 |
| gender | String | 性别 | 下拉 |
| position | String | 职位 | - |
| phone | String | 电话 | - |
| email | String | 邮箱 | - |
| status | String | 状态 | 开关 |

---

### 4.4 代码系统管理 (views/codeSystem/)

**状态: ✅ 已完成**

**文件结构:**
```
views/codeSystem/
├── index.vue      # 主视图 - 支持概念管理
```

**已实现功能:**
- 代码系统列表分页展示
- 代码系统搜索 (名称、编码)
- 新增代码系统
- 编辑代码系统
- 删除代码系统
- **代码概念管理** (弹窗子表格)

**API 端点:**
- `/api/md/codeSystem` - 代码系统
- `/api/md/codeSystemConcept` - 代码概念

**代码系统字段:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 名称 | 必填, 可搜索 |
| code | String | 编码 | 必填, 可搜索 |
| version | String | 版本 | - |
| uri | String | URI | - |
| description | String | 描述 | 文本域 |

**代码概念字段:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| code | String | 编码 | 必填 |
| display | String | 显示值 | 必填 |
| definition | String | 定义 | 文本域 |
| orderSeq | Number | 排序 | 数字 |

---

## 五、Normalize 数据标准化应用 (端口 1805)

### 5.1 数据标准管理 (views/standard/)

**状态: ✅ 已完成**

**文件结构:**
```
views/standard/
├── index.vue      # 主视图 - 支持发布/下架
└── option.ts      # 表单配置
```

**已实现功能:**
- 标准列表分页展示
- 标准搜索 (标准名称、标准编码)
- 新增标准
- 编辑标准
- 删除标准
- **发布标准**
- **下架标准**
- 权限控制

**API 端点:**
- `/api/normalize/standard` - 数据标准
- `/api/normalize/standard/{id}/publish` - 发布
- `/api/normalize/standard/{id}/unpublish` - 下架

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 标准名称 | 必填, 可搜索 |
| code | String | 标准编码 | 必填, 可搜索 |
| type | String | 标准类型 | 下拉 (dataElement/valueDomain/dataset/indicator) |
| version | String | 版本 | - |
| status | String | 状态 | 显示 (draft/published/unpublished) |
| description | String | 描述 | 文本域 |

---

## 六、Quality 数据质量应用 (端口 1806)

### 6.1 质量规则管理 (views/rule/)

**状态: ✅ 已完成**

**文件结构:**
```
views/rule/
├── index.vue      # 主视图
└── option.ts      # 表单配置
```

**已实现功能:**
- 规则列表分页展示
- 规则搜索 (规则名称、规则编码)
- 新增规则
- 编辑规则
- 删除规则
- 权限控制

**API 端点:** `/api/quality/rule`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 规则名称 | 必填, 可搜索 |
| code | String | 规则编码 | 必填, 可搜索 |
| type | String | 规则类型 | 下拉 (completeness/accuracy/consistency/timeliness/uniqueness/validity) |
| expression | String | 规则表达式 | 必填, 文本域 |
| status | String | 状态 | 开关 |
| description | String | 描述 | 文本域 |

---

### 6.2 质量任务管理 (views/task/)

**状态: ✅ 已完成**

**文件结构:**
```
views/task/
├── index.vue      # 主视图 - 支持执行
```

**已实现功能:**
- 任务列表分页展示
- 任务搜索 (任务名称)
- 新增任务
- 编辑任务
- 删除任务
- **执行任务**
- 权限控制

**API 端点:**
- `/api/quality/task` - 质量任务
- `/api/quality/task/{id}/execute` - 执行

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | 任务名称 | 必填 |
| ruleIds | Array | 关联规则 | 多选 |
| schedule | String | 调度配置 | - |
| status | String | 状态 | 显示 (pending/running/completed/failed) |
| lastExecuteTime | String | 最后执行时间 | - |

---

### 6.3 质量报告 (views/report/)

**状态: ✅ 已完成**

**文件结构:**
```
views/report/
├── index.vue      # 主视图 (只读)
```

**已实现功能:**
- 报告列表分页展示
- 报告搜索 (任务名称、规则名称)
- 通过率显示

**API 端点:** `/api/quality/report`

**字段定义:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| taskName | String | 任务名称 | 可搜索 |
| ruleName | String | 规则名称 | 可搜索 |
| totalCount | Number | 检查数量 | - |
| passCount | Number | 通过数量 | - |
| failCount | Number | 失败数量 | - |
| passRate | String | 通过率 | 计算 |
| status | String | 状态 | 下拉 |
| executeTime | String | 执行时间 | - |

---

## 七、Data-Service 数据服务应用 (端口 1808)

### 7.1 API 服务管理 (views/api/)

**状态: ✅ 已完成 (含SQL转API、权限管理)**

**文件结构:**
```
views/api/
├── index.vue      # 主视图 - 支持SQL测试、API文档、发布/下架
└── option.ts      # 表单配置 (分组表单)
```

**已实现功能:**
- API列表分页展示
- API搜索 (API名称)
- 新增API
- 编辑API
- 删除API
- **SQL转API服务** ✨
  - SQL类型选择 (SELECT/INSERT/UPDATE/DELETE/存储过程)
  - SQL语句编辑器
  - 参数占位符支持 `#{paramName}`
  - 分页支持
  - 数据权限支持
- **API权限管理** ✨
  - 是否鉴权开关
  - 权限标识配置
  - 授权角色选择
  - IP白名单
  - 限流策略
- **SQL测试功能**
  - 实时SQL执行测试
  - 参数输入
  - 结果展示
  - 执行日志
- **API文档生成**
  - 自动生成API文档
  - 请求示例
  - 参数说明
  - 响应字段
- 发布/下架
- 权限控制

**API 端点:**
- `/api/dataservice/api` - API服务
- `/api/dataservice/api/{id}/publish` - 发布
- `/api/dataservice/api/{id}/unpublish` - 下架
- `/api/dataservice/sql/test` - SQL测试

**字段定义:**

**基本信息分组:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| name | String | API名称 | 必填, 可搜索 |
| path | String | API路径 | 必填 |
| method | String | 请求方法 | 下拉 (GET/POST/PUT/DELETE/PATCH) |
| datasourceId | String | 数据源 | 下拉选择 |
| groupId | String | API分组 | 隐藏 |
| timeout | Number | 超时时间(秒) | 数字, 默认30 |
| cacheTime | Number | 缓存时间(秒) | 数字, 默认0 |
| description | String | 描述 | 文本域 |

**SQL配置分组:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| sqlType | String | SQL类型 | 下拉 (select/insert/update/delete/procedure) |
| sqlScript | String | SQL语句 | 必填, 文本域(10行) |
| pageable | Boolean | 是否分页 | 开关, 默认true |
| dataPermission | Boolean | 数据权限 | 开关, 默认false |

**参数配置分组:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| requestParams | String | 请求参数 | JSON数组 |
| responseFields | String | 响应字段 | JSON数组 |

**权限配置分组:**
| 字段 | 类型 | 说明 | 表单配置 |
|------|------|------|----------|
| authRequired | Boolean | 是否鉴权 | 开关, 默认true |
| permissionCode | String | 权限标识 | 文本 |
| roleIds | Array | 授权角色 | 多选 |
| ipWhitelist | String | IP白名单 | 文本域 |
| rateLimit | Number | 限流策略 | 数字, 0表示不限 |

**SQL参数占位符语法:**
```sql
-- 查询示例
SELECT * FROM sys_user
WHERE name LIKE CONCAT('%', #{name}, '%')
  AND status = #{status}
ORDER BY create_time DESC

-- 插入示例
INSERT INTO sys_log (title, content, create_time)
VALUES (#{title}, #{content}, NOW())

-- 更新示例
UPDATE sys_config
SET config_value = #{configValue}
WHERE config_key = #{configKey}
```

**API文档示例:**
```
API名称: 用户列表查询
请求路径: GET /api/user/list

鉴权要求: 需要鉴权
权限标识: user:list

请求参数:
| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| name | string | 否 | 用户名 |
| status | string | 否 | 状态 |

响应字段:
| 字段名 | 类型 | 说明 |
|--------|------|------|
| id | string | 用户ID |
| name | string | 用户名 |
| phone | string | 电话 |

请求示例:
curl -X GET "http://localhost:1808/api/user/list" \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}"
```

---

## 八、HIE 医疗消息集成引擎应用 (端口 1807)

**状态: ⏸️ 暂缓开发**

**功能定位:**
- 医疗消息集成引擎
- HL7/FHIR 消息处理
- 医疗系统间数据交换

**待后续规划具体功能模块**

---

## 九、开发规范

### 9.1 文件结构规范

每个功能模块应包含：
```
views/{module}/
├── index.vue      # 主视图 (必需)
└── option.ts      # 表单配置 (推荐)
```

### 9.2 代码规范

**option.ts 配置模板:**
```typescript
import { crudOption } from '@/dict'

export default (ctx: { dicData?: any[] }) => ({
  ...crudOption,
  column: [
    {
      label: '字段标签',
      prop: 'fieldName',
      search: true,
      rules: [{ required: true, message: '请输入', trigger: 'blur' }]
    }
  ]
})
```

**index.vue 模板:**
```vue
<template>
  <div class="module-list">
    <avue-crud
      v-model="form"
      :permission="permission"
      :option="option"
      v-model:page="page"
      :data="data"
      :table-loading="loading"
      @row-save="handleSave"
      @row-update="handleUpdate"
      @row-del="handleDelete"
      @refresh-change="loadData"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    />
  </div>
</template>

<script setup lang="ts" name="module-list">
import { computed, ref, reactive, onMounted } from 'vue'
import { hasPermission, useCrudTableHeight, CrudService } from '@daas-fe/core'
import { XxxApi } from '@/api'
import { crudOption } from '@/dict'
import useOption from './option'

const resource = 'module'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const loading = ref(false)
const data = ref<any[]>([])
const form = ref({})
const page = reactive({ current: 1, size: 10, total: 0 })

const tableHeight = useCrudTableHeight(200)

const api = new XxxApi()
const service = new CrudService(api, data)
service.state.loading = loading
service.state.page = page

const option = computed(() => ({
  maxHeight: tableHeight.value,
  ...crudOption,
  ...useOption({})
}))

const loadData = () => service.getList()

const handleSave = (row: any, done: any, loadingFn: any) => {
  service.add(loadData, row, done, loadingFn)
}

const handleUpdate = (row: any, index: any, done: any, loadingFn: any) => {
  service.update(loadData, row, index, done, loadingFn)
}

const handleDelete = (row: any, index: any) => {
  service.del(loadData, row, index)
}

const handleSizeChange = (val: number) => {
  service.sizeChange(loadData, val)
}

const handleCurrentChange = (val: number) => {
  service.currentChange(loadData, val)
}

onMounted(() => {
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.module-list {
  padding: 20px;
}
</style>
```

### 9.3 注意事项

1. **创建时间字段**: 由后台生成，前端不需要配置
2. **dicUrl**: 不要在 option.ts 中直接写 dicUrl，应通过组件动态加载数据后传递
3. **权限控制**: 使用 `hasPermission` 函数
4. **API 路径**: 使用 `@datasphere/api` 中的常量
5. **分组表单**: 对于复杂表单，使用 `group` 配置分组

---

## 十、实施进度

### 已完成模块 ✅

| 应用 | 模块 | 状态 | 完成功能 |
|------|------|------|----------|
| Base | 用户管理 | ✅ | CRUD + 角色分配 |
| Base | 角色管理 | ✅ | CRUD + 权限分配 |
| Base | 资源管理 | ✅ | CRUD + 树形结构 |
| Base | 客户端管理 | ✅ | CRUD |
| Base | 字典管理 | ✅ | CRUD + 字典项管理 |
| Base | 应用管理 | ✅ | CRUD + 树形结构 |
| Base | 配置管理 | ✅ | CRUD |
| Base | 登录日志 | ✅ | 列表查询 |
| Base | 操作日志 | ✅ | 列表查询 |
| Database | 数据源管理 | ✅ | CRUD + 连接测试 |
| Database | 数据源分类 | ✅ | CRUD |
| Database | 数据源类型 | ✅ | CRUD |
| Integration | Pipeline管理 | ✅ | CRUD + 启动/停止 |
| Integration | 项目管理 | ✅ | CRUD |
| Integration | 任务管理 | ✅ | 列表查询 |
| Integration | 任务日志 | ✅ | 列表查询 |
| Masterdata | 机构管理 | ✅ | CRUD + 树形结构 |
| Masterdata | 部门管理 | ✅ | CRUD + 树形结构 |
| Masterdata | 人员管理 | ✅ | CRUD |
| Masterdata | 代码系统 | ✅ | CRUD + 概念管理 |
| Normalize | 数据标准 | ✅ | CRUD + 发布/下架 |
| Quality | 质量规则 | ✅ | CRUD |
| Quality | 质量任务 | ✅ | CRUD + 执行 |
| Quality | 质量报告 | ✅ | 列表查询 |
| Data-Service | API服务 | ✅ | CRUD + SQL转API + 权限管理 |
| Visualization | 数据看板 | ✅ | 统计卡片 + 图表展示 |
| Portal | 登录认证 | ✅ | OAuth2登录 + 用户信息 |

### 暂缓开发 ⏸️

| 应用 | 模块 | 状态 | 说明 |
|------|------|------|------|
| HIE | 医疗消息集成 | ⏸️ | 待后续规划，暂不实现 |

---

## 十一、后续优化建议

### 11.1 功能增强
1. **数据服务模块**:
   - 添加API分组管理
   - 添加API调用统计
   - 添加API版本管理
   - 添加Mock数据支持

2. **数据集成模块**:
   - 添加Pipeline可视化编辑器
   - 添加数据转换规则配置
   - 添加实时数据预览

3. **数据质量模块**:
   - 添加规则可视化配置
   - 添加质量评分看板

### 11.2 性能优化
1. 大数据量表格虚拟滚动
2. 列表数据缓存
3. 组件懒加载

### 11.3 用户体验
1. 表单校验提示优化
2. 操作确认提示优化
3. 错误信息友好展示