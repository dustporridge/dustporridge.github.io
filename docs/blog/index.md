---
layout: doc
aside: false
title: 博客
description: 全部文章列表，按发布时间倒序排列。
excerpt: false
---

<script setup>
import posts from './posts.data.json'
</script>

共 {{ posts.length }} 篇文章。

<div class="post-list">
  <a v-for="post in posts" :key="post.link" :href="post.link" class="post-item">
    <div class="post-item-header">
      <h2 class="post-item-title">{{ post.title }}</h2>
      <time class="post-item-date">{{ post.date.slice(0, 10) }}</time>
    </div>
    <p v-if="post.description" class="post-item-desc">{{ post.description }}</p>
    <div v-if="post.tags?.length" class="post-item-tags">
      <span v-for="tag in post.tags" :key="tag" class="post-item-tag">#{{ tag }}</span>
    </div>
  </a>
</div>

<style scoped>
.post-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 32px;
}

.post-item {
  display: block;
  padding: 20px 24px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  background-color: var(--vp-c-bg-soft);
  transition: border-color 0.25s, background-color 0.25s, transform 0.25s;
}

.post-item:hover {
  border-color: var(--vp-c-brand-1);
  background-color: var(--vp-c-bg-elv);
  transform: translateY(-2px);
}

.post-item-header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 16px;
}

.post-item-title {
  margin: 0;
  font-size: 18px;
  line-height: 1.4;
  font-weight: 600;
  color: var(--vp-c-text-1);
}

.post-item:hover .post-item-title {
  color: var(--vp-c-brand-1);
}

.post-item-date {
  flex-shrink: 0;
  font-size: 13px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.post-item-desc {
  margin: 10px 0 0;
  font-size: 14px;
  line-height: 1.7;
  color: var(--vp-c-text-2);
}

.post-item-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}

.post-item-tag {
  font-size: 12px;
  color: var(--vp-c-text-3);
  background-color: var(--vp-c-default-soft);
  padding: 2px 8px;
  border-radius: 4px;
}

@media (max-width: 640px) {
  .post-item-header {
    flex-direction: column;
    gap: 6px;
  }
}
</style>
