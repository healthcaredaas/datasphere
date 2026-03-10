<template>
  <div class="dict-list">
    <avue-crud
      ref="crudRef"
      v-model="form"
      :permission="permission"
      :option="option"
      v-model:page="page"
      :data="data"
      :table-loading="loading"
      @row-save="handleSave"
      @row-update="handleUpdate"
      @row-del="handleDelete"
      @refresh-change="loadData"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #menu="{ row }">
        <el-button type="primary" text size="small" @click="showDictItems(row)">
          字典项
        </el-button>
        <el-button type="primary" text size="small" v-if="permission.editBtn" @click="handleEdit(row)">
          编辑
        </el-button>
        <el-button type="danger" text size="small" v-if="permission.delBtn" @click="handleDel(row)">
          删除
        </el-button>
      </template>
    </avue-crud>

    <!-- 字典项弹窗 -->
    <el-dialog v-model="dictItemVisible" :title="`字典项管理 - ${currentDict?.name}`" width="900px">
      <dict-item v-if="dictItemVisible" :dict-id="currentDict?.id" />
    </el-dialog>
  </div>
</template>

<script setup lang="ts" name="dict">
import { computed, ref, reactive, onMounted } from 'vue'
import { hasPermission, CrudApi } from '@daas-fe/core'
import DictItem from './dictItem.vue'
import useOption from './option'

const resource = 'dict'
const permission = computed(() => ({
  viewBtn: hasPermission(`${resource}:view`),
  editBtn: hasPermission(`${resource}:update`),
  addBtn: hasPermission(`${resource}:create`),
  delBtn: hasPermission(`${resource}:delete`)
}))

const crudRef = ref()
const loading = ref(false)
const data = ref<any[]>([])
const form = ref({})
const page = reactive({
  current: 1,
  size: 10,
  total: 0
})

const option = computed(() => useOption())

const dictApi = new CrudApi({ resource: '/api/foundation/mgmt/dict' })

// 字典项弹窗
const dictItemVisible = ref(false)
const currentDict = ref<any>(null)

const showDictItems = (row: any) => {
  currentDict.value = row
  dictItemVisible.value = true
}

const handleEdit = (row: any) => {
  crudRef.value?.rowEdit(row, -1)
}

const handleDel = (row: any) => {
  crudRef.value?.rowDel(row)
}

const loadData = async () => {
  loading.value = true
  try {
    const result = await dictApi.page({
      current: page.current,
      size: page.size
    })
    data.value = result.records || []
    page.total = result.total || 0
  } catch (error) {
    console.error('加载字典列表失败:', error)
  } finally {
    loading.value = false
  }
}

const handleSave = async (row: any, done: any, loadingFn: any) => {
  try {
    await dictApi.add(row)
    done()
    loadData()
  } catch (error) {
    loadingFn()
    console.error('保存失败:', error)
  }
}

const handleUpdate = async (row: any, _index: any, done: any, loadingFn: any) => {
  try {
    await dictApi.update(row)
    done()
    loadData()
  } catch (error) {
    loadingFn()
    console.error('更新失败:', error)
  }
}

const handleDelete = async (row: any) => {
  try {
    await dictApi.delete(row.id)
    loadData()
  } catch (error) {
    console.error('删除失败:', error)
  }
}

const handleSizeChange = (val: number) => {
  page.size = val
  page.current = 1
  loadData()
}

const handleCurrentChange = (val: number) => {
  page.current = val
  loadData()
}

onMounted(() => {
  if (permission.value.viewBtn) {
    loadData()
  }
})
</script>

<style scoped>
.dict-list {
  padding: 20px;
}
</style>