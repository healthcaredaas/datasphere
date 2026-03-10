import { commonDict, crudOption } from '@/dict'

export default () => {
  return {
    ...crudOption,
    column: [
      {
        label: '标准名称',
        prop: 'name',
        search: true,
        rules: [{
          required: true,
          message: '请输入标准名称',
          trigger: 'blur'
        }]
      },
      {
        label: '标准编码',
        prop: 'code',
        search: true,
        rules: [{
          required: true,
          message: '请输入标准编码',
          trigger: 'blur'
        }]
      },
      {
        label: '标准类型',
        prop: 'type',
        type: 'select',
        dicData: commonDict.standardType,
        rules: [{
          required: true,
          message: '请选择标准类型',
          trigger: 'change'
        }]
      },
      {
        label: '版本',
        prop: 'version'
      },
      {
        label: '状态',
        prop: 'status',
        type: 'select',
        dicData: commonDict.standardStatus,
        editDisplay: false,
        addDisplay: false
      },
      {
        label: '描述',
        prop: 'description',
        type: 'textarea',
        span: 24,
        hide: true
      },
      {
        label: '创建时间',
        prop: 'createTime',
        type: 'datetime',
        width: 160,
        editDisplay: false,
        addDisplay: false
      }
    ]
  }
}