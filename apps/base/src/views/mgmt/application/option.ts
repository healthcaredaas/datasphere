import { crudOption } from '@/dict'

export default (ctx: { dicParentApp: any[] }) => ({
  ...crudOption,
  column: [
    {
      label: '父应用',
      prop: 'parentId',
      type: 'tree',
      dicData: ctx.dicParentApp,
      props: {
        label: 'appName',
        value: 'id'
      },
      hide: true
    },
    {
      label: '应用名称',
      prop: 'appName',
      search: true,
      rules: [{ required: true, message: '请输入应用名称', trigger: 'blur' }]
    },
    {
      label: '应用编码',
      prop: 'appCode',
      search: true,
      rules: [{ required: true, message: '请输入应用编码', trigger: 'blur' }]
    },
    {
      label: '应用英文名',
      prop: 'appNameEn'
    },
    {
      label: '应用缩写',
      prop: 'appAbbr'
    },
    {
      label: '应用图标',
      prop: 'appIcon'
    },
    {
      label: '应用路径',
      prop: 'appPath'
    },
    {
      label: '是否微应用',
      prop: 'isMicroApp',
      type: 'switch',
      value: false,
      width: 100
    },
    {
      label: '应用入口',
      prop: 'appEntry',
      width: 150
    },
    {
      label: '接口前缀',
      prop: 'apiPrefix'
    },
    {
      label: '版本',
      prop: 'appVersion'
    },
    {
      label: '序号',
      prop: 'orderNo',
      type: 'number',
      value: 0,
      width: 80
    },
    {
      label: '状态',
      prop: 'status',
      type: 'switch',
      value: true
    },
    {
      label: '描述',
      prop: 'memo',
      type: 'textarea',
      span: 24
    }
  ]
})