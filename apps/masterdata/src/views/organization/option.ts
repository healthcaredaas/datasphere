import { commonDict, crudOption } from '@/dict'

export default (ctx: { dicParent?: any[] }) => {
  return {
    ...crudOption,
    rowKey: 'id',
    rowParentKey: 'parentId',
    column: [
      {
        label: '机构名称',
        prop: 'name',
        search: true,
        rules: [{
          required: true,
          message: '请输入机构名称',
          trigger: 'blur'
        }]
      },
      {
        label: '机构编码',
        prop: 'code',
        search: true,
        rules: [{
          required: true,
          message: '请输入机构编码',
          trigger: 'blur'
        }]
      },
      {
        label: '上级机构',
        prop: 'parentId',
        type: 'tree',
        dicData: ctx.dicParent || [],
        props: {
          label: 'name',
          value: 'id',
          children: 'children'
        },
        hide: true
      },
      {
        label: '机构类型',
        prop: 'type',
        type: 'select',
        dicData: commonDict.orgType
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