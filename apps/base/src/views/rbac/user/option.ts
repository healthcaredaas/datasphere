import { commonDict, crudOption } from '@/dict'

export default (ctx: { dicRole: any[] }) => {
  return {
    ...crudOption,
    columnBtn: false,
    column: [
      {
        label: '选择人员',
        prop: 'loadBtn',
        formslot: true,
        labelslot: true,
        showColumn: false,
        hide: true,
        editDisplay: false,
        row: true
      },
      {
        label: '用户名',
        prop: 'username',
        search: true,
        editDisabled: true,
        rules: [{
          required: true,
          message: '请输入用户名',
          trigger: 'blur'
        }]
      },
      {
        label: '姓名',
        prop: 'nickName',
        search: true,
        rules: [{
          required: true,
          message: '请输入姓名',
          trigger: 'blur'
        }]
      },
      {
        label: '性别',
        prop: 'gender',
        type: 'select',
        dicData: commonDict.gender,
        rules: [{
          required: true,
          message: '请选择性别',
          trigger: 'change'
        }]
      },
      {
        label: '身份证号',
        prop: 'identificationNo',
        width: 180
      },
      {
        label: '电话',
        prop: 'phone',
        width: 120,
        rules: [{
          required: true,
          message: '请输入电话',
          trigger: 'blur'
        }]
      },
      {
        label: '邮箱',
        prop: 'email',
        rules: [{
          trigger: 'blur'
        }]
      },
      {
        label: 'IM',
        prop: 'im'
      },
      {
        label: '状态',
        prop: 'status',
        type: 'switch',
        row: true,
        activeValue: '1',
        inactiveValue: '0',
        value: '1',
        dicData: [
          { label: '锁定', value: '0' },
          { label: '有效', value: '1' }
        ]
      },
      {
        label: '角色',
        prop: 'roles',
        type: 'select',
        span: 24,
        multiple: true,
        dicData: ctx.dicRole,
        props: {
          label: 'roleName',
          value: 'id'
        },
        rules: [{
          required: true,
          message: '请选择角色',
          trigger: 'change'
        }],
        hide: true
      }
    ]
  }
}