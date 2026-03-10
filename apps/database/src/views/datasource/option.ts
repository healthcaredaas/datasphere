import { commonDict, crudOption } from '@/dict'

export default (ctx: { dicClassify?: any[]; dicType?: any[] }) => {
  return {
    ...crudOption,
    column: [
      {
        label: '数据源名称',
        prop: 'name',
        search: true,
        rules: [{
          required: true,
          message: '请输入数据源名称',
          trigger: 'blur'
        }]
      },
      {
        label: '数据源分类',
        prop: 'classifyId',
        type: 'select',
        dicData: ctx.dicClassify || [],
        props: {
          label: 'name',
          value: 'id'
        },
        hide: true
      },
      {
        label: '数据源类型',
        prop: 'type',
        type: 'select',
        dicData: ctx.dicType || commonDict.datasourceType,
        rules: [{
          required: true,
          message: '请选择数据源类型',
          trigger: 'change'
        }]
      },
      {
        label: '主机地址',
        prop: 'host',
        rules: [{
          required: true,
          message: '请输入主机地址',
          trigger: 'blur'
        }],
        width: 150
      },
      {
        label: '端口',
        prop: 'port',
        type: 'number',
        rules: [{
          required: true,
          message: '请输入端口',
          trigger: 'blur'
        }],
        width: 80
      },
      {
        label: '数据库名',
        prop: 'database',
        rules: [{
          required: true,
          message: '请输入数据库名',
          trigger: 'blur'
        }],
        width: 120
      },
      {
        label: '用户名',
        prop: 'username',
        rules: [{
          required: true,
          message: '请输入用户名',
          trigger: 'blur'
        }],
        hide: true
      },
      {
        label: '密码',
        prop: 'password',
        type: 'password',
        rules: [{
          required: true,
          message: '请输入密码',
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