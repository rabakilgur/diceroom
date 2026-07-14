<script setup lang="ts">
import CornerOrnament from "./CornerOrnament.vue";
</script>

<template>
  <section class="card">
    <CornerOrnament corner="tl" />
    <CornerOrnament corner="tr" />
    <CornerOrnament corner="br" />
    <CornerOrnament corner="bl" />
    <div class="body">
      <slot />
    </div>
  </section>
</template>

<style scoped>
.card {
  width: 100%;
  position: relative;
  background: linear-gradient(155deg, rgba(36, 24, 16, 0.97) 0%, rgba(20, 12, 8, 0.99) 100%);
  box-shadow:
    0 0 0 1px var(--gold-shadow),
    0 0 0 4px var(--ink-frame),
    0 0 0 5px var(--gold),
    0 0 0 6px var(--gold-deep),
    0 0 60px rgba(139, 24, 24, 0.25),
    0 20px 60px rgba(0, 0, 0, 0.8);
  z-index: 1;
}

.body {
  padding: 30px 28px;
}
</style>
