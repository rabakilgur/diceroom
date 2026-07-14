import { useLocalStorage } from "@vueuse/core";

export function useNickname() {
  return useLocalStorage("diceroom:nickname", "");
}
