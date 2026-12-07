# 随手记 · Daily Notes

基于 VitePress + Pages CMS + GitHub Pages 的个人技术博客。

## 本地运行

```bash
npm install
npm run docs:dev
```

## 构建

```bash
npm run docs:build
npm run docs:preview
```

## 写文章

文章放在 `docs/posts/`，每篇文章使用 Markdown。配置 Pages CMS 后，可以直接在手机浏览器中新增、编辑文章和上传图片。

## 部署

推送到 `main` 分支后，GitHub Actions 会自动构建并部署到 GitHub Pages。
