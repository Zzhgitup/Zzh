<script setup lang="ts">
import { withBase } from "@vuepress/client";
</script>
<template>
  <footer class="journal wrap end">
    <span>© {{ new Date().getFullYear() }} ZiHao</span>
    <div>
      <RouterLink to="/site/">收藏</RouterLink
      ><RouterLink to="/friend.html">友链</RouterLink
      ><RouterLink to="/visitorsbook.html">留言板</RouterLink
      ><a :href="withBase('/rss.xml')">RSS</a>
    </div>
  </footer>
</template>
