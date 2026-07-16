<script setup lang="ts">
import { useClipboard } from "@vueuse/core";
import { computed, ref } from "vue";
import { useRoute } from "vue-router";
import { useHead } from "#imports";
import FlourishDivider from "~/components/FlourishDivider.vue";
import NicknameInput from "~/components/NicknameInput.vue";
import OrnateButton from "~/components/OrnateButton.vue";
import OrnateCard from "~/components/OrnateCard.vue";
import RoomSession from "~/components/RoomSession.vue";
import { useNickname } from "~/composables/useNickname";
import { sanitizeNick } from "~/utils/protocol";
import { isRoomCode, normalizeRoomCode } from "~/utils/room-code";

const route = useRoute();
const code = normalizeRoomCode(String(route.params.code ?? ""));
const validCode = isRoomCode(code);

useHead({ title: validCode ? `${code} · Diceroom` : "Diceroom" });

const nickname = useNickname();
const draft = ref("");
const seated = computed(() => sanitizeNick(nickname.value).length > 0);

function takeSeat(): void {
  const nick = sanitizeNick(draft.value);
  if (!nick) {
    return;
  }
  nickname.value = nick;
}

const shareLink = computed(() => new URL(`/room/${code}`, window.location.origin).href);
// legacy execCommand fallback covers browsers that deny the async clipboard
const { copy, copied } = useClipboard({ source: shareLink, legacy: true });
</script>

<template>
  <header class="masthead">
    <div class="masthead-label">✦ DICEROOM ✦</div>
    <h1 class="masthead-title">{{ validCode ? code : "DICEROOM" }}</h1>
    <FlourishDivider :width="260" />
    <button v-if="validCode" type="button" class="share-button" @click="copy()">
      {{ copied ? "✦ Summons link copied ✦" : "Copy summons link" }}
    </button>
  </header>

  <OrnateCard v-if="!validCode" class="room-card">
    <div class="lament">
      <p class="arcane-label">No such door</p>
      <p class="lament-text">That code names no room. A true code is six runes, like K7M2PQ.</p>
      <NuxtLink to="/" class="lament-link">Return to the threshold</NuxtLink>
    </div>
  </OrnateCard>

  <OrnateCard v-else-if="!seated" class="room-card">
    <div class="gate">
      <label class="arcane-label" for="gate-nickname">Name thyself before taking a seat</label>
      <NicknameInput
        id="gate-nickname"
        v-model="draft"
        class="gate-input"
        @keydown.enter="takeSeat"
      />
      <OrnateButton :disabled="!sanitizeNick(draft)" class="gate-button" @click="takeSeat">
        ✦ Take a seat ✦
      </OrnateButton>
    </div>
  </OrnateCard>

  <RoomSession v-else :code="code" :nickname="nickname" />
</template>

<style scoped>
.masthead {
  margin-bottom: 28px;
}

.share-button {
  margin-top: 10px;
  background: none;
  border: none;
  color: var(--gold-dim);
  font-family: var(--font-display);
  font-size: 10px;
  /* the stars in the copied label come from a fallback font whose metrics
     would otherwise grow the line box and shift the page */
  line-height: 16px;
  letter-spacing: 3px;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.3s ease;
}

.share-button:hover {
  color: var(--gold-bright);
}

.room-card {
  max-width: 480px;
}

.lament {
  display: flex;
  flex-direction: column;
  gap: 12px;
  text-align: center;
}

.lament-text {
  color: var(--parchment-dim);
  font-size: 15px;
  font-style: italic;
  margin: 0;
}

.lament-link {
  color: var(--gold);
  font-family: var(--font-display);
  font-size: 11px;
  letter-spacing: 3px;
  text-transform: uppercase;
}

.lament-link:hover {
  color: var(--gold-bright);
}

.gate {
  display: flex;
  flex-direction: column;
  gap: 14px;
  align-items: center;
  text-align: center;
}

.gate-input {
  max-width: 280px;
  text-align: center;
}
</style>
