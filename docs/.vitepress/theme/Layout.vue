<template>
  <div class="layout-container">
    <NotFound v-if="page.isNotFound" />
    <DefaultLayout v-else />
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import DefaultTheme from 'vitepress/theme'
import NotFound from './NotFound.vue'
import { useData } from 'vitepress'

// 获取默认主题的 Layout 组件
const DefaultLayout = DefaultTheme.Layout

// 获取页面数据
const { page } = useData()
</script>

<style scoped>
.layout-container {
  min-height: 100vh;
}
</style>