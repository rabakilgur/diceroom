<script setup lang="ts">
import { ref } from "vue";
import { useRouter } from "vue-router";
import FlourishDivider from "~/components/FlourishDivider.vue";
import NicknameInput from "~/components/NicknameInput.vue";
import OrnateButton from "~/components/OrnateButton.vue";
import OrnateCard from "~/components/OrnateCard.vue";
import { useNickname } from "~/composables/useNickname";
import {
  generateRoomCode,
  isRoomCode,
  normalizeRoomCode,
  ROOM_CODE_LENGTH,
} from "~/utils/room-code";

const router = useRouter();
const nickname = useNickname();
const joinCode = ref("");
const joinError = ref("");

function createRoom(): void {
  void router.push(`/room/${generateRoomCode()}`);
}

function joinRoom(): void {
  const code = normalizeRoomCode(joinCode.value);
  if (!isRoomCode(code)) {
    joinError.value = "A room code is six runes, letters and numerals alike.";
    return;
  }
  void router.push(`/room/${code}`);
}
</script>

<template>
  <header class="masthead">
    <div class="masthead-label">✦ TABULA ALEARUM ✦</div>
    <h1 class="masthead-title">DICEROOM</h1>
    <FlourishDivider :width="260" />
    <p class="masthead-tagline">~ gather thy fellowship and cast thy fate ~</p>
  </header>

  <OrnateCard class="entry-card">
    <div class="rite">
      <label class="arcane-label" for="nickname">Name thyself</label>
      <NicknameInput id="nickname" v-model="nickname" class="rite-input" />
    </div>

    <div class="rite">
      <OrnateButton class="forge-button" @click="createRoom">✦ Forge a room ✦</OrnateButton>
      <p class="rite-hint">A fresh table, with a code to share.</p>
    </div>

    <FlourishDivider :width="180" class="rite-divider" />

    <div class="rite">
      <label class="arcane-label" for="join-code">Answer a summons</label>
      <div class="join-row">
        <input
          id="join-code"
          v-model="joinCode"
          class="arcane-input code-input"
          type="text"
          :maxlength="ROOM_CODE_LENGTH"
          placeholder="K7M2PQ"
          autocomplete="off"
          spellcheck="false"
          @keydown.enter="joinRoom"
          @input="joinError = ''"
        />
        <OrnateButton class="join-button" @click="joinRoom">Join</OrnateButton>
      </div>
      <p v-if="joinError" class="rite-error">{{ joinError }}</p>
    </div>
  </OrnateCard>
</template>

<style scoped>
.masthead {
  margin-bottom: 28px;
}

.entry-card {
  max-width: 440px;
}

.rite {
  display: flex;
  flex-direction: column;
  gap: 10px;
  text-align: center;
}

.rite + .rite {
  margin-top: 22px;
}

.rite-input {
  text-align: center;
}

.rite-divider {
  margin: 24px auto;
}

.forge-button {
  align-self: center;
}

.rite-hint {
  color: var(--gold-dark);
  font-size: 14px;
  font-style: italic;
  margin: 0;
}

.join-row {
  display: flex;
  gap: 12px;
  justify-content: center;
}

.code-input {
  width: 150px;
  text-align: center;
  font-family: var(--font-display);
  font-size: 14px;
  letter-spacing: 4px;
  text-transform: uppercase;
}

.code-input::placeholder {
  font-family: var(--font-body);
  letter-spacing: 3px;
}

.join-button {
  padding: 10px 22px;
}

.rite-error {
  color: var(--rust);
  font-size: 14px;
  font-style: italic;
  margin: 0;
}
</style>
