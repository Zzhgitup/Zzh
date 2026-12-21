import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { Plugin } from "@vuepress/core";

// Generate from public writing only. Keep private pages and code samples out of search.
export const journalIndex: Plugin = {
  name: "zihao-journal",
  async onGenerated(app) {
    // Existing bookmarks predate the switch to the algorithm notebook.
    const matrix = "剑指 Offer 29. 顺时针打印矩阵(JS版).html";
    const aliases = [
      ["news.html", "news/"],
      ["blog/学习笔记/栈结构_算法.html", "blog/算法笔记/栈结构算法.html"],
      ["blog/学习笔记/" + matrix, "blog/算法笔记/" + matrix],
    ];
    for (const [oldPath, newPath] of aliases) {
      const file = join(app.dir.dest(), oldPath);
      const url = encodeURI(app.options.base + newPath);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(
        file,
        `<!doctype html><html lang="zh-CN"><meta charset="utf-8"><meta http-equiv="refresh" content="0;url=${url}"><title>页面已迁移</title><a href="${url}">前往新地址</a></html>`,
      );
    }
  },
  async onPrepared(app) {
    const notes = app.pages
      .filter((p) => p.frontmatter.news === true)
      .map(({ key, path, title, frontmatter }) => ({
        key,
        path,
        title,
        date: new Date(String(frontmatter.date)).toISOString().slice(0, 10),
      }))
      .sort((a, b) => b.date.localeCompare(a.date));
    await app.writeTemp("notes.js", "export default " + JSON.stringify(notes));
    const entries = app.pages
      .flatMap((page) => {
        const { filePathRelative: file, frontmatter: fm, title, path } = page;
        if (
          !file ||
          !/^(blog|posts|tutorial)\//.test(file) ||
          /README\.md$/i.test(file) ||
          fm.article === false ||
          fm.index === false ||
          fm.draft ||
          !title
        )
          return [];
        const date = String(
          fm.date instanceof Date ? fm.date.toISOString() : fm.date || "",
        ).replace(/^(\d{4})-(\d+)-(\d+).*/, (_, y, m, d) =>
          [y, m.padStart(2, "0"), d.padStart(2, "0")].join("-"),
        );
        const labels = [fm.tag, fm.category].flat().filter(Boolean).map(String);
        const summary = String(fm.description || page.content)
          .replace(/^\r?\n?---[\s\S]*?\n---/, "")
          .replace(
            /```[\s\S]*?```|<!--[^]*?-->|<[^>]*>|!\[[^\]]*\]\([^)]*\)|^[:#>].*$/gm,
            "",
          )
          .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
          .replace(/[*`]/g, "")
          .replace(/\s+/g, " ")
          .trim()
          .slice(0, 105);
        return [
          {
            title,
            path,
            date: /^\d{4}-/.test(date) ? date : "",
            labels,
            summary,
          },
        ];
      })
      .sort(
        (a, b) => b.date.localeCompare(a.date) || a.path.localeCompare(b.path),
      );
    await app.writeTemp(
      "journal.js",
      "export default " + JSON.stringify(entries),
    );
  },
};
