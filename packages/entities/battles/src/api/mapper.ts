import type {
  BattleSide as BattleSideDto,
  BattlesResponse,
  BattleSummary,
  Block,
  PoolSummary,
} from "@shared/api";

import type {
  Battle,
  BattlePool,
  BattleSide,
  BattlesSnapshot,
  BattleType,
  PoolBlock,
} from "../model/types";

function mapSide(dto: BattleSideDto): BattleSide {
  return {
    country: dto.country,
    region: dto.region,
    wonRounds: dto.wonRounds,
    muOrders: dto.muOrders,
    countryOrders: dto.countryOrders,
    bounty: dto.bounty
      ? {
          from: dto.bounty.from,
          left: dto.bounty.left,
          per1k: dto.bounty.perK,
          total: dto.bounty.total,
        }
      : null,
  };
}

function mapBlock(dto: Block): PoolBlock {
  return {
    tier: dto.tier,
    from: dto.from,
    to: dto.to,
    count: dto.count,
    top: dto.top,
    floor: dto.floor,
    nextUp: dto.nextUp ?? null,
  };
}

function mapPool(dto: PoolSummary): BattlePool {
  return {
    players: dto.players,
    damage: dto.damage,
    blocks: dto.blocks.map(mapBlock),
    updatedAt: dto.updatedAt,
  };
}

export function mapBattle(dto: BattleSummary): Battle {
  return {
    id: dto.id,
    type: dto.type as BattleType,
    roundsToWin: dto.roundsToWin,
    attacker: mapSide(dto.attacker),
    defender: mapSide(dto.defender),
    round: {
      id: dto.round.id,
      roundNumber: dto.round.number,
      attacker: { points: dto.round.attacker.points, damage: dto.round.attacker.damages },
      defender: { points: dto.round.defender.points, damage: dto.round.defender.damages },
      nextTickAt: dto.round.nextTickAt,
      ticks: dto.round.ticks,
      tickPoints: dto.round.tickPoints,
    },
    pools: {
      round: mapPool(dto.pools.round),
      battle: mapPool(dto.pools.battle),
    },
  };
}

export function mapBattlesSnapshot(dto: BattlesResponse): BattlesSnapshot {
  return {
    battles: dto.battles.map(mapBattle),
    failed: dto.failed,
    collectedAt: dto.updatedAt,
  };
}
