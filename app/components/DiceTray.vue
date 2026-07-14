<script setup lang="ts">
import { computed, ref } from "vue";
import { DICE, type DieType } from "~/utils/dice";
import { MAX_DICE_PER_ROLL } from "~/utils/protocol";
import OrnateButton from "./OrnateButton.vue";

const emit = defineEmits<{ roll: [die: DieType, count: number] }>();

const selected = ref<DieType>("d20");
const count = ref(1);

const castLabel = computed(() =>
  count.value > 1 ? `${count.value}${selected.value}` : selected.value,
);

function adjustCount(delta: number): void {
  count.value = Math.min(Math.max(count.value + delta, 1), MAX_DICE_PER_ROLL);
}
</script>

<template>
  <div class="tray">
    <div class="arcane-label">Choose thy die</div>

    <div class="dice-grid">
      <button
        v-for="die in DICE"
        :key="die.type"
        type="button"
        class="die-tile"
        :class="{ selected: die.type === selected }"
        @click="selected = die.type"
      >
        <Icon :name="die.icon" class="die-icon" />
        <span class="die-label">{{ die.type }}</span>
      </button>
    </div>

    <div class="cast-row">
      <div class="count-control">
        <button
          type="button"
          class="count-button"
          :disabled="count <= 1"
          aria-label="fewer dice"
          @click="adjustCount(-1)"
        >
          &minus;
        </button>
        <span class="count-value">{{ count }}</span>
        <button
          type="button"
          class="count-button"
          :disabled="count >= MAX_DICE_PER_ROLL"
          aria-label="more dice"
          @click="adjustCount(1)"
        >
          +
        </button>
      </div>
      <OrnateButton class="cast-button" @click="emit('roll', selected, count)">
        ✦ Cast {{ castLabel }} ✦
      </OrnateButton>
    </div>
  </div>
</template>

<style scoped>
.tray {
  text-align: center;
}

.dice-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 10px;
  margin-top: 14px;
}

.die-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  padding: 12px 6px 9px;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(168, 135, 72, 0.3);
  color: var(--gold-dim);
  cursor: pointer;
  transition:
    border-color 0.3s ease,
    box-shadow 0.3s ease,
    color 0.3s ease;
}

.die-tile:hover {
  border-color: var(--gold);
  color: var(--gold);
}

.die-tile.selected {
  border-color: var(--gold);
  color: var(--gold-bright);
  box-shadow:
    0 0 12px rgba(201, 169, 97, 0.35),
    inset 0 0 10px rgba(0, 0, 0, 0.6);
}

.die-icon {
  width: 30px;
  height: 30px;
}

.die-label {
  font-family: var(--font-display);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
}

.cast-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 16px;
  margin-top: 22px;
}

.count-control {
  display: flex;
  align-items: center;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(168, 135, 72, 0.3);
}

.count-button {
  background: none;
  border: none;
  color: var(--gold);
  font-family: var(--font-display);
  font-size: 14px;
  padding: 8px 12px;
  cursor: pointer;
}

.count-button:hover:not(:disabled) {
  color: var(--gold-bright);
}

.count-button:disabled {
  color: var(--gold-shadow);
  cursor: not-allowed;
}

.count-value {
  min-width: 26px;
  color: var(--gold-bright);
  font-family: var(--font-display);
  font-size: 14px;
  font-weight: 700;
}

@media (max-width: 420px) {
  .dice-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .cast-row {
    flex-direction: column;
    gap: 12px;
  }
}
</style>
