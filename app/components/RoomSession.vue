<script setup lang="ts">
import { toRef } from "vue";
import { useDiceRoom } from "~/composables/useDiceRoom";
import DiceTray from "./DiceTray.vue";
import FlourishDivider from "./FlourishDivider.vue";
import OrnateCard from "./OrnateCard.vue";
import PeerRoster from "./PeerRoster.vue";
import RollFeed from "./RollFeed.vue";

const props = defineProps<{ code: string; nickname: string }>();

const { selfId, peers, feed, joinError, roll } = useDiceRoom(props.code, toRef(props, "nickname"));
</script>

<template>
  <div class="session">
    <p v-if="joinError" class="session-error">The aether resists: {{ joinError }}</p>

    <OrnateCard>
      <PeerRoster :peers="peers" :self-nick="nickname" />
      <FlourishDivider :width="240" class="session-divider" />
      <DiceTray @roll="roll" />
    </OrnateCard>

    <OrnateCard class="chronicle-card">
      <RollFeed :entries="feed" :self-id="selfId" />
    </OrnateCard>
  </div>
</template>

<style scoped>
.session {
  width: 100%;
  max-width: 480px;
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.chronicle-card {
  flex: 1;
  min-height: 25rem;
  display: flex;
  flex-direction: column;
}

.chronicle-card :deep(.body) {
  flex: 1;
  min-height: 0;
  display: flex;
  flex-direction: column;
}

.session-error {
  color: var(--rust);
  font-size: 14px;
  font-style: italic;
  margin: 0;
  text-align: center;
}

.session-divider {
  margin: 22px auto;
}
</style>
