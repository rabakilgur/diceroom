<script setup lang="ts">
// fixed pseudo-random scatter so the backdrop is stable across renders
const embers = Array.from({ length: 20 }, (_, i) => ({
  left: `${(i * 37) % 100}%`,
  top: `${(i * 53) % 100}%`,
  color: i % 3 === 0 ? "var(--gold)" : "var(--ember)",
  opacity: 0.3 + (i % 3) * 0.15,
  glow: `0 0 ${4 + (i % 3) * 2}px currentColor`,
}));
</script>

<template>
  <div class="page">
    <svg class="grain" aria-hidden="true">
      <filter id="grain-noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain-noise)" />
    </svg>

    <div
      v-for="(ember, i) in embers"
      :key="i"
      class="ember"
      :style="{
        left: ember.left,
        top: ember.top,
        color: ember.color,
        opacity: ember.opacity,
        boxShadow: ember.glow,
      }"
    />

    <main class="content">
      <NuxtPage />
    </main>

    <footer class="colophon">✦ ALEA IACTA EST ✦</footer>
  </div>
</template>

<style scoped>
.page {
  height: 100dvh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 40px 20px 24px;
  position: relative;
}

.grain {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0.08;
  pointer-events: none;
  mix-blend-mode: overlay;
}

.ember {
  position: fixed;
  width: 2px;
  height: 2px;
  border-radius: 50%;
  background: currentColor;
  pointer-events: none;
}

.content {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  flex: 1;
  min-height: 0;
}

.colophon {
  color: var(--gold-shadow);
  font-family: var(--font-display);
  font-size: 9px;
  letter-spacing: 4px;
  margin-top: 36px;
  z-index: 1;
}
</style>
