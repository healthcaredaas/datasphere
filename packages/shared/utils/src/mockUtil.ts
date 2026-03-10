/**
 * Mock 工具函数
 * 用于开发环境模拟 API 响应
 */

/**
 * 生成 Mock 响应结果
 * @param data 响应数据
 * @param code 状态码，默认 0 表示成功
 * @param message 响应消息
 */
export function mockResult<T>(data: T, code = 0, message = 'success') {
  return {
    code,
    message,
    data,
    timestamp: Date.now()
  }
}

/**
 * 生成分页 Mock 数据
 * @param records 记录数组
 * @param current 当前页码
 * @param size 每页大小
 * @param total 总记录数（可选，默认使用 records.length）
 */
export function mockPageResult<T>(
  records: T[],
  current: number,
  size: number,
  total?: number
) {
  return {
    records,
    current,
    size,
    total: total ?? records.length,
    pages: Math.ceil((total ?? records.length) / size)
  }
}

/**
 * 延迟执行
 * @param ms 延迟毫秒数
 */
export function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

/**
 * 随机整数
 * @param min 最小值
 * @param max 最大值
 */
export function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

/**
 * 生成随机 ID
 * @param prefix 前缀
 */
export function generateId(prefix = ''): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 8)
  return `${prefix}${timestamp}${random}`
}

/**
 * 生成 UUID
 */
export function generateUUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
    const r = (Math.random() * 16) | 0
    const v = c === 'x' ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

/**
 * 从数组中随机选择元素
 */
export function randomChoice<T>(array: T[]): T {
  return array[Math.floor(Math.random() * array.length)]
}

/**
 * 生成随机中文名
 */
export function randomChineseName(): string {
  const surnames = ['张', '李', '王', '刘', '陈', '杨', '赵', '黄', '周', '吴']
  const names = ['伟', '芳', '娜', '秀英', '敏', '静', '丽', '强', '磊', '洋']
  return randomChoice(surnames) + randomChoice(names)
}

/**
 * 生成随机手机号
 */
export function randomPhone(): string {
  const prefixes = ['130', '131', '132', '133', '135', '136', '137', '138', '139', '150', '151', '152', '153', '155', '156', '157', '158', '159', '186', '187', '188']
  return randomChoice(prefixes) + Array(8).fill(0).map(() => randomInt(0, 9)).join('')
}

/**
 * 生成随机邮箱
 */
export function randomEmail(): string {
  const domains = ['qq.com', '163.com', 'gmail.com', 'outlook.com', 'sina.com']
  const name = Math.random().toString(36).substring(2, 8)
  return `${name}@${randomChoice(domains)}`
}

export default {
  mockResult,
  mockPageResult,
  delay,
  randomInt,
  generateId,
  generateUUID,
  randomChoice,
  randomChineseName,
  randomPhone,
  randomEmail
}