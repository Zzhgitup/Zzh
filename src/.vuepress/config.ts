import { googleAnalyticsPlugin } from "@vuepress/plugin-google-analytics";
import { journalIndex } from "./studio/journalIndex";
import { getDirname, path } from "@vuepress/utils";
import { defineUserConfig, viteBundler } from "vuepress";
import theme from "./theme.js";
import { shikiPlugin } from "@vuepress/plugin-shiki";

const __dirname = getDirname(import.meta.url);
export default defineUserConfig({
  base: process.env.PAGES_BASE === "true" ? "/Zzh/" : "/",
  lang: "zh-CN",
  head: [
    [
      "link",
      {
        rel: "icon",
        href: process.env.PAGES_BASE === "true" ? "/Zzh/mark.svg" : "/mark.svg",
      },
    ],
    ["meta", { name: "referrer", content: "no-referrer" }],
  ],
  locales: {
    "/": {
      lang: "zh-CN",
      title: "ZiHao Blog",
      description: "子豪的博客",
    },
  },
  alias: {
    "@MyLink": path.resolve(__dirname, "./components/Mylink.vue"),
    "@MyCoverLink": path.resolve(__dirname, "./components/MyCoverLink.vue"),
    "@Design": path.resolve(__dirname, "./data/design.ts"),
    "@Api": path.resolve(__dirname, "./data/api.ts"),
  },

  theme: theme,

  port: 9527,

  bundler: viteBundler({
    viteOptions: {
      server: {
        proxy: {
          "/bing": {
            target: "https://cn.bing.com",
            changeOrigin: true,
            rewrite: (path) => path.replace(/^\/bing/, ""),
          },
        },
      },
    },
    // vuePluginOptions: {},
  }),

  plugins: [
    // 代码高亮
    shikiPlugin({
      theme: "one-dark-pro",
    }),
    journalIndex,
    ...(process.env.PAGES_BASE === "true"
      ? [googleAnalyticsPlugin({ id: "G-R1WPVQFH8L" })]
      : []),
  ],
  shouldPrefetch: false,
});
