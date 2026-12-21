import { defineClientConfig } from "@vuepress/client";
import Layout from "./theme/layouts/Layout.vue";
import News from "./theme/layouts/News.vue";
import Studio from "./studio/Studio.vue";
import Archive from "./studio/Archive.vue";

export default defineClientConfig({
  layouts: { Layout, News, Studio, BlogType: Archive },
});
