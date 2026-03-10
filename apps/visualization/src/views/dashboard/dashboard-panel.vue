<template>
  <div class="dashboard-panel">
    <el-input v-model="filterText" placeholder="输入关键字进行过滤" size="small" style="margin-bottom: 10px" />
    <el-tree
      ref="treeRef"
      :data="list"
      node-key="id"
      :filter-node-method="filterNode"
      default-expand-all
      :expand-on-click-node="false"
      :props="{ children: 'children', label: 'label' }"
    >
      <template #default="{ node, data }">
        <div class="custom-tree-node">
          <span>{{ node.label }}</span>
          <span v-if="data.nodeType !== 'folder'" class="btn">
            <el-button size="small" @click="confirm(data)">确定</el-button>
          </span>
        </div>
      </template>
    </el-tree>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { DataEaseApi } from '@/api'

const emit = defineEmits<{
  (e: 'select-panel', data: any): void
}>()

const dataEaseApi = new DataEaseApi()
const treeRef = ref()
const filterText = ref('')
const list = ref<any[]>([])

const filterNode = (value: string, data: any) => {
  if (!value) return true
  return data.label?.indexOf(value) !== -1
}

const confirm = (data: any) => {
  emit('select-panel', data)
}

watch(filterText, (val) => {
  treeRef.value?.filter(val)
})

onMounted(async () => {
  try {
    const result = await dataEaseApi.listPanel()
    list.value = result || []
  } catch (error) {
    console.error('加载DataEase看板列表失败:', error)
  }
})
</script>

<style scoped lang="scss">
.dashboard-panel {
  height: calc(100vh - 400px);
  overflow-y: auto;
}

.custom-tree-node {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding-right: 8px;

  .btn {
    margin-left: 10px;
  }
}
</style>