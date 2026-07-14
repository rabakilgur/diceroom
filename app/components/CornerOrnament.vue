<script setup lang="ts">
defineProps<{ corner: "tl" | "tr" | "br" | "bl" }>();
</script>

<template>
  <svg viewBox="0 0 40 40" class="corner" :class="corner" aria-hidden="true">
    <path
      d="M 2 2 L 2 18 M 2 2 L 18 2 M 2 2 L 14 14"
      stroke="var(--gold)"
      stroke-width="0.8"
      fill="none"
    />
    <circle cx="2" cy="2" r="1.5" fill="var(--gold)" />
    <path
      d="M 6 6 Q 10 4, 14 6 M 6 6 Q 4 10, 6 14"
      stroke="var(--gold-dim)"
      stroke-width="0.5"
      fill="none"
    />
  </svg>
</template>

<style scoped>
.corner {
  position: absolute;
  width: 32px;
  height: 32px;
  pointer-events: none;
}

.tl {
  top: 6px;
  left: 6px;
}

.tr {
  top: 6px;
  right: 6px;
  transform: rotate(90deg);
}

.br {
  bottom: 6px;
  right: 6px;
  transform: rotate(180deg);
}

.bl {
  bottom: 6px;
  left: 6px;
  transform: rotate(270deg);
}
</style>
