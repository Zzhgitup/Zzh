<script setup lang="ts">
import { Content } from "@vuepress/client";
import { useDarkmode } from "@theme-hope/modules/outlook/composables/index";
import Header from "../../studio/Header.vue";
import Footer from "../../studio/Footer.vue";
import notes from "@temp/notes.js";
const { isDarkmode } = useDarkmode();
</script>
<template>
  <Header />
  <main class="journal wrap collection notes" id="main-content">
    <h1>说说</h1>
    <article v-for="note in notes" :key="note.key">
      <small
        ><time>{{ note.date }}</time
        ><span
          ><RouterLink :to="note.path">{{ note.title }}</RouterLink></span
        ></small
      >
      <Content :page-key="note.key" />
    </article>
    <CommentService :darkmode="isDarkmode" />
  </main>
  <Footer />
</template>
