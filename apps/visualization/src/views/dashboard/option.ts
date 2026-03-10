import { crudOption } from '@/dict'

export default (ctx: { dicFolder: any[]; isFolder: (row: any) => boolean }) => ({
  ...crudOption,
  rowKey: 'id',
  defaultExpandAll: true,
  column: [
    {
      label: '上级目录',
      prop: 'parentId',
      type: 'tree',
      filterable: true,
      hide: true,
      dicData: ctx.dicFolder,
      props: {
        value: 'id',
        label: 'name'
      }
    },
    {
      label: '名称',
      prop: 'name',
      minWidth: 200,
      align: 'left',
      search: true,
      rules: [{
        required: true,
        message: '请输入名称',
        trigger: 'blur'
      }]
    },
    {
      label: '分类',
      prop: 'nodeType',
      hide: true,
      display: false
    },
    {
      label: '地址',
      prop: 'url',
      minWidth: 100,
      align: 'left',
      display: !ctx.isFolder,
      hide: true
    },
    {
      label: 'DataEase看板ID',
      prop: 'dataeasePanelId',
      hide: true,
      display: !ctx.isFolder
    },
    {
      label: 'PC端',
      prop: 'pcLayout',
      type: 'switch',
      value: true
    },
    {
      label: '移动端',
      prop: 'mobileLayout',
      type: 'switch',
      value: false
    },
    {
      label: '顺序',
      prop: 'orderNo',
      type: 'number',
      value: 0
    },
    {
      label: '备注',
      prop: 'remark',
      type: 'textarea',
      hide: true
    }
  ]
})