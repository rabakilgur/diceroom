<script setup lang="ts">
withDefaults(defineProps<{ width?: number }>(), { width: 220 });
</script>

<template>
  <svg viewBox="0 0 220 18" class="flourish" :style="{ width: `${width}px` }" aria-hidden="true">
    <line x1="0" y1="9" x2="90" y2="9" stroke="var(--gold-dim)" stroke-width="0.4" />
    <line x1="130" y1="9" x2="220" y2="9" stroke="var(--gold-dim)" stroke-width="0.4" />
    <path
      d="M 96 9 L 110 2 L 124 9 L 110 16 Z"
      fill="none"
      stroke="var(--gold)"
      stroke-width="0.7"
    />
    <circle cx="110" cy="9" r="1.8" fill="var(--gold)" />
    <circle cx="0" cy="9" r="1" fill="var(--gold-dim)" />
    <circle cx="220" cy="9" r="1" fill="var(--gold-dim)" />
    <path d="M 88 9 Q 92 5, 96 9 Q 92 13, 88 9" fill="var(--gold-dim)" opacity="0.6" />
    <path d="M 132 9 Q 128 5, 124 9 Q 128 13, 132 9" fill="var(--gold-dim)" opacity="0.6" />
  </svg>
</template>

<style scoped>
.flourish {
  height: 18px;
  display: block;
  margin: 0 auto;
  max-width: 100%;
}
</style>
