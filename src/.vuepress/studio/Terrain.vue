<script setup lang="ts">
import { onMounted, ref } from "vue";
const canvas = ref<HTMLCanvasElement>();
// Project a height field row by row. Opaque faces hide distant ridges.
onMounted(() => {
  const ctx = canvas.value!.getContext("2d");
  if (!ctx) return;
  ctx.scale(3, 3);
  const { exp, sin, cos } = Math;
  const bell = (x: number, width: number) => exp(-((x / width) ** 2));
  function elevation(x: number, z: number) {
    const ridge = (
      cx: number,
      cz: number,
      w: number,
      d: number,
      skew: number,
    ) => bell(x - cx - skew * (z - cz), w) * bell(z - cz, d);
    const h =
      192 * ridge(421, 0.38, 83, 0.24, -225) +
      77 * ridge(260, 0.29, 92, 0.21, 147) +
      108 * ridge(641, 0.46, 87, 0.26, 265) +
      91 * ridge(196, 0.68, 96, 0.23, -210) +
      64 * ridge(477, 0.76, 130, 0.23, 240);
    const detail =
      sin(0.051 * x + 14 * z) +
      0.5 * sin(0.081 * x - 19 * z) +
      0.21 * cos(0.138 * x + 32 * z);
    return (
      192 +
      z * 166 -
      h * (1 + 0.068 * detail) +
      7 * cos(x * 0.025 + z * 10) +
      6 * sin(0.018 * x - z * 18)
    );
  }
  const gradient = ctx.createLinearGradient(0, 30, 0, 355);
  gradient.addColorStop(0, "#639bff");
  gradient.addColorStop(0.48, "#194bff");
  gradient.addColorStop(0.75, "#2559ff");
  gradient.addColorStop(1, "#a4caff");
  for (let row = 0; row <= 126; row++) {
    const z = row / 126;
    ctx.beginPath();
    for (let x = 0; x <= 740; x += 2) ctx.lineTo(x, elevation(x, z));
    ctx.lineTo(740, 400);
    ctx.lineTo(0, 400);
    ctx.closePath();
    ctx.fillStyle = "white";
    ctx.fill();
    ctx.strokeStyle = gradient;
    ctx.globalAlpha = 0.32 + 0.64 * bell(z - 0.52, 0.32);
    ctx.lineWidth = 0.92;
    ctx.stroke();
    ctx.beginPath();
    for (let x = 0; x < 740; x += 5) {
      ctx.moveTo(x, elevation(x, z));
      ctx.lineTo(x + 1.2, elevation(x + 1.2, z + 1 / 126));
    }
    ctx.globalAlpha = 0.36;
    ctx.lineWidth = 0.59;
    ctx.stroke();
    ctx.globalAlpha = 1;
  }
});
</script>
<template>
  <div class="terrain" aria-hidden="true">
    <div class="grid-paper"></div>
    <canvas ref="canvas" width="2220" height="1200"></canvas>
    <i
      v-for="pos in [
        [21, 30],
        [77, 15],
        [87, 76],
        [35, 92],
      ]"
      :key="pos[0]"
      :style="{ left: pos[0] + '%', top: pos[1] + '%' }"
    ></i>
  </div>
</template>
