<template>
  <div class="dashboard-manage">
    <avue-crud
      ref="crudRef"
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
      <template #menu="{ size, row }">
        <el-button
          v-if="row.nodeType !== 'folder'"
          type="primary"
          :size="size"
          link
          @click="preview(row)"
        >
          预览
        </el-button>
        <el-button
          v-if="permission.addBtn && row.nodeType === 'folder'"
          type="primary"
          :size="size"
          link
          @click="addSubFolder(row)"
        >
          添加子文件夹
        </el-button>
        <el-button
          v-if="permission.addBtn && row.nodeType === 'folder'"
          type="primary"
          :size="size"
          link
          @click="addPanel(row)"
        >
          添加看板
        </el-button>
      </template>
      <template #dataeasePanelId-form>
        <el-button type="primary" link @click="panelSelectorVisible = true">
          选择看板
        </el-button>
        <span v-if="form.dataeasePanelId" style="margin-left: 10px">
          已选择: {{ form.name }}
        </span>
      </template>
    </avue-crud>

    <!-- DataEase 看板选择器 -->
    <el-dialog
      v-model="panelSelectorVisible"
      title="看板列表"
      width="600px"
      destroy-on-close
    >
      <dashboard-panel @select-panel="selectPanel" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { hasPermission } from '@daas-fe/core'
import { DashboardApi } from '@/api'
import useOption from './option'
import DashboardPanel from './dashboard-panel.vue'

const resource = 'dashboard'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const loading = ref(false)
const data = ref<any[]>([])
const form = ref<any>({ nodeType: 'folder' })
const dicFolder = ref<any[]>([])
const searchParams = ref<any>({})

const crudRef = ref()

const isFolder = (row: any) => row && row.nodeType === 'folder'

const option = computed(() => useOption({ dicFolder: dicFolder.value, isFolder }))

const dashboardApi = new DashboardApi()

const loadData = async () => {
  loading.value = true
  try {
    const result = await dashboardApi.tree(searchParams.value)
    data.value = result || []
  } catch (error) {
    console.error('加载看板列表失败:', error)
    ElMessage.error('数据加载失败')
  } finally {
    loading.value = false
  }
}

const loadFolderList = async () => {
  try {
    const result = await dashboardApi.tree({ nodeType: 'folder' })
    dicFolder.value = result || []
  } catch (error) {
    console.error('加载文件夹列表失败:', error)
  }
}

// 看板选择器
const panelSelectorVisible = ref(false)

const selectPanel = (panel: any) => {
  form.value.name = panel.label || panel.name
  form.value.dataeasePanelId = panel.id
  form.value.url = null
  panelSelectorVisible.value = false
}

// 预览看板
const preview = (row: any) => {
  if (row.url) {
    window.open(row.url, '_bi_preview')
  } else if (row.dataeasePanelId) {
    // 如果是 DataEase 看板，可以拼接 URL
    window.open(`/dataease/panel/${row.dataeasePanelId}`, '_bi_preview')
  }
}

// 添加子文件夹
const addSubFolder = (parent: any) => {
  form.value = { nodeType: 'folder', parentId: parent.id }
  crudRef.value?.rowAdd()
}

// 添加看板
const addPanel = (parent: any) => {
  form.value = { nodeType: 'panel', parentId: parent.id }
  crudRef.value?.rowAdd()
}

const handleSave = async (row: any, done: any, loadingFn: any) => {
  try {
    await dashboardApi.saveDashboard(row)
    ElMessage.success('新增成功')
    done()
    loadData()
    if (isFolder(row)) {
      loadFolderList()
    }
  } catch (error) {
    loadingFn()
    console.error('保存失败:', error)
  }
}

const handleUpdate = async (row: any, _index: any, done: any, loadingFn: any) => {
  try {
    await dashboardApi.saveDashboard(row)
    ElMessage.success('修改成功')
    done()
    loadData()
  } catch (error) {
    loadingFn()
    console.error('更新失败:', error)
  }
}

const handleDelete = async (row: any) => {
  try {
    await dashboardApi.delete(row.id)
    ElMessage.success('删除成功')
    loadData()
    if (isFolder(row)) {
      loadFolderList()
    }
  } catch (error) {
    console.error('删除失败:', error)
  }
}

const handleSearch = (params: any, done: any) => {
  done()
  searchParams.value = params
  loadData()
}

const handleSearchReset = () => {
  searchParams.value = {}
  loadData()
}

onMounted(() => {
  loadFolderList()
  loadData()
})
</script>

<style scoped>
.dashboard-manage {
  padding: 20px;
}
</style>