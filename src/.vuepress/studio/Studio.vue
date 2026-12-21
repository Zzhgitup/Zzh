<script setup lang="ts">
import { computed, ref } from "vue";
import { withBase, usePageData } from "@vuepress/client";
import Header from "./Header.vue";
import Footer from "./Footer.vue";
import Icon from "./Icon.vue";
import Terrain from "./Terrain.vue";
import entries from "@temp/journal.js";
const page = usePageData();
const home = computed(() => page.value.path === "/");
const projects = [
  [
    "ZiHao Blog",
    "VuePress · TypeScript",
    "你正在浏览的个人博客，记录开发笔记和日常想法。",
    "Zzh",
  ],
  [
    "React Music",
    "React 18",
    "用 React 搭建的音乐播放网站，复现网易云音乐的界面与交互。",
    "react_music",
  ],
  [
    "Vite Bill",
    "React · Vite · Node.js",
    "用来记录日常收支的全栈记账本。",
    "vite-bill",
  ],
];
const covers = [
  [
    "gpt-6-3-astra",
    "AI",
    "从一个真实的 404 问题出发，聊聊 Astra 的推理、多模态能力与 API 成本。",
    "astra.webp",
  ],
  [
    "async-await",
    "JavaScript",
    "从 Generator 和 Promise 出发，一步步实现 async 与 await 的执行过程。",
    "javascript.svg",
  ],
  [
    "排序算法",
    "算法",
    "从数组的拆分与合并开始，用 JavaScript 实现排序算法。",
    "sort.svg",
  ],
  [
    "数字转罗马数字",
    "算法",
    "用贪心策略处理罗马数字中的特殊组合，理清从整数到字符的转换。",
    "roman.svg",
  ],
  [
    "桥接原生",
    "React Native",
    "探索 React Native 中 JavaScript 与原生模块之间的通信。",
    "react.svg",
  ],
];
const posts = entries.map((item) => {
  const cover = covers.find(([key]) =>
    decodeURIComponent(item.path).includes(key),
  );
  const label =
    cover?.[1] ||
    item.labels.find((t) => !["前端", "记录", "技术实践 -"].includes(t)) ||
    "开发笔记";
  return {
    ...item,
    label,
    summary: cover?.[2] || item.summary,
    art: cover?.[3],
  };
});
const filter = ref("全部");
const options = ["全部", ...new Set(posts.map((p) => p.label))];
const visible = computed(() =>
  home.value
    ? posts.slice(0, 5)
    : posts.filter((p) => filter.value === "全部" || filter.value === p.label),
);
</script>
<template>
  <div class="journal">
    <Header />
    <main id="main-content" class="wrap">
      <section v-if="home" class="hero">
        <Terrain />
        <div class="hello">
          <h1>Hi, I’m ZiHao<span>.</span></h1>
          <p>
            一名前端开发者，热爱技术与设计。<br />在这里记录我的开发实践、AI
            探索与生活随想。
          </p>
          <div class="buttons">
            <a class="solid" href="#latest">阅读文章 <Icon name="down" /></a>
            <a
              href="https://github.com/Zzhgitup"
              target="_blank"
              rel="noopener noreferrer"
              ><Icon name="github" /> GitHub <Icon name="up"
            /></a>
          </div>
        </div>
      </section>
      <section v-if="page.path === '/projects.html'" class="collection">
        <h1>项目</h1>
        <a
          class="row"
          v-for="[name, tech, summary, repo] of projects"
          :key="repo"
          :href="'https://github.com/Zzhgitup/' + repo"
          target="_blank"
          rel="noopener noreferrer"
        >
          <div class="copy">
            <small>{{ tech }}</small>
            <h2>{{ name }}</h2>
            <p>{{ summary }}</p>
          </div>
          <Icon name="up" />
        </a>
      </section>
      <section v-else id="latest" :class="{ collection: !home }">
        <div class="section-head" v-if="home">
          <h2>最新文章</h2>
          <RouterLink to="/article/">全部文章 <Icon name="arrow" /></RouterLink>
        </div>
        <template v-else>
          <h1>全部文章</h1>
          <div class="filters">
            <select v-model="filter" aria-label="筛选文章">
              <option v-for="option in options" :key="option" :value="option">
                {{ option === "全部" ? "所有主题" : option }}
              </option>
            </select>
            <span>{{ visible.length }} 篇</span>
            <RouterLink to="/timeline/">时间轴</RouterLink>
            <RouterLink to="/tag/">标签</RouterLink>
            <RouterLink to="/category/">分类</RouterLink>
          </div>
        </template>
        <RouterLink
          class="row"
          v-for="post of visible"
          :key="post.path"
          :to="post.path"
        >
          <img
            v-if="post.art"
            class="thumb"
            :src="withBase('/assets/' + post.art)"
            alt=""
          />
          <div class="copy">
            <small
              ><time>{{ post.date.replaceAll("-", ".") }}</time
              ><span>{{ post.label }}</span></small
            >
            <h3>
              {{
                post.title === "实现async-await"
                  ? "手写实现 async / await"
                  : post.title
              }}
            </h3>
            <p v-if="post.summary">{{ post.summary }}</p>
          </div>
          <Icon name="up" />
        </RouterLink>
        <RouterLink v-if="home" class="more" to="/article/"
          >查看全部 {{ posts.length }} 篇文章 <Icon name="arrow"
        /></RouterLink>
      </section>
    </main>
    <Footer />
  </div>
</template>
