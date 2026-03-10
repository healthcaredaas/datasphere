/**
 * 微应用生命周期处理
 * 处理 wujie 微前端的子应用生命周期
 */

import type { App } from 'vue'

export interface LifecycleProps {
  app: App
  container?: HTMLElement
  props?: Record<string, any>
}

/**
 * 子应用挂载前
 */
export function beforeMount(props: LifecycleProps): void {
  console.log('[MicroApp] beforeMount', props)
}

/**
 * 子应用挂载后
 */
export function afterMount(props: LifecycleProps): void {
  console.log('[MicroApp] afterMount', props)
}

/**
 * 子应用卸载前
 */
export function beforeUnmount(props: LifecycleProps): void {
  console.log('[MicroApp] beforeUnmount', props)
}

/**
 * 子应用卸载后
 */
export function afterUnmount(props: LifecycleProps): void {
  console.log('[MicroApp] afterUnmount', props)
}

/**
 * 子应用激活
 */
export function activate(props: LifecycleProps): void {
  console.log('[MicroApp] activate', props)
}

/**
 * 子应用失活
 */
export function deactivate(props: LifecycleProps): void {
  console.log('[MicroApp] deactivate', props)
}

/**
 * 创建子应用生命周期配置
 */
export function createLifecycleHandlers() {
  return {
    beforeMount,
    afterMount,
    beforeUnmount,
    afterUnmount,
    activate,
    deactivate
  }
}

export default {
  beforeMount,
  afterMount,
  beforeUnmount,
  afterUnmount,
  activate,
  deactivate,
  createLifecycleHandlers
}