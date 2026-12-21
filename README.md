基于`vuepress2.x`和`vuepress-theme-hope`开发，最大限度利用 vite 的打包速度，基于 TypeScript 使用 vue3 编写组件

## 框架支持

[vuepress2.x](https://v2.vuepress.vuejs.org/zh/)

## 主题支持

[vuepress-theme-hope](https://theme-hope.vuejs.press/zh/)

## ZiHao 设计分支

使用 Node.js 24 和 Yarn Classic 1.22.22。项目沿用 VuePress 2 beta.66 与 Theme Hope beta.234。

```sh
npx yarn@1.22.22 install --frozen-lockfile
npm run dev
```

- `npm run docs:build` 在 `src/.vuepress/dist` 输出根目录预览，不启用 Google Analytics 和 PWA。
- `PAGES_BASE=true npm run docs:build` 输出适用于 GitHub Pages 的 `/Zzh/` 版本，会启用现有的统计和 PWA 配置。构建本身不会发布站点。
- 在 `src/blog`、`src/posts` 或 `src/tutorial` 下添加带有标题和日期的 Markdown 文件，重新构建即可更新搜索索引。首页按日期显示最近五篇。文章封面和项目列表位于 `src/.vuepress/studio/Studio.vue`。
- 旧的 `news.html` 及两篇迁移过的算法笔记通过 `studio/journalIndex.ts` 生成跳转。已从 main 删除的四篇旧模板文章不在构建中。
