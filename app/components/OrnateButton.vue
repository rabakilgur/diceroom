<template>
  <button type="button" class="ornate">
    <slot />
  </button>
</template>

<style scoped>
.ornate {
  position: relative;
  padding: 14px 32px;
  background: linear-gradient(180deg, #3a2818 0%, #1a1006 100%);
  border: none;
  outline: 1px solid var(--gold);
  outline-offset: -1px;
  box-shadow:
    0 0 0 3px var(--ink),
    0 0 0 4px var(--gold-dark),
    0 0 20px rgba(244, 212, 122, 0.3),
    inset 0 1px 0 rgba(244, 212, 122, 0.2),
    inset 0 -2px 8px rgba(0, 0, 0, 0.6);
  color: var(--gold-bright);
  font-family: var(--font-display);
  font-size: 12px;
  letter-spacing: 4px;
  text-transform: uppercase;
  font-weight: 600;
  cursor: pointer;
  text-shadow:
    0 1px 2px rgba(0, 0, 0, 0.9),
    0 0 10px rgba(244, 212, 122, 0.4);
  transition: all 0.3s ease;
}

.ornate:hover:not(:disabled) {
  filter: brightness(1.12);
}

.ornate:disabled {
  background: linear-gradient(180deg, #1a1208 0%, #0a0604 100%);
  color: var(--gold-dark);
  cursor: not-allowed;
  box-shadow:
    0 0 0 3px var(--ink),
    0 0 0 4px var(--gold-dark),
    0 0 20px rgba(244, 212, 122, 0.1),
    inset 0 1px 0 rgba(244, 212, 122, 0.2),
    inset 0 -2px 8px rgba(0, 0, 0, 0.6);
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.9);
}
</style>
