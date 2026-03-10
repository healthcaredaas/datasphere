import { commonDict, crudOption } from '@/dict'

export default (ctx: { dicProject?: any[] }) => {
  return {
    ...crudOption,
    column: [
      {
        label: 'Pipeline名称',
        prop: 'name',
        search: true,
        rules: [{
          required: true,
          message: '请输入Pipeline名称',
          trigger: 'blur'
        }]
      },
      {
        label: '所属项目',
        prop: 'projectId',
        type: 'select',
        dicData: ctx.dicProject || [],
        props: {
          label: 'name',
          value: 'id'
        },
        hide: true
      },
      {
        label: '描述',
        prop: 'description',
        type: 'textarea',
        span: 24,
        hide: true
      },
      {
        label: '状态',
        prop: 'status',
        type: 'select',
        dicData: commonDict.pipelineStatus,
        editDisplay: false,
        addDisplay: false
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