<script setup lang="ts">
import { usePageData } from "@vuepress/client";
import BlogType from "@theme-hope/modules/blog/layouts/BlogType";
import Studio from "./Studio.vue";
const page = usePageData();
</script>
<template>
  <Studio v-if="page.path === '/article/'" />
  <BlogType v-else />
</template>
