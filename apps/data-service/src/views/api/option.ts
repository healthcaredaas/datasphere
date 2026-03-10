import { commonDict, crudOption } from '@/dict'

export default (ctx: { dicDatasource?: any[]; dicRole?: any[] }) => {
  return {
    ...crudOption,
    dialogWidth: '70%',
    group: [
      {
        label: '基本信息',
        prop: 'baseInfo',
        icon: 'el-icon-info',
        column: [
          {
            label: 'API名称',
            prop: 'name',
            search: true,
            rules: [{
              required: true,
              message: '请输入API名称',
              trigger: 'blur'
            }]
          },
          {
            label: 'API路径',
            prop: 'path',
            rules: [{
              required: true,
              message: '请输入API路径，如 /api/user/list',
              trigger: 'blur'
            }],
            placeholder: '/api/xxx/xxx'
          },
          {
            label: '请求方法',
            prop: 'method',
            type: 'select',
            dicData: commonDict.httpMethod,
            rules: [{
              required: true,
              message: '请选择请求方法',
              trigger: 'change'
            }]
          },
          {
            label: '数据源',
            prop: 'datasourceId',
            type: 'select',
            dicData: ctx.dicDatasource || [],
            props: {
              label: 'name',
              value: 'id'
            },
            rules: [{
              required: true,
              message: '请选择数据源',
              trigger: 'change'
            }]
          },
          {
            label: 'API分组',
            prop: 'groupId',
            hide: true
          },
          {
            label: '超时时间(秒)',
            prop: 'timeout',
            type: 'number',
            value: 30,
            hide: true
          },
          {
            label: '缓存时间(秒)',
            prop: 'cacheTime',
            type: 'number',
            value: 0,
            hide: true,
            tip: '0表示不缓存'
          },
          {
            label: '描述',
            prop: 'description',
            type: 'textarea',
            span: 24,
            hide: true
          }
        ]
      },
      {
        label: 'SQL配置',
        prop: 'sqlConfig',
        icon: 'el-icon-document',
        column: [
          {
            label: 'SQL类型',
            prop: 'sqlType',
            type: 'select',
            dicData: [
              { label: '查询语句(SELECT)', value: 'select' },
              { label: '插入语句(INSERT)', value: 'insert' },
              { label: '更新语句(UPDATE)', value: 'update' },
              { label: '删除语句(DELETE)', value: 'delete' },
              { label: '存储过程', value: 'procedure' }
            ],
            value: 'select',
            rules: [{
              required: true,
              message: '请选择SQL类型',
              trigger: 'change'
            }]
          },
          {
            label: 'SQL语句',
            prop: 'sqlScript',
            type: 'textarea',
            span: 24,
            rows: 10,
            rules: [{
              required: true,
              message: '请输入SQL语句',
              trigger: 'blur'
            }],
            tip: '支持参数占位符，如：SELECT * FROM user WHERE name = #{name} AND status = #{status}',
            placeholder: `-- 示例：查询用户列表
SELECT id, name, phone, status
FROM sys_user
WHERE 1=1
  AND name LIKE CONCAT('%', #{name}, '%')
  AND status = #{status}
ORDER BY create_time DESC`
          },
          {
            label: '是否分页',
            prop: 'pageable',
            type: 'switch',
            value: true,
            dicData: commonDict.status
          },
          {
            label: '数据权限',
            prop: 'dataPermission',
            type: 'switch',
            value: false,
            dicData: commonDict.status,
            tip: '开启后将自动注入数据权限过滤条件'
          }
        ]
      },
      {
        label: '参数配置',
        prop: 'paramConfig',
        icon: 'el-icon-setting',
        column: [
          {
            label: '请求参数',
            prop: 'requestParams',
            type: 'textarea',
            span: 24,
            rows: 6,
            placeholder: `[
  {"name": "name", "type": "string", "required": true, "description": "用户名"},
  {"name": "status", "type": "string", "required": false, "description": "状态"}
]`
          },
          {
            label: '响应字段',
            prop: 'responseFields',
            type: 'textarea',
            span: 24,
            rows: 6,
            placeholder: `[
  {"name": "id", "type": "string", "description": "用户ID"},
  {"name": "name", "type": "string", "description": "用户名"}
]`
          }
        ]
      },
      {
        label: '权限配置',
        prop: 'permissionConfig',
        icon: 'el-icon-lock',
        column: [
          {
            label: '是否鉴权',
            prop: 'authRequired',
            type: 'switch',
            value: true,
            dicData: commonDict.status
          },
          {
            label: '权限标识',
            prop: 'permissionCode',
            placeholder: '如：user:list',
            tip: '需要配合权限系统使用，用户需拥有该权限才能访问'
          },
          {
            label: '授权角色',
            prop: 'roleIds',
            type: 'select',
            multiple: true,
            dicData: ctx.dicRole || [],
            props: {
              label: 'roleName',
              value: 'id'
            },
            tip: '选择允许访问该API的角色'
          },
          {
            label: 'IP白名单',
            prop: 'ipWhitelist',
            type: 'textarea',
            span: 24,
            placeholder: '每行一个IP或IP段，如：\n192.168.1.1\n192.168.1.0/24'
          },
          {
            label: '限流策略',
            prop: 'rateLimit',
            type: 'number',
            value: 0,
            tip: '每分钟最大请求次数，0表示不限流'
          }
        ]
      }
    ],
    column: [
      {
        label: 'API名称',
        prop: 'name',
        search: true
      },
      {
        label: 'API路径',
        prop: 'path',
        width: 200
      },
      {
        label: '请求方法',
        prop: 'method',
        type: 'select',
        dicData: commonDict.httpMethod,
        width: 100
      },
      {
        label: '鉴权',
        prop: 'authRequired',
        type: 'select',
        dicData: [
          { label: '是', value: true },
          { label: '否', value: false }
        ],
        width: 80
      },
      {
        label: '状态',
        prop: 'status',
        type: 'select',
        dicData: commonDict.apiStatus,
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