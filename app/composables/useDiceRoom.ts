import { joinRoom, selfId } from "trystero";
import { onScopeDispose, ref, watch, type Ref } from "vue";
import { sanitizeNick } from "~/utils/protocol";
import { turnConfig } from "~/utils/rtc";

const APP_ID = "diceroom-v1";

export type PresenceEntry = {
  kind: "join" | "leave";
  id: string;
  nick: string;
  at: number;
};

export type FeedEntry = PresenceEntry;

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

  function push(entry: FeedEntry): void {
    feed.value = [entry, ...feed.value].slice(0, FEED_LIMIT);
  }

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

  onScopeDispose(() => {
    void room.leave();
  });

  return { selfId, peers, feed, joinError };
}
