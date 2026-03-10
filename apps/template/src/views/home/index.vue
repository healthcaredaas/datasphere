<template>
  <div class="home-page">
    <el-result
      icon="success"
      title="微应用模板"
      sub-title="这是一个微应用开发模板，您可以基于此模板快速开发新的子应用"
    >
      <template #extra>
        <el-button type="primary" @click="handleStart">开始开发</el-button>
      </template>
    </el-result>
  </div>
</template>

<script setup lang="ts">
import { ElMessage } from 'element-plus'

const handleStart = () => {
  ElMessage.success('开始开发您的应用吧！')
}
</script>

<style scoped>
.home-page {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  padding: 20px;
}
</style>