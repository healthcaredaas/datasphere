<template>
  <div class="prompt-config">
    <el-tabs v-model="activeTab" type="border-card">
      <el-tab-pane label="系统提示词" name="system">
        <div class="config-section">
          <div class="section-header">
            <span>系统提示词配置</span>
            <el-button type="primary" size="small" @click="saveSystemPrompt">保存</el-button>
          </div>
          <el-input
            v-model="systemPrompt"
            type="textarea"
            :rows="15"
            placeholder="请输入系统提示词..."
          />
          <div class="section-tips">
            <p>提示：系统提示词用于定义AI助手的角色和行为规范。</p>
            <p>可用变量：{tools} - 工具列表描述</p>
          </div>
        </div>
      </el-tab-pane>

      <el-tab-pane label="提示词模板" name="templates">
        <div class="config-section">
          <div class="section-header">
            <span>提示词模板管理</span>
            <el-button type="primary" size="small" @click="showTemplateDialog()">
              新增模板
            </el-button>
          </div>
          <el-table :data="templates" border stripe>
            <el-table-column prop="name" label="模板名称" width="200" />
            <el-table-column prop="category" label="分类" width="120" />
            <el-table-column prop="description" label="描述" />
            <el-table-column label="操作" width="150" fixed="right">
              <template #default="{ row }">
                <el-button text size="small" @click="showTemplateDialog(row)">编辑</el-button>
                <el-button text size="small" type="danger" @click="deleteTemplate(row)">删除</el-button>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </el-tab-pane>

      <el-tab-pane label="工具配置" name="tools">
        <div class="config-section">
          <div class="section-header">
            <span>工具参数配置</span>
          </div>
          <el-form label-width="150px">
            <el-form-item label="SQL执行超时">
              <el-input-number v-model="toolConfig.sqlTimeout" :min="5" :max="300" />
              <span class="form-tip">秒</span>
            </el-form-item>
            <el-form-item label="SQL最大返回行数">
              <el-input-number v-model="toolConfig.sqlMaxRows" :min="100" :max="100000" :step="1000" />
              <span class="form-tip">行</span>
            </el-form-item>
            <el-form-item label="工具执行超时">
              <el-input-number v-model="toolConfig.toolTimeout" :min="10" :max="300" />
              <span class="form-tip">秒</span>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveToolConfig">保存配置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>

      <el-tab-pane label="高级配置" name="advanced">
        <div class="config-section">
          <div class="section-header">
            <span>高级配置</span>
          </div>
          <el-form label-width="180px">
            <el-form-item label="最大历史消息数">
              <el-input-number v-model="advancedConfig.maxHistoryMessages" :min="5" :max="50" />
              <span class="form-tip">条</span>
            </el-form-item>
            <el-form-item label="流式响应超时">
              <el-input-number v-model="advancedConfig.streamTimeout" :min="30" :max="300" />
              <span class="form-tip">秒</span>
            </el-form-item>
            <el-form-item label="每分钟最大请求数">
              <el-input-number v-model="advancedConfig.rateLimitPerMinute" :min="10" :max="1000" />
              <span class="form-tip">次</span>
            </el-form-item>
            <el-form-item label="启用审计日志">
              <el-switch v-model="advancedConfig.enableAuditLog" />
            </el-form-item>
            <el-form-item label="启用Token统计">
              <el-switch v-model="advancedConfig.enableTokenStats" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveAdvancedConfig">保存配置</el-button>
            </el-form-item>
          </el-form>
        </div>
      </el-tab-pane>
    </el-tabs>

    <!-- 模板编辑对话框 -->
    <el-dialog v-model="templateDialogVisible" :title="editingTemplate ? '编辑模板' : '新增模板'" width="600px">
      <el-form :model="templateForm" label-width="100px">
        <el-form-item label="模板名称" required>
          <el-input v-model="templateForm.name" placeholder="请输入模板名称" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="templateForm.category" placeholder="请选择分类">
            <el-option label="SQL生成" value="sql" />
            <el-option label="数据集成" value="integration" />
            <el-option label="数据质量" value="quality" />
            <el-option label="元数据查询" value="metadata" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="templateForm.description" type="textarea" :rows="2" />
        </el-form-item>
        <el-form-item label="提示词内容" required>
          <el-input v-model="templateForm.content" type="textarea" :rows="10" placeholder="请输入提示词模板内容" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="templateDialogVisible = false">取消</el-button>
        <el-button type="primary" @click="saveTemplate">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const activeTab = ref('system')

// 系统提示词
const systemPrompt = ref(`你是DataSphere数据中台的AI助手，专注于帮助用户完成数据治理任务。

你的核心能力包括：
1. 数据查询：将自然语言转换为SQL查询
2. 数据集成：配置数据同步管道
3. 数据质量：生成数据质量检测规则
4. 元数据查询：查询数据源、表、字段信息
5. 问题诊断：分析数据问题并给出解决方案

当用户提出需求时，请：
1. 理解用户意图
2. 如需调用工具，使用function calling格式
3. 清晰展示执行结果
4. 提供专业建议

可用工具：
{tools}`)

// 提示词模板
const templates = ref([
  { id: '1', name: 'SQL生成模板', category: 'sql', description: '用于生成SQL查询语句', content: '' },
  { id: '2', name: '数据质量规则模板', category: 'quality', description: '用于生成数据质量规则', content: '' },
  { id: '3', name: '数据管道配置模板', category: 'integration', description: '用于生成数据集成配置', content: '' }
])

// 工具配置
const toolConfig = reactive({
  sqlTimeout: 30,
  sqlMaxRows: 10000,
  toolTimeout: 60
})

// 高级配置
const advancedConfig = reactive({
  maxHistoryMessages: 20,
  streamTimeout: 60,
  rateLimitPerMinute: 100,
  enableAuditLog: true,
  enableTokenStats: true
})

// 模板编辑
const templateDialogVisible = ref(false)
const editingTemplate = ref<any>(null)
const templateForm = reactive({
  name: '',
  category: '',
  description: '',
  content: ''
})

const saveSystemPrompt = () => {
  ElMessage.success('系统提示词保存成功')
}

const showTemplateDialog = (template?: any) => {
  if (template) {
    editingTemplate.value = template
    Object.assign(templateForm, template)
  } else {
    editingTemplate.value = null
    Object.assign(templateForm, { name: '', category: '', description: '', content: '' })
  }
  templateDialogVisible.value = true
}

const saveTemplate = () => {
  if (!templateForm.name || !templateForm.content) {
    ElMessage.warning('请填写模板名称和内容')
    return
  }

  if (editingTemplate.value) {
    Object.assign(editingTemplate.value, templateForm)
  } else {
    templates.value.push({ id: Date.now().toString(), ...templateForm })
  }

  templateDialogVisible.value = false
  ElMessage.success('保存成功')
}

const deleteTemplate = (template: any) => {
  ElMessageBox.confirm('确定删除该模板吗？', '提示', { type: 'warning' })
    .then(() => {
      templates.value = templates.value.filter(t => t.id !== template.id)
      ElMessage.success('删除成功')
    })
    .catch(() => {})
}

const saveToolConfig = () => {
  ElMessage.success('工具配置保存成功')
}

const saveAdvancedConfig = () => {
  ElMessage.success('高级配置保存成功')
}

onMounted(() => {
  // 加载配置
})
</script>

<style scoped>
.prompt-config {
  padding: 20px;
  background: #fff;
  height: 100%;
  box-sizing: border-box;
}

.config-section {
  padding: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  font-weight: 600;
  font-size: 16px;
}

.section-tips {
  margin-top: 12px;
  font-size: 12px;
  color: #909399;
}

.section-tips p {
  margin: 4px 0;
}

.form-tip {
  margin-left: 8px;
  color: #909399;
  font-size: 12px;
}
</style>