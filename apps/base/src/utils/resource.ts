/**
 * 资源类型工具函数
 */

export type ResourceType = 'menu' | 'button' | 'api'

/**
 * 获取资源类型标签颜色
 */
export function getResourceTypeTag(type: ResourceType): string {
  const typeMap: Record<string, string> = {
    menu: 'primary',
    button: 'success',
    api: 'warning'
  }
  return typeMap[type] || 'info'
}

/**
 * 获取资源类型名称
 */
export function getResourceTypeName(type: ResourceType): string {
  const nameMap: Record<string, string> = {
    menu: '菜单',
    button: '按钮',
    api: '接口'
  }
  return nameMap[type] || type
}