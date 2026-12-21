<script setup lang="ts">
import { usePageData } from "@vuepress/client";
import CommonWrapper from "@theme-hope/components/CommonWrapper";
import NormalPage from "@theme-hope/components/NormalPage";
import Footer from "../../studio/Footer.vue";
const page = usePageData();
</script>
<template>
  <CommonWrapper no-sidebar>
    <NormalPage :key="page.path" />
    <Footer />
  </CommonWrapper>
</template>
