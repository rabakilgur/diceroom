<script setup lang="ts">
import { computed } from "vue";

const props = defineProps<{
  peers: Record<string, string>;
  selfNick: string;
}>();

const members = computed(() => [
  { id: "self", nick: props.selfNick, self: true },
  ...Object.entries(props.peers).map(([id, nick]) => ({ id, nick, self: false })),
]);
</script>

<template>
  <div class="roster">
    <div class="arcane-label">At the table · {{ members.length }}</div>
    <ul class="chips">
      <li
        v-for="member in members"
        :key="member.id"
        class="chip"
        :class="{ self: member.self, unnamed: !member.nick }"
      >
        {{ member.nick || "a hooded stranger" }}
        <span v-if="member.self" class="self-mark">(you)</span>
      </li>
    </ul>
    <p v-if="members.length === 1" class="roster-hint">
      None but thee at the table. Share the summons link to gather company.
    </p>
  </div>
</template>

<style scoped>
.roster {
  text-align: center;
}

.chips {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  list-style: none;
  margin: 12px 0 0;
  padding: 0;
}

.chip {
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(168, 135, 72, 0.3);
  padding: 5px 12px;
  color: var(--parchment);
  font-size: 14px;
  letter-spacing: 1px;
}

.chip.self {
  border-color: var(--gold);
  color: var(--gold-bright);
}

.chip.unnamed {
  color: var(--gold-dark);
  font-style: italic;
}

.self-mark {
  color: var(--gold-dim);
  font-size: 12px;
}

.roster-hint {
  color: var(--gold-dark);
  font-size: 14px;
  font-style: italic;
  margin: 12px 0 0;
}
</style>
