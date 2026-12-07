<script setup lang="ts">
import { data as posts } from './posts.data'
import { withBase } from 'vitepress/client'
</script>

# 文章

这里记录技术学习、项目实践和日常思考。

<div v-if="posts.length">
  <div v-for="post in posts" :key="post.url" class="post-entry">
    <p><a :href="withBase(post.url)"><strong>{{ post.title }}</strong></a></p>
    <p v-if="post.date"><small>{{ post.date }}</small></p>
    <p v-if="post.description">{{ post.description }}</p>
  </div>
</div>
<div v-else>
  还没有文章，欢迎写下第一篇。
</div>
