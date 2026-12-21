<script setup lang="ts">
const paths = {
  arrow: "M4 12h16m-7-7 7 7-7 7",
  up: "M5 19 19 5M6 5h13v13",
  down: "M12 4v16m-7-7 7 7 7-7",
  search: "M19 10.5a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM16.5 16.5 22 22",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0ZM12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
  moon: "M21 14A9.5 9.5 0 0 1 10 3a9.35 9.35 0 1 0 11 11Z",
  menu: "M3 7h18M3 17h18",
  close: "M5 5l14 14M19 5 5 19",
  clock: "M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 6v6l4 2",
  github:
    "M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.57v-2.3c-3.25.7-3.94-1.38-3.94-1.38-.54-1.35-1.31-1.71-1.31-1.71-1.07-.73.08-.72.08-.72 1.18.09 1.8 1.21 1.8 1.21 1.05 1.8 2.74 1.28 3.41.98.11-.76.41-1.28.75-1.57-2.6-.29-5.33-1.3-5.33-5.78 0-1.28.46-2.33 1.21-3.15-.12-.3-.53-1.49.12-3.1 0 0 .98-.32 3.22 1.2a11.35 11.35 0 0 1 5.86 0c2.24-1.52 3.22-1.2 3.22-1.2.65 1.61.24 2.8.12 3.1.75.82 1.21 1.87 1.21 3.15 0 4.49-2.74 5.48-5.35 5.77.42.36.8 1.08.8 2.18v3.23c0 .32.2.67.8.57A11.7 11.7 0 0 0 12 .6Z",
};
defineProps<{ name: keyof typeof paths }>();
</script>
<template>
  <svg
    aria-hidden="true"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    :fill="name === 'github' ? 'currentColor' : 'none'"
    stroke="currentColor"
    :stroke-width="name === 'github' ? 0 : 1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    <path :d="paths[name]" />
  </svg>
</template>
