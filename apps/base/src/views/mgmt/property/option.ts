import { crudOption } from '@/dict'

export default () => ({
  ...crudOption,
  column: [
    {
      label: '配置键',
      prop: 'propertyKey',
      search: true,
      rules: [{ required: true, message: '请输入配置键', trigger: 'blur' }]
    },
    {
      label: '配置值',
      prop: 'propertyValue',
      type: 'textarea',
      span: 24,
      rules: [{ required: true, message: '请输入配置值', trigger: 'blur' }]
    },
    {
      label: '描述',
      prop: 'description',
      type: 'textarea',
      span: 24
    }
  ]
})