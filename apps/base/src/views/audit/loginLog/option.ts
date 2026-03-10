import { crudOption } from '@/dict'

// 登录状态字典
export const loginStatusDic = [
  { label: '成功', value: 'success' },
  { label: '失败', value: 'fail' }
]

export default () => ({
  ...crudOption,
  addBtn: false,
  editBtn: false,
  delBtn: false,
  column: [
    {
      label: '用户名',
      prop: 'username',
      search: true,
      width: 120
    },
    {
      label: '登录IP',
      prop: 'loginIp',
      width: 140
    },
    {
      label: '登录地点',
      prop: 'loginLocation',
      width: 150
    },
    {
      label: '浏览器',
      prop: 'browser',
      width: 120
    },
    {
      label: '操作系统',
      prop: 'os',
      width: 120
    },
    {
      label: '登录状态',
      prop: 'loginStatus',
      type: 'select',
      dicData: loginStatusDic,
      width: 100
    },
    {
      label: '提示信息',
      prop: 'msg',
      width: 150
    },
    {
      label: '登录时间',
      prop: 'loginTime',
      type: 'datetime',
      width: 160
    }
  ]
})