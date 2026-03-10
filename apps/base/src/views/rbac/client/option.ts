import { crudOption } from '@/dict'

// 授权类型字典
export const grantTypeDic = [
  { label: 'authorization_code', value: 'authorization_code' },
  { label: 'password', value: 'password' },
  { label: 'client_credentials', value: 'client_credentials' },
  { label: 'refresh_token', value: 'refresh_token' },
  { label: 'implicit', value: 'implicit' }
]

export default () => ({
  ...crudOption,
  column: [
    {
      label: '客户端ID',
      prop: 'clientId',
      search: true,
      rules: [{ required: true, message: '请输入客户端ID', trigger: 'blur' }]
    },
    {
      label: '客户端密钥',
      prop: 'clientSecret',
      type: 'password',
      rules: [{ required: true, message: '请输入客户端密钥', trigger: 'blur' }]
    },
    {
      label: '资源ID',
      prop: 'resourceIds'
    },
    {
      label: '授权类型',
      prop: 'authorizedGrantTypes',
      type: 'checkbox',
      dicData: grantTypeDic,
      span: 24
    },
    {
      label: '回调地址',
      prop: 'webServerRedirectUri',
      width: 200
    },
    {
      label: '权限范围',
      prop: 'scope'
    },
    {
      label: '访问令牌有效期(秒)',
      prop: 'accessTokenValidity',
      type: 'number',
      value: 3600,
      width: 150
    },
    {
      label: '刷新令牌有效期(秒)',
      prop: 'refreshTokenValidity',
      type: 'number',
      value: 86400,
      width: 150
    },
    {
      label: '自动授权',
      prop: 'autoApprove',
      type: 'switch',
      value: true
    },
    {
      label: '附加信息',
      prop: 'additionalInformation',
      type: 'textarea',
      span: 24,
      hide: true
    }
  ]
})