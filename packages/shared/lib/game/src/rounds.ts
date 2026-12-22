import type { BattleState, RoundState, Side } from "./types";

const TICK_MS = 120_000;

export interface RoundRules {
  pointsToWin: number;
  tickPoints: Record<number, number>;
}

export function getPointsPerTick(total: number, rules: RoundRules): number {
  return Object.entries(rules.tickPoints).reduce(
    (worth, [from, points]) => (total >= Number(from) ? points : worth),
    1,
  );
}

const getTotalPoints = (round: RoundState): number => round.attacker.points + round.defender.points;

function countTicksToWin(points: number, round: RoundState, rules: RoundRules): number {
  const left = rules.pointsToWin - points;

  if (left <= 0) {
    return 0;
  }
  const live = round.tickPoints ?? 0;

  let total = getTotalPoints(round);
  let got = 0;
  let ticks = 0;

  while (got < left && ticks < 1000) {
    const worth = Math.max(getPointsPerTick(total, rules), live);
    got += worth;
    total += worth;
    ticks++;
  }

  return ticks;
}

function getMsToNextTick(round: RoundState, now: number): number {
  return round.nextTickAt === null ? TICK_MS : Math.max(0, round.nextTickAt - now);
}

export function getMsToSideWin(
  battle: BattleState,
  rules: RoundRules,
  side: Side,
  now = Date.now(),
): number {
  const ticks = countTicksToWin(battle.round[side].points, battle.round, rules);

  if (ticks <= 0) {
    return 0;
  }

  return getMsToNextTick(battle.round, now) + (ticks - 1) * TICK_MS;
}

export function getMinMsToRoundEnd(
  battle: BattleState,
  rules: RoundRules,
  now = Date.now(),
): number {
  return Math.min(
    getMsToSideWin(battle, rules, "attacker", now),
    getMsToSideWin(battle, rules, "defender", now),
  );
}

export function getDamageLeader(battle: BattleState): Side | null {
  const { attacker, defender } = battle.round;

  if (attacker.damage === defender.damage) {
    return null;
  }

  return attacker.damage > defender.damage ? "attacker" : "defender";
}

export function getScoreLeader(battle: BattleState): Side | null {
  const { attacker, defender } = battle.round;

  if (attacker.points !== defender.points) {
    return attacker.points > defender.points ? "attacker" : "defender";
  }

  if (battle.attacker.wonRounds !== battle.defender.wonRounds) {
    return battle.attacker.wonRounds > battle.defender.wonRounds ? "attacker" : "defender";
  }

  return null;
}

export function isDecisiveRound(battle: BattleState): boolean {
  return Math.max(battle.attacker.wonRounds, battle.defender.wonRounds) >= battle.roundsToWin - 1;
}
