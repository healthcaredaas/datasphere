<template>
  <div class="resource-list">
    <avue-crud
      v-model="form"
      :permission="permission"
      :option="option"
      :data="data"
      :table-loading="loading"
      @row-save="handleSave"
      @row-update="handleUpdate"
      @row-del="handleDelete"
      @refresh-change="loadData"
      @search-reset="handleSearchReset"
      @search-change="handleSearch"
    >
      <template #resourceType="{ row }">
        <el-tag :type="getResourceTypeTag(row.resourceType)">
          {{ getResourceTypeName(row.resourceType) }}
        </el-tag>
      </template>
      <template #hiddenMenu="{ row }">
        <el-tag :type="row.hiddenMenu ? 'warning' : 'success'">
          {{ row.hiddenMenu ? '隐藏' : '显示' }}
        </el-tag>
      </template>
    </avue-crud>
  </div>
</template>

<script setup lang="ts" name="resource">
import { computed, ref, onMounted } from 'vue'
import { hasPermission, CrudApi } from '@daas-fe/core'
import { getResourceTypeTag, getResourceTypeName } from '@/utils/resource'
import useOption from './option'

const resource = 'resource'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const loading = ref(false)
const data = ref<any[]>([])
const form = ref({})
const dicApplication = ref<any[]>([])
const dicParentResource = ref<any[]>([])
// 存储原始数据用于搜索重置
const originalData = ref<any[]>([])

const option = computed(() => useOption({ dicApplication: dicApplication.value, dicParentResource: dicParentResource.value }))

const resourceApi = new CrudApi({ resource: '/api/foundation/rbac/resource' })
const applicationApi = new CrudApi({ resource: '/api/foundation/mgmt/application' })

const loadData = async () => {
  loading.value = true
  try {
    const result = await resourceApi.tree()
    data.value = result || []
    originalData.value = result || []
    dicParentResource.value = result || []
  } catch (error) {
    console.error('加载资源列表失败:', error)
  } finally {
    loading.value = false
  }
}

const loadApplications = async () => {
  try {
    const result = await applicationApi.list()
    dicApplication.value = result || []
  } catch (error) {
    console.error('加载应用列表失败:', error)
  }
}

const handleSave = async (row: any, done: any, loadingFn: any) => {
  try {
    await resourceApi.add(row)
    done()
    loadData()
  } catch (error) {
    loadingFn()
    console.error('保存失败:', error)
  }
}

const handleUpdate = async (row: any, _index: any, done: any, loadingFn: any) => {
  try {
    await resourceApi.update(row)
    done()
    loadData()
  } catch (error) {
    loadingFn()
    console.error('更新失败:', error)
  }
}

const handleDelete = async (row: any) => {
  try {
    await resourceApi.delete(row.id)
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
  }
}

// 搜索过滤树形数据
const handleSearch = (params: any, done: any) => {
  done()
  if (!params || Object.keys(params).length === 0) {
    data.value = originalData.value
    return
  }

  const filterTree = (nodes: any[], searchParams: any): any[] => {
    return nodes.reduce((acc: any[], node: any) => {
      let match = true
      // 检查所有搜索条件
      for (const [key, value] of Object.entries(searchParams)) {
        if (value !== undefined && value !== null && value !== '') {
          if (node[key] !== value) {
            match = false
            break
          }
        }
      }

      // 递归处理子节点
      const children = node.children ? filterTree(node.children, searchParams) : []

      // 如果当前节点匹配或有匹配的子节点，则保留
      if (match || children.length > 0) {
        acc.push({
          ...node,
          children: children.length > 0 ? children : node.children
        })
      }

      return acc
    }, [])
  }

  data.value = filterTree(originalData.value, params)
}

const handleSearchReset = () => {
  data.value = originalData.value
}

onMounted(async () => {
  await loadApplications()
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.resource-list {
  padding: 20px;
}
</style>