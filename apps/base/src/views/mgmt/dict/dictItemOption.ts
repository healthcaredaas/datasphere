import { crudOption } from '@/dict'

export default () => ({
  ...crudOption,
  column: [
    {
      label: '编码',
      prop: 'value',
      search: true,
      rules: [{ required: true, message: '请输入编码', trigger: 'blur' }]
    },
    {
      label: '显示值',
      prop: 'label',
      search: true,
      rules: [{ required: true, message: '请输入显示值', trigger: 'blur' }]
    },
    {
      label: '显示顺序',
      prop: 'orderSeq',
      type: 'number',
      value: 0,
      width: 100
    }
  ]
})