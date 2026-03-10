import { crudOption } from '@/dict'

// 资源类型字典
export const resourceTypeDic = [
  { label: 'API', value: 0 },
  { label: '菜单', value: 1 },
  { label: '页面', value: 2 },
  { label: '页签', value: 3 },
  { label: '其他', value: 9 }
]

// HTTP方法字典
export const httpMethodDic = [
  { label: 'GET', value: 'GET' },
  { label: 'POST', value: 'POST' },
  { label: 'PUT', value: 'PUT' },
  { label: 'DELETE', value: 'DELETE' },
  { label: 'PATCH', value: 'PATCH' }
]

export default (ctx: { dicApplication: any[]; dicParentResource: any[] }) => ({
  ...crudOption,
  rowKey: 'id',
  column: [
    {
      label: '所属应用',
      prop: 'applicationId',
      search: true,
      type: 'select',
      dicData: ctx.dicApplication,
      props: {
        label: 'appName',
        value: 'id'
      }
    },
    {
      label: '父级资源',
      prop: 'parentId',
      type: 'tree',
      dicData: ctx.dicParentResource,
      props: {
        label: 'resourceName',
        value: 'id'
      },
      hide: true
    },
    {
      label: '资源名称',
      prop: 'resourceName',
      search: true,
      rules: [{ required: true, message: '请输入资源名称', trigger: 'blur' }]
    },
    {
      label: '资源编码',
      prop: 'resourceCode',
      search: true,
      rules: [{ required: true, message: '请输入资源编码', trigger: 'blur' }]
    },
    {
      label: '资源类型',
      prop: 'resourceType',
      type: 'select',
      dicData: resourceTypeDic,
      rules: [{ required: true, message: '请选择资源类型', trigger: 'change' }]
    },
    {
      label: '请求方法',
      prop: 'requestMethod',
      type: 'select',
      dicData: httpMethodDic,
      display: false,
      showColumn: false
    },
    {
      label: 'URL',
      prop: 'url',
      width: 200
    },
    {
      label: '图标',
      prop: 'icon'
    },
    {
      label: '显示顺序',
      prop: 'orderNo',
      type: 'number',
      value: 0,
      width: 100
    },
    {
      label: '隐藏菜单',
      prop: 'hiddenMenu',
      type: 'switch',
      value: false,
      width: 100
    },
    {
      label: '前端组件',
      prop: 'viewComponent',
      hide: true
    },
    {
      label: '前端地址',
      prop: 'viewUrl',
      hide: true
    }
  ]
})