---
layout: doc
aside: false
title: 归档
description: 按年份归档的全部文章。
excerpt: false
---

<script setup>
import posts from '../blog/posts.data.json'

const grouped = posts.reduce((acc, post) => {
  const year = post.date ? post.date.slice(0, 4) : '未标注'
  ;(acc[year] ||= []).push(post)
  return acc
}, {})

const years = Object.keys(grouped).sort((a, b) => b.localeCompare(a))
</script>

共 {{ posts.length }} 篇文章。
<div v-for="year in years" :key="year" class="archive-group">
  <h2 class="archive-year">{{ year }}</h2>
  <ul class="archive-list">
    <li v-for="post in grouped[year]" :key="post.link" class="archive-item">
      <time class="archive-date">{{ post.date.slice(5, 10) }}</time>
      <a :href="post.link" class="archive-link">{{ post.title }}</a>
    </li>
  </ul>
</div>

<style scoped>
.archive-group {
  margin-top: 36px;
}

.archive-year {
  margin: 0 0 14px;
  font-size: 22px;
  font-weight: 700;
  color: var(--vp-c-brand-1);
  padding-bottom: 8px;
  border-bottom: 1px solid var(--vp-c-divider);
}

.archive-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.archive-item {
  display: flex;
  align-items: baseline;
  gap: 14px;
  padding: 7px 0;
}

.archive-date {
  flex-shrink: 0;
  width: 46px;
  font-size: 13px;
  color: var(--vp-c-text-3);
  font-variant-numeric: tabular-nums;
}

.archive-link {
  font-size: 15px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: color 0.2s;
}

.archive-link:hover {
  color: var(--vp-c-brand-1);
}
</style>
