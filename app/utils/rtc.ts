import type { TurnServerConfig } from "trystero";

// Trystero's built-in STUN list carries most peers through NAT. Symmetric
// NATs and strict corporate networks need a relay: drop TURN servers here
// and every room picks them up.
export const turnConfig: TurnServerConfig[] | undefined = undefined;
