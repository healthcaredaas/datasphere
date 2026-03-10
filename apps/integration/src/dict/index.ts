import { CrudService } from '@daas-fe/core'

// Re-export CrudService for convenience
export { CrudService }

/**
 * 通用字典数据
 */
export const commonDict = {
  status: [
    { label: '启用', value: '1' },
    { label: '禁用', value: '0' }
  ],
  pipelineStatus: [
    { label: '运行中', value: 'running' },
    { label: '已停止', value: 'stopped' },
    { label: '错误', value: 'error' }
  ],
  jobStatus: [
    { label: '成功', value: 'success' },
    { label: '运行中', value: 'running' },
    { label: '失败', value: 'failed' }
  ]
}

/**
 * CRUD 基础配置
 */
export const crudOption = {
  border: true,
  stripe: true,
  menuWidth: 200,
  dialogWidth: '60%',
  labelWidth: 100,
  viewBtn: true,
  addBtn: true,
  editBtn: true,
  delBtn: true
}