<script setup lang="ts">
import { data as posts } from '../../data/discussions.data.mts'

const discussionsUrl = 'https://github.com/HHU-ACM/community/discussions'

function formatDate(value: string): string {
  return new Date(value).toLocaleDateString('zh-CN', {
    timeZone: 'Asia/Shanghai',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  })
}
</script>

<template>
  <section class="latest-posts" aria-labelledby="latest-posts-heading">
    <h2 id="latest-posts-heading">最新讨论</h2>
    <p v-if="!posts.length" class="latest-posts-empty">
      还没有帖子，<a :href="discussionsUrl" target="_blank" rel="noopener">去讨论区</a>发第一帖吧。
    </p>
    <ul v-else class="latest-posts-list">
      <li v-for="post in posts" :key="post.url" class="latest-posts-item">
        <a class="latest-posts-title" :href="post.url" target="_blank" rel="noopener">{{ post.title }}</a>
        <div class="latest-posts-meta">
          <span>{{ post.category }}</span> · <span>{{ post.author }}</span> ·
          <time :datetime="post.createdAt">{{ formatDate(post.createdAt) }}</time> ·
          <span>{{ post.comments }} 条回复</span>
        </div>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.latest-posts {
  width: calc(100% - 48px);
  max-width: 688px;
  margin: 0 auto 64px;
  padding-top: 32px;
  border-top: 1px solid var(--vp-c-divider);
}

.latest-posts h2 {
  margin: 0 0 20px;
  color: var(--vp-c-text-1);
  font-size: 24px;
  line-height: 32px;
  font-weight: 600;
}

.latest-posts-empty,
.latest-posts-list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.latest-posts-empty {
  padding: 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-2);
}

.latest-posts-item {
  padding: 18px 20px;
  margin-bottom: 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background: var(--vp-c-bg-soft);
}

.latest-posts-title {
  display: block;
  margin-bottom: 8px;
  color: var(--vp-c-text-1);
  font-size: 16px;
  line-height: 24px;
  font-weight: 600;
  overflow-wrap: anywhere;
}

.latest-posts-title:hover,
.latest-posts-empty a {
  color: var(--vp-c-brand-1);
}

.latest-posts-title:hover,
.latest-posts-empty a {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.latest-posts a:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 3px;
  border-radius: 2px;
}

.latest-posts-meta {
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 22px;
  overflow-wrap: anywhere;
}

@media (min-width: 768px) {
  .latest-posts {
    width: calc(100% - 128px);
    max-width: 688px;
  }
}

@media (min-width: 960px) {
  .latest-posts {
    max-width: 752px;
  }
}

@media (min-width: 1280px) {
  .latest-posts {
    max-width: 1152px;
  }
}
</style>
