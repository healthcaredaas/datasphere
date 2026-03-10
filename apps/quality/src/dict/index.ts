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
  ruleType: [
    { label: '完整性', value: 'completeness' },
    { label: '准确性', value: 'accuracy' },
    { label: '一致性', value: 'consistency' },
    { label: '及时性', value: 'timeliness' },
    { label: '唯一性', value: 'uniqueness' },
    { label: '有效性', value: 'validity' }
  ],
  taskStatus: [
    { label: '待执行', value: 'pending' },
    { label: '执行中', value: 'running' },
    { label: '已完成', value: 'completed' },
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