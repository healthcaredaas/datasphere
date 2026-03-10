import { crudOption } from '@/dict'

export default () => ({
  ...crudOption,
  column: [
    {
      label: '字典名称',
      prop: 'name',
      search: true,
      rules: [{ required: true, message: '请输入字典名称', trigger: 'blur' }]
    },
    {
      label: '字典编码',
      prop: 'code',
      search: true,
      rules: [{ required: true, message: '请输入字典编码', trigger: 'blur' }]
    }
  ]
})