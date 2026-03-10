<template>
  <div class="usage-stats">
    <el-row :gutter="20">
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>今日用量</span>
            </div>
          </template>
          <div class="stat-value">{{ todayUsage.totalTokens?.toLocaleString() || 0 }}</div>
          <div class="stat-label">Token 总数</div>
          <el-divider />
          <el-row>
            <el-col :span="12">
              <div class="stat-item">
                <div class="stat-value-small">{{ todayUsage.inputTokens?.toLocaleString() || 0 }}</div>
                <div class="stat-label">输入 Token</div>
              </div>
            </el-col>
            <el-col :span="12">
              <div class="stat-item">
                <div class="stat-value-small">{{ todayUsage.outputTokens?.toLocaleString() || 0 }}</div>
                <div class="stat-label">输出 Token</div>
              </div>
            </el-col>
          </el-row>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>本月用量</span>
            </div>
          </template>
          <div class="stat-value">{{ monthUsage.totalTokens?.toLocaleString() || 0 }}</div>
          <div class="stat-label">Token 总数</div>
          <el-divider />
          <div class="stat-item">
            <div class="stat-value-small">¥{{ monthUsage.totalCost || '0.00' }}</div>
            <div class="stat-label">预估费用</div>
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <template #header>
            <div class="card-header">
              <span>请求数</span>
            </div>
          </template>
          <div class="stat-value">{{ todayUsage.requestCount?.toLocaleString() || 0 }}</div>
          <div class="stat-label">今日请求</div>
          <el-divider />
          <div class="stat-item">
            <div class="stat-value-small">{{ monthUsage.requestCount?.toLocaleString() || 0 }}</div>
            <div class="stat-label">本月请求</div>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-card shadow="hover" style="margin-top: 20px;">
      <template #header>
        <span>用量明细</span>
      </template>
      <avue-crud
        v-model:page="page"
        :data="usageData"
        :option="usageOption"
        :table-loading="loading"
        @size-change="handleSizeChange"
        @current-change="handleCurrentChange"
      />
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { usageApi } from '@/api'

const loading = ref(false)
const todayUsage = ref<any>({})
const monthUsage = ref<any>({})
const usageData = ref<any[]>([])
const page = reactive({ current: 1, size: 10, total: 0 })

const usageOption = ref({
  border: true,
  index: true,
  indexLabel: '序号',
  stripe: true,
  menu: false,
  column: [
    { label: '会话ID', prop: 'sessionId', overHidden: true },
    { label: '模型', prop: 'modelId' },
    { label: '输入Token', prop: 'inputTokens' },
    { label: '输出Token', prop: 'outputTokens' },
    { label: '总计Token', prop: 'totalTokens' },
    { label: '费用', prop: 'costAmount' },
    { label: '日期', prop: 'usageDate' }
  ]
})

const loadTodayUsage = async () => {
  try {
    const res = await usageApi.getUserDailyUsage('default')
    todayUsage.value = res.data || {}
  } catch (e) {
    console.error('加载今日用量失败', e)
  }
}

const loadMonthUsage = async () => {
  try {
    const now = new Date()
    const res = await usageApi.getTenantMonthlyUsage('default', now.getFullYear(), now.getMonth() + 1)
    monthUsage.value = res.data || {}
  } catch (e) {
    console.error('加载月用量失败', e)
  }
}

const loadUsageData = async () => {
  loading.value = true
  try {
    const res = await usageApi.getList({ current: page.current, size: page.size })
    usageData.value = res.data?.records || []
    page.total = res.data?.total || 0
  } catch (e) {
    console.error('加载用量明细失败', e)
  } finally {
    loading.value = false
  }
}

const handleSizeChange = (size: number) => {
  page.size = size
  loadUsageData()
}

const handleCurrentChange = (current: number) => {
  page.current = current
  loadUsageData()
}

onMounted(() => {
  loadTodayUsage()
  loadMonthUsage()
  loadUsageData()
})
</script>

<style scoped>
.usage-stats {
  padding: 20px;
}

.card-header {
  font-weight: 600;
}

.stat-value {
  font-size: 32px;
  font-weight: 700;
  color: #409eff;
}

.stat-value-small {
  font-size: 20px;
  font-weight: 600;
  color: #67c23a;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 8px;
}

.stat-item {
  text-align: center;
}
</style>