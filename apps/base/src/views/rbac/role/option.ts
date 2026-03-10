import { crudOption } from '@/dict'

export default () => ({
  ...crudOption,
  menuWidth: 260,
  column: [
    {
      label: '角色编码',
      prop: 'roleCode',
      search: true,
      rules: [{
        required: true,
        message: '请输入角色编码',
        trigger: 'blur'
      }]
    },
    {
      label: '角色名称',
      prop: 'roleName',
      search: true,
      rules: [{
        required: true,
        message: '请输入角色名称',
        trigger: 'blur'
      }]
    },
    {
      label: '描述',
      prop: 'description',
      type: 'textarea',
      span: 24,
      minRows: 2
    }
  ]
})