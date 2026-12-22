import type { Tier } from "@shared/api";

export type BattleType = "war" | "resistance" | "revolution" | "tournament";

export type BattleSideKey = "attacker" | "defender";

export type PoolKind = "round" | "battle";

export interface SideBounty {
  from: number;
  left: number;
  per1k: number;
  total: number;
}

export interface BattleSide {
  country: string;
  region: string;
  wonRounds: number;
  muOrders: string[];
  countryOrders: string[];
  bounty: SideBounty | null;
}

export interface RoundSide {
  points: number;
  damage: number;
}

export interface BattleRound {
  id: string;
  roundNumber: number;
  attacker: RoundSide;
  defender: RoundSide;
  nextTickAt: number | null;
  ticks: number | null;
  tickPoints: number | null;
}

export interface PoolBlock {
  tier: Tier;
  from: number;
  to: number;
  count: number;
  top: number;
  floor: number;
  nextUp: number | null;
}

export interface BattlePool {
  players: number;
  damage: number;
  blocks: PoolBlock[];
  updatedAt: number;
}

export interface Battle {
  id: string;
  type: BattleType;
  roundsToWin: number;
  attacker: BattleSide;
  defender: BattleSide;
  round: BattleRound;
  pools: Record<PoolKind, BattlePool>;
}

export interface BattlesSnapshot {
  battles: Battle[];
  failed: string[];
  collectedAt: number | null;
}
