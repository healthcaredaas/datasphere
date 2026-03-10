/**
 * DataSphere API 路径常量
 * 统一管理所有 API 端点
 */

// API 前缀
export const API_PREFIX = {
  FOUNDATION: '/api/foundation',
  DATA: '/api/data',
  MD: '/api/md',
  INTEGRATION: '/api/integration',
  QUALITY: '/api/quality',
  HIE: '/api/hie',
  AGENT: '/api/agent'
}

// 基础管理接口
export const RBAC_API = {
  USER: `${API_PREFIX.FOUNDATION}/rbac/user`,
  ROLE: `${API_PREFIX.FOUNDATION}/rbac/role`,
  RESOURCE: `${API_PREFIX.FOUNDATION}/rbac/resource`,
  CLIENT: `${API_PREFIX.FOUNDATION}/client`
}

export const MGMT_API = {
  APPLICATION: `${API_PREFIX.FOUNDATION}/mgmt/application`,
  PROPERTY: `${API_PREFIX.FOUNDATION}/mgmt/property`,
  DICT: `${API_PREFIX.FOUNDATION}/mgmt/dict`,
  DICT_ITEM: `${API_PREFIX.FOUNDATION}/mgmt/dictItem`
}

export const AUDIT_API = {
  LOGIN_LOG: `${API_PREFIX.FOUNDATION}/audit/loginLog`,
  OPERATION_LOG: `${API_PREFIX.FOUNDATION}/audit/operationLog`
}

// 数据源接口
export const DATA_SOURCE_API = {
  CLASSIFY: `${API_PREFIX.DATA}/dsClassify`,
  TYPE: `${API_PREFIX.DATA}/dsType`,
  INFO: `${API_PREFIX.DATA}/dsInfo`
}

// 主数据接口
export const MASTER_DATA_API = {
  ORGANIZATION: `${API_PREFIX.MD}/organization`,
  DEPARTMENT: `${API_PREFIX.MD}/department`,
  PRACTITIONER: `${API_PREFIX.MD}/practitioner`,
  AFFILIATION: `${API_PREFIX.MD}/affiliation`,
  CODE_SYSTEM: `${API_PREFIX.MD}/codeSystem`,
  CODE_SYSTEM_CONCEPT: `${API_PREFIX.MD}/codeSystemConcept`
}

// 数据集成接口
export const INTEGRATION_API = {
  PROJECT: `${API_PREFIX.INTEGRATION}/project`,
  CONNECTOR_TYPE: `${API_PREFIX.INTEGRATION}/connectorType`,
  CONNECTOR_OPTION: `${API_PREFIX.INTEGRATION}/connectorOption`,
  PIPELINE: `${API_PREFIX.INTEGRATION}/pipeline`,
  PIPELINE_CONNECTOR: `${API_PREFIX.INTEGRATION}/pipelineConnector`,
  PIPELINE_TRANSFORM: `${API_PREFIX.INTEGRATION}/pipelineTransform`,
  DATA_JOB: `${API_PREFIX.INTEGRATION}/dataJob`,
  JOB_LOG: `${API_PREFIX.INTEGRATION}/jobLog`,
  MANUFACTURER: `${API_PREFIX.INTEGRATION}/manufacturer`,
  APPLICATION: `${API_PREFIX.INTEGRATION}/application`
}

// 数据质量接口
export const QUALITY_API = {
  RULE: `${API_PREFIX.QUALITY}/rule`,
  TASK: `${API_PREFIX.QUALITY}/task`,
  REPORT: `${API_PREFIX.QUALITY}/report`
}

// 医疗信息交换接口
export const HIE_API = {
  PATIENT: `${API_PREFIX.HIE}/patient`,
  ENCOUNTER: `${API_PREFIX.HIE}/encounter`,
  OBSERVATION: `${API_PREFIX.HIE}/observation`,
  DOCUMENT: `${API_PREFIX.HIE}/document`
}

// AI Agent接口
export const AGENT_API = {
  SESSION: `/api/v1/agent/sessions`,
  MODEL: `/api/v1/agent/models`,
  KNOWLEDGE: `/api/v1/agent/knowledge`,
  TOOL: `/api/v1/agent/tools`,
  API_KEY: `/api/v1/agent/api-keys`,
  USAGE: `/api/v1/agent/usage`,
  AUDIT_LOG: `/api/v1/agent/audit-logs`,
  OPEN: `/api/v1/agent/open`
}

// 认证接口
export const AUTH_API = {
  TOKEN: '/oauth2/token',
  PROFILE: '/account/profile',
  MENU: '/account/menu',
  LOGOUT: '/oauth2/logout'
}

// 默认导出所有 API 路径
export default {
  API_PREFIX,
  RBAC_API,
  MGMT_API,
  AUDIT_API,
  DATA_SOURCE_API,
  MASTER_DATA_API,
  INTEGRATION_API,
  QUALITY_API,
  HIE_API,
  AGENT_API,
  AUTH_API
}