<script setup lang="ts">
import type { FeedEntry, RollEntry } from "~/composables/useDiceRoom";
import { dieSpec } from "~/utils/dice";

defineProps<{
  entries: FeedEntry[];
  selfId: string;
}>();

function notation(entry: RollEntry): string {
  return entry.results.length > 1 ? `${entry.results.length}${entry.die}` : entry.die;
}

function breakdown(entry: RollEntry): string {
  return entry.results.join(" + ");
}

function formatTime(at: number): string {
  return new Date(at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}
</script>

<template>
  <div class="feed">
    <div class="arcane-label">The chronicle</div>

    <div v-if="entries.length === 0" class="feed-empty">
      <Icon name="game-icons:rolling-dices" class="empty-icon" />
      <p class="empty-text">No fates have been cast. The first roll opens the record.</p>
    </div>

    <TransitionGroup v-else name="feed" tag="ul" class="feed-list">
      <li v-for="entry in entries" :key="entry.id" class="feed-item" :class="entry.kind">
        <template v-if="entry.kind === 'roll'">
          <span class="roll-die">
            <Icon :name="dieSpec(entry.die).icon" class="roll-icon" />
          </span>
          <span class="roll-body">
            <span class="roll-name">
              {{ entry.nick }}
              <span v-if="entry.peerId === selfId" class="roll-self">(you)</span>
            </span>
            <span class="roll-detail">
              cast {{ notation(entry)
              }}<template v-if="entry.results.length > 1"> · {{ breakdown(entry) }}</template>
            </span>
          </span>
          <span class="roll-outcome">
            <span class="roll-total">{{ entry.total }}</span>
            <span class="roll-time">{{ formatTime(entry.at) }}</span>
          </span>
        </template>
        <span v-else class="presence-text">
          ✦ {{ entry.nick }} {{ entry.kind === "join" ? "joined" : "left" }} the table
        </span>
      </li>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.feed {
  text-align: center;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.feed-empty {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 26px 0 10px;
}

.empty-icon {
  width: 44px;
  height: 44px;
  color: var(--gold-dark);
  opacity: 0.7;
}

.empty-text {
  color: var(--gold-dark);
  font-size: 14px;
  font-style: italic;
  margin: 12px 0 0;
}

.feed-list {
  list-style: none;
  margin: 4px 0 0;
  padding: 24px 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: none;
  -webkit-mask-image: linear-gradient(
    to bottom,
    transparent,
    #000 24px,
    #000 calc(100% - 24px),
    transparent
  );
  mask-image: linear-gradient(
    to bottom,
    transparent,
    #000 24px,
    #000 calc(100% - 24px),
    transparent
  );
}

.feed-list::-webkit-scrollbar {
  display: none;
}

.feed-item {
  text-align: left;
}

.feed-item.roll {
  display: flex;
  align-items: center;
  gap: 12px;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(168, 135, 72, 0.3);
  padding: 10px 14px;
}

.roll-die {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  background: radial-gradient(circle at 35% 30%, #3a2818 0%, #0a0604 75%);
  box-shadow: inset 0 0 12px rgba(0, 0, 0, 0.9);
}

.roll-icon {
  width: 24px;
  height: 24px;
  color: var(--gold-bright);
  filter: drop-shadow(0 0 6px rgba(244, 212, 122, 0.5));
}

.roll-body {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.roll-name {
  color: var(--gold);
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
  text-transform: uppercase;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.roll-self {
  color: var(--gold-deep);
  text-transform: none;
  letter-spacing: 1px;
}

.roll-detail {
  color: var(--parchment-dim);
  font-size: 14px;
  font-style: italic;
}

.roll-outcome {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;
  flex-shrink: 0;
}

.roll-total {
  color: var(--gold-bright);
  font-family: var(--font-display);
  font-size: 20px;
  font-weight: 700;
  text-shadow: 0 0 8px rgba(244, 212, 122, 0.4);
}

.roll-time {
  color: var(--gold-shadow);
  font-family: var(--font-display);
  font-size: 9px;
  letter-spacing: 1px;
}

.feed-item.join .presence-text,
.feed-item.leave .presence-text {
  display: block;
  color: var(--gold-dark);
  font-size: 13px;
  font-style: italic;
  text-align: center;
  padding: 2px 0;
}

.feed-enter-active,
.feed-leave-active,
.feed-move {
  transition:
    opacity 0.4s ease,
    transform 0.4s ease;
}

.feed-enter-from {
  opacity: 0;
  transform: translateY(-8px);
}

.feed-leave-to {
  opacity: 0;
}
</style>
