import { createContentLoader } from 'vitepress'

export default createContentLoader('posts/*.md', {
  excerpt: true,
  transform(raw) {
    return raw
      .map(({ url, frontmatter, excerpt }) => ({
        url,
        title: frontmatter.title || '未命名文章',
        date: frontmatter.date || '',
        description: frontmatter.description || excerpt || ''
      }))
      .sort((a, b) => String(b.date).localeCompare(String(a.date)))
  }
})
