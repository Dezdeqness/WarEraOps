import type { Tier } from "@shared/api";

export type Side = "attacker" | "defender";

interface RoundSideState {
  points: number;
  damage: number;
}

export interface RoundState {
  attacker: RoundSideState;
  defender: RoundSideState;
  nextTickAt: number | null;
  tickPoints: number | null;
}

export interface BattleState {
  roundsToWin: number;
  attacker: { wonRounds: number };
  defender: { wonRounds: number };
  round: RoundState;
}

export interface TierBlock {
  tier: Tier;
  floor: number;
  nextUp: number | null;
}
