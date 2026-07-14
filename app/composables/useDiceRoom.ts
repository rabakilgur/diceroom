import { joinRoom, selfId } from "trystero";
import { onScopeDispose, ref, watch, type Ref } from "vue";
import { dieSpec, rollDice, type DieType } from "~/utils/dice";
import { isRollPayload, MAX_DICE_PER_ROLL, sanitizeNick, type RollPayload } from "~/utils/protocol";
import { turnConfig } from "~/utils/rtc";

const APP_ID = "diceroom-v1";

export type RollEntry = {
  kind: "roll";
  id: string;
  peerId: string;
  nick: string;
  die: DieType;
  results: number[];
  total: number;
  at: number;
};

export type PresenceEntry = {
  kind: "join" | "leave";
  id: string;
  nick: string;
  at: number;
};

export type FeedEntry = RollEntry | PresenceEntry;

const FEED_LIMIT = 100;

function reportSendFailure(err: unknown): void {
  console.warn("diceroom: broadcast failed", err);
}

export function useDiceRoom(roomCode: string, nickname: Ref<string>) {
  const joinError = ref("");
  const room = joinRoom({ appId: APP_ID, turnConfig }, roomCode, {
    onJoinError: ({ error }) => {
      joinError.value = error;
    },
  });

  const peers = ref<Record<string, string>>({});
  const feed = ref<FeedEntry[]>([]);

  const nickAction = room.makeAction<string>("nick");
  const rollAction = room.makeAction<RollPayload>("roll");

  function push(entry: FeedEntry): void {
    feed.value = [entry, ...feed.value].slice(0, FEED_LIMIT);
  }

  rollAction.onMessage = (payload, { peerId }) => {
    if (!isRollPayload(payload)) {
      return;
    }
    push({
      kind: "roll",
      id: crypto.randomUUID(),
      peerId,
      nick: sanitizeNick(payload.nick) || "a nameless one",
      die: payload.die,
      results: payload.results,
      total: payload.results.reduce((total, value) => total + value, 0),
      at: Date.now(),
    });
  };

  nickAction.onMessage = (raw, { peerId }) => {
    const nick = sanitizeNick(raw);
    if (!nick) {
      return;
    }
    const known = peers.value[peerId];
    if (known === nick) {
      return;
    }
    peers.value = { ...peers.value, [peerId]: nick };
    if (!known) {
      push({ kind: "join", id: crypto.randomUUID(), nick, at: Date.now() });
    }
  };

  room.onPeerJoin = (peerId) => {
    peers.value = { ...peers.value, [peerId]: "" };
    nickAction.send(nickname.value, { target: peerId }).catch(reportSendFailure);
  };

  room.onPeerLeave = (peerId) => {
    const { [peerId]: nick, ...rest } = peers.value;
    peers.value = rest;
    if (nick) {
      push({ kind: "leave", id: crypto.randomUUID(), nick, at: Date.now() });
    }
  };

  watch(nickname, (nick) => {
    nickAction.send(nick).catch(reportSendFailure);
  });

  function roll(die: DieType, count: number): void {
    const bounded = Math.min(Math.max(Math.trunc(count), 1), MAX_DICE_PER_ROLL);
    const results = rollDice(dieSpec(die).sides, bounded);
    rollAction.send({ die, results, nick: nickname.value }).catch(reportSendFailure);
    push({
      kind: "roll",
      id: crypto.randomUUID(),
      peerId: selfId,
      nick: nickname.value,
      die,
      results,
      total: results.reduce((total, value) => total + value, 0),
      at: Date.now(),
    });
  }

  onScopeDispose(() => {
    void room.leave();
  });

  return { selfId, peers, feed, joinError, roll };
}
