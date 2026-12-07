---
title: 文章
---

<script setup lang="ts">
import { data as posts } from './posts.data'
import { withBase } from 'vitepress/client'
</script>

# 文章

这里记录技术学习、项目实践和日常思考。点击文章卡片可以展开摘要，再进入完整文章。

<div v-if="posts.length" class="post-list">
  <details v-for="post in posts" :key="post.url" class="post-card">
    <summary class="post-card__summary">
      <span class="post-card__main">
        <span class="post-card__title">{{ post.title }}</span>
        <span v-if="post.date" class="post-card__date">{{ post.date }}</span>
      </span>
      <span class="post-card__toggle" aria-hidden="true"></span>
    </summary>
    <div class="post-card__body">
      <p v-if="post.description" class="post-card__description">{{ post.description }}</p>
      <a class="post-card__link" :href="withBase(post.url)">阅读全文 <span aria-hidden="true">→</span></a>
    </div>
  </details>
</div>

<div v-else class="post-empty">
  还没有文章，欢迎写下第一篇。
</div>
