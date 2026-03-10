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
  gender: [
    { label: '男', value: '1' },
    { label: '女', value: '2' }
  ],
  orgType: [
    { label: '医院', value: 'hospital' },
    { label: '诊所', value: 'clinic' },
    { label: '卫生院', value: 'healthCenter' },
    { label: '社区卫生服务中心', value: 'communityHealth' }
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