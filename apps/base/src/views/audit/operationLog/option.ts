import { crudOption } from '@/dict'

// 操作状态字典
export const operationStatusDic = [
  { label: '成功', value: 'success' },
  { label: '失败', value: 'fail' }
]

// 业务类型字典
export const businessTypeDic = [
  { label: '新增', value: 'insert' },
  { label: '修改', value: 'update' },
  { label: '删除', value: 'delete' },
  { label: '查询', value: 'select' },
  { label: '导出', value: 'export' },
  { label: '导入', value: 'import' }
]

export default () => ({
  ...crudOption,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  column: [
    {
      label: '操作模块',
      prop: 'module',
      search: true,
      width: 120
    },
    {
      label: '业务类型',
      prop: 'businessType',
      type: 'select',
      dicData: businessTypeDic,
      width: 100
    },
    {
      label: '操作人员',
      prop: 'operatorName',
      search: true,
      width: 120
    },
    {
      label: '操作IP',
      prop: 'operatorIp',
      width: 140
    },
    {
      label: '操作地点',
      prop: 'operatorLocation',
      width: 150
    },
    {
      label: '操作状态',
      prop: 'status',
      type: 'select',
      dicData: operationStatusDic,
      width: 100
    },
    {
      label: '请求方法',
      prop: 'requestMethod',
      width: 100
    },
    {
      label: '请求URL',
      prop: 'requestUrl',
      width: 200,
      showOverflowTooltip: true
    },
    {
      label: '操作描述',
      prop: 'description',
      width: 150
    },
    {
      label: '操作时间',
      prop: 'operationTime',
      type: 'datetime',
      width: 160
    }
  ]
})