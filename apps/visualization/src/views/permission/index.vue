<template>
  <div class="dashboard-permission">
    <el-container>
      <!-- 左侧：角色/用户选择 -->
      <el-aside width="280px" class="left-aside">
        <el-tabs v-model="permissionType" class="permission-tabs" @tab-change="handleTabChange">
          <el-tab-pane label="角色" name="1">
            <div class="list-container">
              <el-empty v-if="!roleList.length" :image-size="80" />
              <div v-else class="list-content">
                <div
                  v-for="item in roleList"
                  :key="item.id"
                  class="list-item"
                  :class="{ selected: selectedRole?.id === item.id }"
                  @click="selectRole(item)"
                >
                  <el-icon><User /></el-icon>
                  <span>{{ item.roleName }}</span>
                </div>
              </div>
            </div>
          </el-tab-pane>
          <el-tab-pane label="用户" name="2">
            <el-input
              v-model="userSearchKey"
              placeholder="输入姓名搜索"
              size="small"
              style="margin-bottom: 10px"
              @keyup.enter="searchUser"
            >
              <template #append>
                <el-button :icon="Search" @click="searchUser" />
              </template>
            </el-input>
            <div class="list-container">
              <el-empty v-if="!userList.length" :image-size="80" />
              <div v-else class="list-content">
                <div
                  v-for="item in userList"
                  :key="item.id"
                  class="list-item"
                  :class="{ selected: selectedUser?.id === item.id }"
                  @click="selectUser(item)"
                >
                  <el-icon><Avatar /></el-icon>
                  <span>{{ item.nickName }}（{{ item.username }}）</span>
                </div>
                <el-pagination
                  v-model:current-page="userPage.current"
                  :page-size="userPage.size"
                  layout="total, prev, pager, next"
                  :total="userPage.total"
                  small
                  @current-change="loadUserList"
                />
              </div>
            </div>
          </el-tab-pane>
        </el-tabs>
      </el-aside>

      <!-- 右侧：看板权限树 -->
      <el-main class="right-main">
        <el-card v-if="dashboardTree.length" class="tree-card">
          <el-tree
            ref="treeRef"
            :data="dashboardTree"
            show-checkbox
            node-key="id"
            default-expand-all
            :default-checked-keys="checkedKeys"
            :props="{ children: 'children', label: 'name' }"
          />
          <div v-if="canSave" class="save-btn">
            <el-button type="primary" :loading="saving" @click="savePermission">
              保存
            </el-button>
          </div>
        </el-card>
        <el-empty v-else description="暂无看板数据" />
      </el-main>
    </el-container>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, reactive, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { User, Avatar, Search } from '@element-plus/icons-vue'
import { CrudApi } from '@daas-fe/core'
import { DashboardApi, DashboardPermissionApi } from '@/api'

const dashboardApi = new DashboardApi()
const permissionApi = new DashboardPermissionApi()

// 角色列表
const roleList = ref<any[]>([])
const selectedRole = ref<any>(null)

// 用户列表
const userList = ref<any[]>([])
const selectedUser = ref<any>(null)
const userSearchKey = ref('')
const userPage = reactive({
  current: 1,
  size: 20,
  total: 0
})

// 权限类型：1-角色 2-用户
const permissionType = ref<'1' | '2'>('1')

// 看板树
const dashboardTree = ref<any[]>([])
const checkedKeys = ref<string[]>([])
const treeRef = ref()

// 保存状态
const saving = ref(false)

const canSave = computed(() => {
  return (permissionType.value === '1' && selectedRole.value) ||
         (permissionType.value === '2' && selectedUser.value)
})

// 加载角色列表
const loadRoleList = async () => {
  try {
    const roleApi = new CrudApi({ resource: '/api/foundation/rbac/role' })
    const result = await roleApi.list()
    roleList.value = result || []
  } catch (error) {
    console.error('加载角色列表失败:', error)
  }
}

// 加载用户列表
const loadUserList = async () => {
  try {
    const userApi = new CrudApi({ resource: '/api/foundation/rbac/user' })
    const result = await userApi.page({
      current: userPage.current,
      size: userPage.size,
      nickName: userSearchKey.value || undefined
    })
    userList.value = result.records || []
    userPage.total = result.total || 0
  } catch (error) {
    console.error('加载用户列表失败:', error)
  }
}

// 加载看板树
const loadDashboardTree = async () => {
  try {
    const result = await dashboardApi.tree()
    dashboardTree.value = result || []
  } catch (error) {
    console.error('加载看板树失败:', error)
  }
}

// 选择角色
const selectRole = async (role: any) => {
  selectedRole.value = role
  selectedUser.value = null
  checkedKeys.value = []
  try {
    const result = await permissionApi.getRolePermission(role.id)
    checkedKeys.value = (result || []).map((item: any) => item.dashboardId)
    treeRef.value?.setCheckedKeys(checkedKeys.value)
  } catch (error) {
    console.error('加载角色权限失败:', error)
  }
}

// 选择用户
const selectUser = async (user: any) => {
  selectedUser.value = user
  selectedRole.value = null
  checkedKeys.value = []
  try {
    const result = await permissionApi.getUserPermission(user.id)
    checkedKeys.value = (result || []).map((item: any) => item.dashboardId)
    treeRef.value?.setCheckedKeys(checkedKeys.value)
  } catch (error) {
    console.error('加载用户权限失败:', error)
  }
}

// 搜索用户
const searchUser = () => {
  userPage.current = 1
  loadUserList()
}

// 切换Tab
const handleTabChange = () => {
  selectedRole.value = null
  selectedUser.value = null
  checkedKeys.value = []
  treeRef.value?.setCheckedKeys([])
}

// 保存权限
const savePermission = async () => {
  const dashboardIds = treeRef.value?.getCheckedKeys() || []
  saving.value = true
  try {
    await permissionApi.batchSave({
      permissionType: permissionType.value,
      userId: permissionType.value === '2' ? selectedUser.value?.id : undefined,
      roleId: permissionType.value === '1' ? selectedRole.value?.id : undefined,
      dashboardIds: dashboardIds.filter((id: string) => id)
    })
    ElMessage.success('权限保存成功')
  } catch (error) {
    console.error('保存权限失败:', error)
    ElMessage.error('保存失败')
  } finally {
    saving.value = false
  }
}

onMounted(() => {
  loadRoleList()
  loadUserList()
  loadDashboardTree()
})
</script>

<style scoped lang="scss">
.dashboard-permission {
  height: 100%;
  padding: 20px;

  .el-container {
    height: 100%;
  }

  .left-aside {
    background: #fff;
    border-radius: 4px;
    margin-right: 10px;
  }

  .permission-tabs {
    height: 100%;

    :deep(.el-tabs__header) {
      margin-bottom: 0;
    }

    :deep(.el-tabs__nav) {
      width: 100%;

      .el-tabs__item {
        width: 50%;
        text-align: center;
      }
    }
  }

  .list-container {
    height: calc(100vh - 280px);
    overflow-y: auto;
    padding: 10px;
  }

  .list-content {
    .list-item {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 12px;
      border-radius: 4px;
      cursor: pointer;
      transition: background-color 0.2s;

      &:hover {
        background-color: var(--el-color-primary-light-9);
      }

      &.selected {
        background-color: var(--el-color-primary-light-8);
        color: var(--el-color-primary);
      }
    }
  }

  .right-main {
    background: #fff;
    border-radius: 4px;
    padding: 0;
  }

  .tree-card {
    height: 100%;

    :deep(.el-card__body) {
      height: 100%;
      display: flex;
      flex-direction: column;
    }
  }

  .save-btn {
    text-align: center;
    margin-top: 20px;
    padding-top: 20px;
    border-top: 1px solid var(--el-border-color-lighter);
  }
}
</style>