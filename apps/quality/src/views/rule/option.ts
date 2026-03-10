import { commonDict, crudOption } from '@/dict'

export default () => {
  return {
    ...crudOption,
    column: [
      {
        label: '规则名称',
        prop: 'name',
        search: true,
        rules: [{
          required: true,
          message: '请输入规则名称',
          trigger: 'blur'
        }]
      },
      {
        label: '规则编码',
        prop: 'code',
        search: true,
        rules: [{
          required: true,
          message: '请输入规则编码',
          trigger: 'blur'
        }]
      },
      {
        label: '规则类型',
        prop: 'type',
        type: 'select',
        dicData: commonDict.ruleType,
        rules: [{
          required: true,
          message: '请选择规则类型',
          trigger: 'change'
        }]
      },
      {
        label: '规则表达式',
        prop: 'expression',
        type: 'textarea',
        span: 24,
        rules: [{
          required: true,
          message: '请输入规则表达式',
          trigger: 'blur'
        }],
        hide: true
      },
      {
        label: '状态',
        prop: 'status',
        type: 'switch',
        activeValue: '1',
        inactiveValue: '0',
        value: '1',
        dicData: commonDict.status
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