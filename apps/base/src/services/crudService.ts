import { ref, reactive, type Ref } from 'vue'
import type { CrudApi } from '@daas-fe/core'

export interface CrudState {
  loading: boolean
  page: {
    current: number
    size: number
    total: number
  }
  search: Record<string, any>
}

/**
 * Avue CRUD 服务
 * 用于配合 Avue 组件使用
 */
export class CrudService<T = any> {
  api: CrudApi
  data: Ref<T[]>
  state: CrudState

  constructor(api: CrudApi, data?: Ref<T[]>) {
    this.api = api
    this.data = data || ref([])
    this.state = reactive({
      loading: false,
      page: {
        current: 1,
        size: 10,
        total: 0
      },
      search: {}
    })
  }

  /**
   * 获取列表
   */
  async getList() {
    this.state.loading = true
    try {
      const params = {
        ...this.state.search,
        current: this.state.page.current,
        size: this.state.page.size
      }
      const result = await this.api.page(params)
      this.data.value = result.records || []
      this.state.page.total = result.total || 0
    } catch (error) {
      console.error('获取列表失败:', error)
    } finally {
      this.state.loading = false
    }
  }

  /**
   * 新增
   */
  async add(callback: () => void, row: Partial<T>, done: () => void, loading: () => void) {
    try {
      await this.api.add(row)
      done()
      callback()
    } catch (error) {
      loading()
      console.error('新增失败:', error)
    }
  }

  /**
   * 更新
   */
  async update(callback: () => void, row: Partial<T> & { id: string | number }, index: number, done: () => void, loading: () => void) {
    try {
      await this.api.update(row)
      done()
      callback()
    } catch (error) {
      loading()
      console.error('更新失败:', error)
    }
  }

  /**
   * 删除
   */
  async del(callback: () => void, row: { id: string | number }, index: number) {
    try {
      await this.api.delete(row.id)
      callback()
    } catch (error) {
      console.error('删除失败:', error)
    }
  }

  /**
   * 搜索
   */
  searchChange(callback: () => void, params: Record<string, any>, done: () => void) {
    this.state.search = params
    this.state.page.current = 1
    done()
    callback()
  }

  /**
   * 刷新
   */
  refreshChange(callback: () => void) {
    this.state.search = {}
    this.state.page.current = 1
    callback()
  }

  /**
   * 每页条数变化
   */
  sizeChange(callback: () => void, val: number) {
    this.state.page.size = val
    this.state.page.current = 1
    callback()
  }

  /**
   * 当前页变化
   */
  currentChange(callback: () => void, val: number) {
    this.state.page.current = val
    callback()
  }
}

/**
 * 创建 CRUD 服务
 */
export function useCrudService(api: CrudApi, data?: Ref<any[]>) {
  return new CrudService(api, data)
}

export default CrudService