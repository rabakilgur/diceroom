# diceroom

Serverless multiplayer dice roller. Join a room, roll, and everyone sees it. P2P over WebRTC.

Create a room, share the link, and everyone at the table sees every roll in real time: who cast, which dice, each result and the total. Nicknames stick around between visits, presence updates as people come and go, and the full polyhedral set is on offer (d4, d6, d8, d10, d12, d20, d100). Rolls are drawn from `crypto.getRandomValues` with rejection sampling, so every face has a fair shot.

## Running it

```sh
pnpm install
pnpm dev        # http://localhost:3000
```

Other scripts: `pnpm build`, `pnpm generate`, `pnpm test`, `pnpm lint`, `pnpm format`, `pnpm typecheck`.

## How it works

There is no backend. The app is a client-only Nuxt SPA; [Trystero](https://github.com/dmotz/trystero) handles the peer-to-peer layer. When you enter a room, Trystero announces the room topic over public Nostr relays, which act purely as a signaling rendezvous: peers exchange WebRTC offers through them, then open direct encrypted data channels to each other. Every roll and nickname update travels peer-to-peer from that point on; the relays never see them. Inbound payloads are schema-checked before they touch the UI, since peers are untrusted.

Deploys as a static site. On Vercel, the framework preset for Nuxt works out of the box.

## Restrictive networks

Trystero's built-in STUN servers get most peers connected. Symmetric NATs and strict corporate firewalls need a TURN relay: add your servers to `turnConfig` in [app/utils/rtc.ts](app/utils/rtc.ts) and every room picks them up.
