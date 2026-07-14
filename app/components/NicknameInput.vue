<script setup lang="ts">
import { MAX_NICK_LENGTH } from "~/utils/protocol";

const model = defineModel<string>({ required: true });
</script>

<template>
  <input
    v-model="model"
    class="arcane-input"
    type="text"
    :maxlength="MAX_NICK_LENGTH"
    placeholder="Morrigan the Bold"
    autocomplete="nickname"
    spellcheck="false"
  />
</template>
