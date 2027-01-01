<script setup>
import DefaultTheme from 'vitepress/theme'
import Giscus from '@giscus/vue'
import { useData } from 'vitepress'
import LatestPosts from './components/LatestPosts.vue'

const { Layout } = DefaultTheme
const { page, isDark } = useData()
</script>

<template>
  <Layout>
    <template #home-features-after>
      <LatestPosts />
    </template>

    <!-- doc-after 插槽：渲染在每篇 Markdown 文档正文的最下方 -->
    <template #doc-after>
      <div style="margin-top: 2rem;">
        <Giscus
          :key="page.filePath"
          repo="HHU-ACM/community"
          repo-id="R_kgDOWpunSg"
          category="General"
          category-id="DIC_kwDOWpunSs4DO4-0"
          mapping="pathname"
          strict="0"
          reactions-enabled="1"
          emit-metadata="0"
          input-position="top"
          :theme="isDark ? 'dark' : 'light'"
          lang="zh-CN"
        />
      </div>
    </template>
  </Layout>
</template>

