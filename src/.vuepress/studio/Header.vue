<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted, watch, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useDarkmode } from "@theme-hope/modules/outlook/composables/index";
import Icon from "./Icon.vue";
import entries from "@temp/journal.js";
const links = [
  ["首页", "/"],
  ["文章", "/article/"],
  ["项目", "/projects.html"],
  ["说说", "/news/"],
  ["关于", "/intro.html"],
];
const route = useRoute(),
  router = useRouter();
const { status, isDarkmode } = useDarkmode();
const menu = ref(false),
  query = ref("");
const modal = ref<HTMLDialogElement>(),
  input = ref<HTMLInputElement>();
const active = computed(() => {
  const path = route.path;
  if (/^\/(blog|posts|tutorial|tag|category|timeline)\//.test(path))
    return "/article/";
  return path.startsWith("/news/") ? "/news/" : path;
});
const matches = computed(() =>
  entries
    .filter((item) =>
      [item.title, ...item.labels, item.summary]
        .join(" ")
        .toLowerCase()
        .includes(query.value.trim().toLowerCase()),
    )
    .slice(0, 8),
);
function open() {
  menu.value = false;
  query.value = "";
  modal.value?.showModal();
  nextTick(() => input.value?.focus());
}
function shortcuts(event: KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    if (!modal.value?.open) open();
  }
  if (event.key === "Escape") menu.value = false;
}
onMounted(() => window.addEventListener("keydown", shortcuts));
onUnmounted(() => window.removeEventListener("keydown", shortcuts));
watch(
  () => route.fullPath,
  () => {
    menu.value = false;
    modal.value?.close();
  },
);
</script>
<template>
  <header class="mast journal">
    <div class="wrap bar">
      <RouterLink class="brand" to="/" aria-label="ZiHao 首页">
        <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
          <path
            fill="currentColor"
            d="M6 4h25L8 28H0L17 10H1zM17 22h14l-5 6H11z"
          /></svg
        >ZiHao
      </RouterLink>
      <nav :class="{ expanded: menu }" aria-label="主导航">
        <RouterLink
          v-for="[label, to] of links"
          :to="to"
          :key="to"
          :class="{ current: active === to }"
          @click="menu = false"
          >{{ label }}</RouterLink
        >
      </nav>
      <div class="tools">
        <button aria-label="搜索文章" class="find" @click="open">
          <Icon name="search" /><kbd>⌘ K</kbd>
        </button>
        <button
          :aria-label="isDarkmode ? '切换到浅色' : '切换到深色'"
          @click="status = isDarkmode ? 'light' : 'dark'"
        >
          <Icon :name="isDarkmode ? 'sun' : 'moon'" />
        </button>
        <button
          class="hamburger"
          aria-label="导航菜单"
          :aria-expanded="menu"
          @click="menu = !menu"
        >
          <Icon :name="menu ? 'close' : 'menu'" />
        </button>
      </div>
    </div>
    <dialog ref="modal" aria-label="搜索文章" @click.self="modal.close()">
      <div class="query">
        <Icon name="search" /><input
          aria-label="搜索文章"
          placeholder="搜索文章、标签或摘要"
          ref="input"
          v-model="query"
          @keydown.enter="
            matches.length && (router.push(matches[0].path), modal.close())
          "
        /><button aria-label="关闭搜索" @click="modal.close()">
          <Icon name="close" />
        </button>
      </div>
      <div class="hits">
        <RouterLink
          v-for="post in matches"
          :key="post.path"
          :to="post.path"
          @click="modal.close()"
          >{{ post.title }}<Icon name="arrow"
        /></RouterLink>
        <p v-if="!matches.length">没有匹配的文章，试试 Vue 或 JavaScript。</p>
      </div>
    </dialog>
  </header>
</template>
