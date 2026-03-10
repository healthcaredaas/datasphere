<template>
  <div v-if="data.length">
    <el-input
      placeholder="输入关键字进行过滤"
      v-model="filterText"
      style="margin-bottom: 10px"
    />
    <el-tree
      ref="treeRef"
      :data="data"
      show-checkbox
      default-expand-all
      node-key="id"
      :default-checked-keys="resourceIds"
      :filter-node-method="filterNode"
      :check-strictly="true"
      @check-change="currentCheckChange"
    >
      <template #default="{ data }">
        <span class="tree-node-label">
          <el-tag size="small" :type="getResourceTypeTag(data.resourceType)">
            {{ getResourceTypeName(data.resourceType) }}
          </el-tag>
          <span style="margin-left: 10px">{{ data.resourceName }}</span>
        </span>
      </template>
    </el-tree>
  </div>
  <el-empty v-else description="该应用暂无可用资源" />
</template>

<script setup lang="ts" name="roleResource">
import { ref, watch } from 'vue'
import { ResourceApi } from '@/api'
import { getResourceTypeTag, getResourceTypeName } from '@/utils/resource'

const props = defineProps({
  app: {
    type: Object,
    default: () => ({})
  },
  resourceIds: {
    type: Array,
    default: () => []
  }
})

const emit = defineEmits(['resourceChange'])

const filterText = ref('')
const data = ref<any[]>([])
const treeRef = ref()

const resourceApi = new ResourceApi()

const filterNode = (value: string, data: any) => {
  if (!value) return true
  return data.resourceName.indexOf(value) !== -1
}

watch(
  () => props.app,
  (val) => {
    if (val?.id) {
      loadResources(val.id)
    }
  },
  { immediate: true }
)

watch(filterText, (val) => {
  treeRef.value?.filter(val)
})

const currentCheckChange = (node: any, checked: boolean) => {
  const resourceIds = [...props.resourceIds] as string[]

  if (checked) {
    if (!resourceIds.includes(node.id)) {
      resourceIds.push(node.id)
    }
  } else {
    const index = resourceIds.indexOf(node.id)
    if (index !== -1) {
      resourceIds.splice(index, 1)
    }
  }

  emit('resourceChange', resourceIds)
}

const loadResources = async (appId: string) => {
  try {
    const result = await resourceApi.getAppResources(appId)
    data.value = result || []
  } catch (error) {
    console.error('加载资源失败:', error)
    data.value = []
  }
}
</script>

<style scoped lang="scss">
.tree-node-label {
  display: flex;
  align-items: center;
}
</style>