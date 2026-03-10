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
  httpMethod: [
    { label: 'GET', value: 'GET' },
    { label: 'POST', value: 'POST' },
    { label: 'PUT', value: 'PUT' },
    { label: 'DELETE', value: 'DELETE' },
    { label: 'PATCH', value: 'PATCH' }
  ],
  apiStatus: [
    { label: '草稿', value: 'draft' },
    { label: '已发布', value: 'published' },
    { label: '已下架', value: 'unpublished' }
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